"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handler = void 0;
const db_1 = require("../../../lib/db");
const response_1 = require("../../../lib/response");
const db = (0, db_1.getDb)();
async function handler(event) {
    try {
        const auth0Sub = event.requestContext?.authorizer?.jwt?.claims?.sub;
        if (!auth0Sub)
            return (0, response_1.serverError)(new Error('Missing auth sub'));
        if (!event.body)
            return (0, response_1.badRequest)('Missing body');
        const body = JSON.parse(event.body);
        const { enabledNetworks, networkPriority } = body;
        if (!enabledNetworks || !Array.isArray(enabledNetworks) || enabledNetworks.length === 0) {
            return (0, response_1.badRequest)('enabledNetworks must be a non-empty array');
        }
        if (!networkPriority || !Array.isArray(networkPriority)) {
            return (0, response_1.badRequest)('networkPriority must be an array');
        }
        if (!enabledNetworks.includes('adgate'))
            return (0, response_1.badRequest)('adgate must be enabled');
        if (networkPriority[0] !== 'adgate')
            return (0, response_1.badRequest)('adgate must be first in priority');
        // Check if permutations match (using Set length as simple check)
        const enSet = new Set(enabledNetworks);
        const prioSet = new Set(networkPriority);
        if (enSet.size !== enabledNetworks.length || prioSet.size !== networkPriority.length) {
            return (0, response_1.badRequest)('Duplicate elements in arrays');
        }
        if (enSet.size !== prioSet.size || ![...enSet].every(n => prioSet.has(n))) {
            return (0, response_1.badRequest)('networkPriority must contain exactly the same items as enabledNetworks');
        }
        const validNetworks = ['adgate', 'google', 'meta', 'amazon'];
        if (!enabledNetworks.every(n => validNetworks.includes(n)))
            return (0, response_1.badRequest)('Invalid network ID');
        const restRows = (await db `SELECT id FROM restaurants WHERE owner_id = ${auth0Sub}`);
        if (!restRows || !restRows.length)
            return (0, response_1.notFound)('Restaurant not found');
        const restaurantId = restRows[0].id;
        await db `
            UPDATE restaurants
            SET enabled_networks = ${enabledNetworks},
                network_priority = ${networkPriority},
                updated_at = NOW()
            WHERE id = ${restaurantId}
        `;
        return (0, response_1.ok)({ message: 'Saved successfully' });
    }
    catch (err) {
        return (0, response_1.serverError)(err);
    }
}
exports.handler = handler;
