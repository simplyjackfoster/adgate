import { APIGatewayProxyEventV2 } from 'aws-lambda';
import { getDb } from '../../../lib/db';
import { ok, notFound, serverError, badRequest } from '../../../lib/response';
import type { AdNetworkId } from '@adgate/types';

const db = getDb();

export async function handler(event: APIGatewayProxyEventV2) {
    try {
        const auth0Sub = (event.requestContext as any)?.authorizer?.jwt?.claims?.sub;
        if (!auth0Sub) return serverError(new Error('Missing auth sub'));

        if (!event.body) return badRequest('Missing body');
        const body = JSON.parse(event.body);
        const { enabledNetworks, networkPriority } = body as { enabledNetworks: AdNetworkId[], networkPriority: AdNetworkId[] };

        if (!enabledNetworks || !Array.isArray(enabledNetworks) || enabledNetworks.length === 0) {
            return badRequest('enabledNetworks must be a non-empty array');
        }

        if (!networkPriority || !Array.isArray(networkPriority)) {
            return badRequest('networkPriority must be an array');
        }

        if (!enabledNetworks.includes('adgate')) return badRequest('adgate must be enabled');
        if (networkPriority[0] !== 'adgate') return badRequest('adgate must be first in priority');

        // Check if permutations match (using Set length as simple check)
        const enSet = new Set(enabledNetworks);
        const prioSet = new Set(networkPriority);
        if (enSet.size !== enabledNetworks.length || prioSet.size !== networkPriority.length) {
            return badRequest('Duplicate elements in arrays');
        }
        if (enSet.size !== prioSet.size || ![...enSet].every(n => prioSet.has(n))) {
            return badRequest('networkPriority must contain exactly the same items as enabledNetworks');
        }

        const validNetworks = ['adgate', 'google', 'meta', 'amazon'];
        if (!enabledNetworks.every(n => validNetworks.includes(n))) return badRequest('Invalid network ID');

        const restRows = (await db`SELECT id FROM restaurants WHERE owner_id = ${auth0Sub}`) as Record<string, any>[];
        if (!restRows || !restRows.length) return notFound('Restaurant not found');
        const restaurantId = restRows[0].id;

        await db`
            UPDATE restaurants
            SET enabled_networks = ${enabledNetworks},
                network_priority = ${networkPriority},
                updated_at = NOW()
            WHERE id = ${restaurantId}
        `;

        return ok({ message: 'Saved successfully' });
    } catch (err) {
        return serverError(err);
    }
}
