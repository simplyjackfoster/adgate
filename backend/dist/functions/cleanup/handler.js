"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handler = void 0;
const db_1 = require("../../lib/db");
const db = (0, db_1.getDb)();
async function handler() {
    // Triggered nightly at 2am UTC
    try {
        console.log('Starting cleanup...');
        const res = await db `DELETE FROM impressions WHERE created_at < NOW() - INTERVAL '30 days'`;
        console.log(`Cleaned up ${res.count} old impressions.`);
        return { success: true, count: res.count };
    }
    catch (err) {
        console.error('Cleanup failed', err);
        throw err;
    }
}
exports.handler = handler;
