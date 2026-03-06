"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handler = void 0;
const db_1 = require("../../../lib/db");
const response_1 = require("../../../lib/response");
const db = (0, db_1.getDb)();
async function handler(event) {
    try {
        const restaurantId = event.queryStringParameters?.restaurantId;
        if (!restaurantId)
            return (0, response_1.badRequest)('restaurantId required');
        const rows = await db `SELECT * FROM qr_codes WHERE restaurant_id = ${restaurantId} ORDER BY created_at DESC`;
        return (0, response_1.ok)(rows);
    }
    catch (err) {
        return (0, response_1.serverError)(err);
    }
}
exports.handler = handler;
