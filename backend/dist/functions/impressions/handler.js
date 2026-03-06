"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handler = void 0;
const db_1 = require("../../lib/db");
const response_1 = require("../../lib/response");
const db = (0, db_1.getDb)();
async function handler(event) {
    try {
        const body = JSON.parse(event.body ?? '{}');
        const { qrCodeId, campaignId, creativeId, deviceFpHash, skippedAtSeconds, completed } = body;
        if (!qrCodeId || !campaignId || !creativeId || !deviceFpHash) {
            return (0, response_1.badRequest)('Missing required fields');
        }
        // Write impression
        await db `
      INSERT INTO impressions (qr_code_id, campaign_id, creative_id, device_fp_hash, skipped_at_seconds, completed)
      VALUES (${qrCodeId}, ${campaignId}, ${creativeId}, ${deviceFpHash}, ${skippedAtSeconds ?? null}, ${completed})
    `;
        // Deduct from campaign budget (CPM billing)
        if (completed) {
            await db `
        UPDATE campaigns
        SET spent_cents = spent_cents + (SELECT cpm_cents FROM campaigns WHERE id = ${campaignId})
        WHERE id = ${campaignId}
      `;
        }
        return (0, response_1.ok)({ success: true });
    }
    catch (err) {
        return (0, response_1.serverError)(err);
    }
}
exports.handler = handler;
