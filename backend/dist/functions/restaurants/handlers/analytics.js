"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handler = void 0;
const constants_1 = require("../../../lib/constants");
const db_1 = require("../../../lib/db");
const response_1 = require("../../../lib/response");
const db = (0, db_1.getDb)();
async function handler(event) {
    try {
        const auth0Sub = event.requestContext?.authorizer?.jwt?.claims?.sub;
        if (!auth0Sub)
            return (0, response_1.serverError)(new Error('Missing auth sub'));
        const periodStr = event.queryStringParameters?.period ?? '30d';
        const periodDays = parseInt(periodStr.replace('d', ''), 10);
        if (isNaN(periodDays))
            return (0, response_1.badRequest)('Invalid period');
        // Get restaurant
        const restRows = (await db `SELECT id FROM restaurants WHERE owner_id = ${auth0Sub}`);
        if (!restRows.length)
            return (0, response_1.ok)({}); // return empty
        const restaurantId = restRows[0].id;
        // Combined revenue query
        const revenueRows = (await db `
            SELECT
              DATE(created_at) as date,
              COUNT(*) as impressions,
              SUM(CASE WHEN completed THEN cpm_cents / 1000.0 ELSE 0 END) as gross_revenue_cents,
              source
            FROM (
              -- Native impressions
              SELECT i.timestamp as created_at, i.completed, c.cost_per_impression_cents as cpm_cents, 'adgate' as source
              FROM impressions i
              JOIN campaigns c ON c.id = i.campaign_id
              JOIN qr_codes q ON q.id = i.qr_code_id
              WHERE q.restaurant_id = ${restaurantId}

              UNION ALL

              -- Programmatic impressions
              SELECT pi.created_at, pi.completed, pi.estimated_cpm_cents as cpm_cents, pi.network as source
              FROM programmatic_impressions pi
              WHERE pi.restaurant_id = ${restaurantId}
            ) combined
            WHERE created_at >= NOW() - CAST(${periodDays + ' days'} AS INTERVAL)
            GROUP BY DATE(created_at), source
            ORDER BY date ASC
        `);
        let totalScans = 0;
        let revenueEarnedCents = 0;
        const revenueBySource = { adgate: 0, google: 0, meta: 0, amazon: 0 };
        const scansMap = new Map();
        for (const row of revenueRows) {
            const dateStr = new Date(row.date).toISOString().split('T')[0];
            const impressions = Number(row.impressions) || 0;
            const rev = Math.round((Number(row.gross_revenue_cents) || 0) * constants_1.REVENUE_SHARE_RESTAURANT);
            totalScans += impressions;
            revenueEarnedCents += rev;
            if (row.source in revenueBySource) {
                revenueBySource[row.source] += rev;
            }
            scansMap.set(dateStr, (scansMap.get(dateStr) || 0) + impressions);
        }
        const scansByDay = Array.from(scansMap.entries()).map(([date, scans]) => ({
            date,
            scans,
            impressions: scans
        })).sort((a, b) => a.date.localeCompare(b.date));
        const overview = {
            totalScans,
            totalScansChange: 0, // Mocked for now
            revenueEarnedCents,
            revenueEarnedChange: 0,
            activeQRCodes: 0,
            avgDailyScans: periodDays > 0 ? totalScans / periodDays : 0,
            scansByDay,
            topQRCodes: [],
            revenueBySource
        };
        return (0, response_1.ok)(overview);
    }
    catch (err) {
        return (0, response_1.serverError)(err);
    }
}
exports.handler = handler;
