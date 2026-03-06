import { APIGatewayProxyEventV2 } from 'aws-lambda';
import { getDb } from '../../../lib/db';
import { ok, badRequest, serverError } from '../../../lib/response';
import type { QRCode } from '@adgate/types';

const db = getDb();

export async function handler(event: APIGatewayProxyEventV2) {
    try {
        const restaurantId = event.queryStringParameters?.restaurantId;
        if (!restaurantId) return badRequest('restaurantId required');

        const rows = await db`SELECT * FROM qr_codes WHERE restaurant_id = ${restaurantId} ORDER BY created_at DESC` as QRCode[];

        return ok(rows);
    } catch (err) {
        return serverError(err);
    }
}
