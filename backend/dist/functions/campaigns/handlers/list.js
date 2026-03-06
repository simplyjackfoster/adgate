"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handler = void 0;
const db_1 = require("../../../lib/db");
const response_1 = require("../../../lib/response");
const db = (0, db_1.getDb)();
async function handler(event) {
    try {
        const authorizer = event.requestContext.authorizer;
        const auth0Sub = authorizer.jwt.claims.sub;
        if (!auth0Sub)
            return (0, response_1.serverError)(new Error('Missing auth sub'));
        // Authenticated advertiser
        const advRows = await db `SELECT id FROM advertisers WHERE owner_id = ${auth0Sub}`;
        if (!advRows.length)
            return (0, response_1.ok)([]);
        const advertiserId = advRows[0].id;
        // Join campaigns with stats
        const campaigns = await db `
      SELECT c.*, 
             COALESCE(c.impression_count, 0) as impressions,
             COALESCE(c.click_count, 0) as clicks,
             CASE WHEN COALESCE(c.impression_count, 0) > 0 THEN (COALESCE(c.click_count, 0)::float / c.impression_count) ELSE 0 END as ctr,
             c.spent_cents as "spentCents",
             c.cost_per_impression_cents * 1000 as cpm
      FROM campaigns c
      WHERE c.advertiser_id = ${advertiserId}
      ORDER BY c.created_at DESC
    `;
        // Map to include a `stats` object as defined by CampaignWithStats
        const mapped = campaigns.map((c) => ({
            ...c,
            stats: {
                impressions: Number(c.impressions),
                clicks: Number(c.clicks),
                ctr: Number(c.ctr),
                spentCents: Number(c.spentCents),
                cpm: Number(c.cpm)
            }
        }));
        return (0, response_1.ok)(mapped);
    }
    catch (err) {
        return (0, response_1.serverError)(err);
    }
}
exports.handler = handler;
