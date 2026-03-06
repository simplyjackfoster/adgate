import { APIGatewayProxyEventV2 } from 'aws-lambda';
import { getDb } from '../../../lib/db';
import { ok, notFound, serverError } from '../../../lib/response';
import type { Restaurant } from '@adgate/types';
import type { AuthorizerContext } from '../../../lib/types';

const db = getDb();

export async function handler(event: APIGatewayProxyEventV2) {
    try {
        // We assume the auth-authorizer injects the sub into context (or we can get it from the token)
        // For simplicity, let's assume it's available in authorizer context or we parse JWT here.
        // In API GW HTTP APIs, authorizer context is at event.requestContext.authorizer.jwt.claims.sub
        const authorizer = (event.requestContext as any).authorizer as AuthorizerContext;
        const auth0Sub = authorizer.jwt.claims.sub;

        if (!auth0Sub) {
            return serverError(new Error('Missing auth sub'));
        }

        const rows = await db`SELECT * FROM restaurants WHERE owner_id = ${auth0Sub}` as Restaurant[];

        if (!rows.length) {
            return notFound('Restaurant profile not found');
        }

        return ok(rows[0]);
    } catch (err) {
        return serverError(err);
    }
}
