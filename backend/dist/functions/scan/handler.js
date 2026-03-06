"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.handler = void 0;
const lib_dynamodb_1 = require("@aws-sdk/lib-dynamodb");
const ddb_1 = require("../../lib/ddb");
const db_1 = require("../../lib/db");
const response_1 = require("../../lib/response");
const constants_1 = require("../../lib/constants");
const crypto = __importStar(require("crypto"));
// Module-scope Neon client (reused across warm invocations)
const db = (0, db_1.getDb)();
async function handler(event) {
    try {
        const qrCode = event.pathParameters?.qrCode;
        if (!qrCode)
            return (0, response_1.notFound)('QR code required');
        // 1. DynamoDB cache lookup (< 1ms)
        const cached = await ddb_1.ddb.send(new lib_dynamodb_1.GetCommand({
            TableName: ddb_1.TABLES.QR_CACHE,
            Key: { code: qrCode },
        }));
        let qrRecord = cached.Item;
        if (!qrRecord) {
            // 2. Cache miss — query Neon
            const rows = (await db `
        SELECT q.id, q.menu_url, q.ad_enabled, q.restaurant_id,
               r.name as restaurant_name, r.logo_url, r.lat, r.lng,
               r.enabled_networks, r.network_priority
        FROM qr_codes q
        JOIN restaurants r ON r.id = q.restaurant_id
        WHERE q.code = ${qrCode} AND q.ad_enabled = true
      `);
            if (!rows || !rows.length)
                return (0, response_1.notFound)('QR code not found');
            qrRecord = rows[0];
            // Populate cache with 1-hour TTL
            await ddb_1.ddb.send(new lib_dynamodb_1.PutCommand({
                TableName: ddb_1.TABLES.QR_CACHE,
                Item: { code: qrCode, ...qrRecord, ttl: Math.floor(Date.now() / 1000) + 3600 },
            }));
        }
        // 3. Select ad creative (geo-radius targeting)
        const now = new Date().toISOString();
        const ads = (await db `
      SELECT cr.id, cr.campaign_id, cr.type, cr.url, cr.duration_seconds,
             cr.headline, cr.destination_url, cr.cta_text
      FROM creatives cr
      JOIN campaigns c ON c.id = cr.campaign_id
      WHERE c.status = 'active'
        AND c.start_date <= ${now}
        AND c.end_date >= ${now}
        AND c.spent_cents < c.budget_cents
        AND cr.status = 'approved'
        AND (
          c.target_lat IS NULL
          OR ST_DWithin(
            ST_SetSRID(ST_MakePoint(c.target_lng, c.target_lat), 4326)::geography,
            ST_SetSRID(ST_MakePoint(${qrRecord.lng}, ${qrRecord.lat}), 4326)::geography,
            c.target_radius_km * 1000
          )
        )
      ORDER BY RANDOM()
      LIMIT 1
    `);
        let programmaticConfig = null;
        if (!ads.length) {
            // Check restaurant's enabled networks in waterfall priority order
            const networkPriority = (qrRecord.network_priority || []).filter((n) => n !== 'adgate' && (qrRecord.enabled_networks || []).includes(n));
            if (networkPriority.length > 0) {
                const network = networkPriority[0];
                programmaticConfig = {
                    source: network,
                    estimatedCpmCents: constants_1.NETWORK_ESTIMATED_CPM_CENTS[network] || 0
                };
                // Add specific network IDs/tags from environment
                if (network === 'google')
                    programmaticConfig.googleImaAdTagUrl = process.env.GAM_AD_TAG_URL || 'placeholder-gam-url';
                if (network === 'meta')
                    programmaticConfig.metaPlacementId = process.env.META_PLACEMENT_ID || 'placeholder-meta-id';
                if (network === 'amazon') {
                    programmaticConfig.amazonPublisherId = process.env.AMAZON_PUBLISHER_ID || 'placeholder-amazon-pub';
                    programmaticConfig.amazonAdSlotId = process.env.AMAZON_AD_SLOT_ID || 'placeholder-amazon-slot';
                }
                // Log programmatic impression attempt in Neon
                await db `
                    INSERT INTO programmatic_impressions
                        (qr_code_id, restaurant_id, network, estimated_cpm_cents)
                    VALUES
                        (${qrRecord.id}, ${qrRecord.restaurant_id}, ${network}, ${programmaticConfig.estimatedCpmCents})
                `;
            }
        }
        const scanSessionId = crypto.randomUUID();
        const response = {
            restaurant: {
                id: qrRecord.restaurant_id,
                name: qrRecord.restaurant_name,
                logo_url: qrRecord.logo_url,
            },
            adCreative: ads.length ? {
                source: 'adgate',
                id: ads[0].id,
                campaignId: ads[0].campaign_id,
                type: ads[0].type,
                url: ads[0].url,
                durationSeconds: ads[0].duration_seconds,
                headline: ads[0].headline,
                destinationUrl: ads[0].destination_url,
                ctaText: ads[0].cta_text,
            } : null,
            programmaticConfig,
            menuUrl: qrRecord.menu_url,
            scanSessionId
        };
        return (0, response_1.ok)(response);
    }
    catch (err) {
        return (0, response_1.serverError)(err);
    }
}
exports.handler = handler;
