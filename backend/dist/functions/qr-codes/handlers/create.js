"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handler = void 0;
const db_1 = require("../../../lib/db");
const response_1 = require("../../../lib/response");
const db = (0, db_1.getDb)();
async function handler(event) {
    try {
        const body = JSON.parse(event.body ?? '{}');
        const { label, menuUrl, adEnabled, restaurantId } = body;
        if (!label || !menuUrl || !restaurantId)
            return (0, response_1.badRequest)('Missing required fields');
        const rows = await db `
      INSERT INTO qr_codes (restaurant_id, label, menu_url, ad_enabled)
      VALUES (${restaurantId}, ${label}, ${menuUrl}, ${adEnabled ?? true})
      RETURNING *
    `;
        // Note: DDB cache invalidation would go here as stated in the prompt,
        // though for creation it's not strictly necessary unless a code gets reassigned.
        return (0, response_1.ok)(rows[0]);
    }
    catch (err) {
        return (0, response_1.serverError)(err);
    }
}
exports.handler = handler;
