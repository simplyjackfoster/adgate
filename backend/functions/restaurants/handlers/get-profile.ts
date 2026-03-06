import { APIGatewayProxyEventV2 } from 'aws-lambda';
import { getDb } from '../../../lib/db';
import { ok, notFound, serverError } from '../../../lib/response';

const db = getDb();

export async function handler(event: APIGatewayProxyEventV2) {
    try {
        // We assume the auth-authorizer injects the sub into context (or we can get it from the token)
        // For simplicity, let's assume it's available in authorizer context or we parse JWT here.
        // In API GW HTTP APIs, authorizer context is at event.requestContext.authorizer.jwt.claims.sub
        const auth0Sub = (event.requestContext?.authorizer as any)?.jwt?.claims?.sub;

        if (!auth0Sub) {
            return serverError(new Error('Missing auth sub'));
        }

        const rows = await db`SELECT * FROM restaurants WHERE owner_id = ${auth0Sub}`;

        if (!rows.length) {
            return notFound('Restaurant profile not found');
        }

        return ok(rows[0]);
    } catch (err) {
        return serverError(err);
    }
}
