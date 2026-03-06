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
        const advRows = await db `SELECT id FROM advertisers WHERE owner_id = ${auth0Sub}`;
        if (!advRows.length)
            return (0, response_1.badRequest)('Advertiser not found');
        const advertiserId = advRows[0].id;
        const body = JSON.parse(event.body ?? '{}');
        const { name, budget_cents, cpm_cents, start_date, end_date, target_lat, target_lng, target_radius_km, target_categories } = body;
        // Validate wallet balance >= budget_cents
        const walletRows = await db `SELECT balance_cents FROM wallets WHERE advertiser_id = ${advertiserId}`;
        if (!walletRows.length || walletRows[0].balance_cents < budget_cents) {
            return (0, response_1.badRequest)('Insufficient wallet balance');
        }
        // Insert campaign
        const rows = await db `
      INSERT INTO campaigns (advertiser_id, name, budget_cents, cost_per_impression_cents, start_date, end_date, target_lat, target_lng, target_radius_km, target_categories)
      VALUES (${advertiserId}, ${name}, ${budget_cents}, ${cpm_cents || 70}, ${start_date}, ${end_date}, ${target_lat}, ${target_lng}, ${target_radius_km || 10}, ${target_categories || '{}'})
      RETURNING *
    `;
        return (0, response_1.ok)(rows[0]);
    }
    catch (err) {
        return (0, response_1.serverError)(err);
    }
}
exports.handler = handler;
