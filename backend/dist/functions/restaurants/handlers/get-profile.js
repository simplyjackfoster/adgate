"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handler = void 0;
const db_1 = require("../../../lib/db");
const response_1 = require("../../../lib/response");
const db = (0, db_1.getDb)();
async function handler(event) {
    try {
        // We assume the auth-authorizer injects the sub into context (or we can get it from the token)
        // For simplicity, let's assume it's available in authorizer context or we parse JWT here.
        // In API GW HTTP APIs, authorizer context is at event.requestContext.authorizer.jwt.claims.sub
        const authorizer = event.requestContext.authorizer;
        const auth0Sub = authorizer.jwt.claims.sub;
        if (!auth0Sub) {
            return (0, response_1.serverError)(new Error('Missing auth sub'));
        }
        const rows = await db `SELECT * FROM restaurants WHERE owner_id = ${auth0Sub}`;
        if (!rows.length) {
            return (0, response_1.notFound)('Restaurant profile not found');
        }
        return (0, response_1.ok)(rows[0]);
    }
    catch (err) {
        return (0, response_1.serverError)(err);
    }
}
exports.handler = handler;
