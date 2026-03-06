"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handler = void 0;
const db_1 = require("../../../lib/db");
const response_1 = require("../../../lib/response");
const constants_1 = require("../../../lib/constants");
const db = (0, db_1.getDb)();
const NETWORK_METADATA = {
    adgate: {
        name: 'AdGate Native Campaigns',
        logoUrl: '/logos/adgate.png',
        description: 'Direct advertisers · Highest CPM · Most targeted · Premium ads'
    },
    google: {
        name: 'Google Ads',
        logoUrl: '/logos/google.png',
        description: 'Google video ads · High fill rate · Global advertiser base'
    },
    meta: {
        name: 'Meta Audience Network',
        logoUrl: '/logos/meta.png',
        description: 'Facebook & Instagram ads · Strong local advertiser targeting'
    },
    amazon: {
        name: 'Amazon Ads',
        logoUrl: '/logos/amazon.png',
        description: 'Amazon display & video · Strong retail & consumer targeting'
    }
};
async function handler(event) {
    try {
        const auth0Sub = event.requestContext?.authorizer?.jwt?.claims?.sub;
        if (!auth0Sub)
            return (0, response_1.serverError)(new Error('Missing auth sub'));
        const restRows = (await db `SELECT id, enabled_networks, network_priority FROM restaurants WHERE owner_id = ${auth0Sub}`);
        if (!restRows.length)
            return (0, response_1.notFound)('Restaurant not found');
        const restaurantItem = restRows[0];
        const restaurantId = restaurantItem.id;
        const enabledNetworks = (restaurantItem.enabled_networks || ['adgate']);
        const networkPriority = (restaurantItem.network_priority || ['adgate', 'google', 'meta', 'amazon']);
        // Average monthly scans (last 3 months)
        const scanRows = (await db `
            SELECT ROUND(COUNT(*) / 3.0) AS avg_monthly_scans
            FROM impressions i
            JOIN qr_codes q ON q.id = i.qr_code_id
            WHERE q.restaurant_id = ${restaurantId}
              AND i.timestamp >= NOW() - INTERVAL '3 months'
        `);
        let avgMonthlyScans = Number(scanRows[0]?.avg_monthly_scans) || 0;
        if (avgMonthlyScans < 200)
            avgMonthlyScans = 200; // default assumption
        const options = ['adgate', 'google', 'meta', 'amazon'].map(id => {
            let estimatedMonthlyMinCents = 0;
            let estimatedMonthlyMaxCents = 0;
            let cpmRangeStr = '';
            if (id === 'adgate') {
                const est = avgMonthlyScans * (constants_1.NETWORK_ESTIMATED_CPM_CENTS.adgate / 1000) * constants_1.REVENUE_SHARE_RESTAURANT;
                estimatedMonthlyMinCents = est;
                estimatedMonthlyMaxCents = est;
                cpmRangeStr = '$7.00 CPM';
            }
            else {
                const range = constants_1.NETWORK_CPM_RANGES[id];
                estimatedMonthlyMinCents = avgMonthlyScans * (range.min / 1000) * constants_1.REVENUE_SHARE_RESTAURANT;
                estimatedMonthlyMaxCents = avgMonthlyScans * (range.max / 1000) * constants_1.REVENUE_SHARE_RESTAURANT;
                cpmRangeStr = range.display;
            }
            const baseCpmCents = id === 'adgate'
                ? constants_1.NETWORK_ESTIMATED_CPM_CENTS.adgate
                : constants_1.NETWORK_ESTIMATED_CPM_CENTS[id];
            return {
                id,
                ...NETWORK_METADATA[id],
                cpmRange: cpmRangeStr,
                estimatedMonthlyCents: avgMonthlyScans * (baseCpmCents / 1000) * constants_1.REVENUE_SHARE_RESTAURANT,
                estimatedMonthlyMinCents,
                estimatedMonthlyMaxCents,
                enabled: enabledNetworks.includes(id),
                priority: networkPriority.indexOf(id) !== -1 ? networkPriority.indexOf(id) : 99,
                locked: id === 'adgate'
            };
        });
        // Sort properly by priority
        options.sort((a, b) => a.priority - b.priority);
        return (0, response_1.ok)(options);
    }
    catch (err) {
        return (0, response_1.serverError)(err);
    }
}
exports.handler = handler;
