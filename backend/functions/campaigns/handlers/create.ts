import { APIGatewayProxyEventV2 } from 'aws-lambda';
import { getDb } from '../../../lib/db';
import { ok, badRequest, serverError } from '../../../lib/response';
import type { Campaign } from '@adgate/types';
import type { AuthorizerContext } from '../../../lib/types';

const db = getDb();

export async function handler(event: APIGatewayProxyEventV2) {
    try {
        const authorizer = (event.requestContext as any).authorizer as AuthorizerContext;
        const auth0Sub = authorizer.jwt.claims.sub;
        if (!auth0Sub) return serverError(new Error('Missing auth sub'));

        const advRows = await db`SELECT id FROM advertisers WHERE owner_id = ${auth0Sub}` as { id: string }[];
        if (!advRows.length) return badRequest('Advertiser not found');
        const advertiserId = advRows[0].id;

        const body = JSON.parse(event.body ?? '{}');
        const {
            name, budget_cents, cpm_cents, start_date, end_date,
            target_lat, target_lng, target_radius_km, target_categories
        } = body;

        // Validate wallet balance >= budget_cents
        const walletRows = await db`SELECT balance_cents FROM wallets WHERE advertiser_id = ${advertiserId}` as { balance_cents: number }[];
        if (!walletRows.length || walletRows[0].balance_cents < budget_cents) {
            return badRequest('Insufficient wallet balance');
        }

        // Insert campaign
        const rows = await db`
      INSERT INTO campaigns (advertiser_id, name, budget_cents, cost_per_impression_cents, start_date, end_date, target_lat, target_lng, target_radius_km, target_categories)
      VALUES (${advertiserId}, ${name}, ${budget_cents}, ${cpm_cents || 70}, ${start_date}, ${end_date}, ${target_lat}, ${target_lng}, ${target_radius_km || 10}, ${target_categories || '{}'})
      RETURNING *
    ` as Campaign[];

        return ok(rows[0]);
    } catch (err) {
        return serverError(err);
    }
}
