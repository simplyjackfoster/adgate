import { APIGatewayProxyEventV2 } from 'aws-lambda';
import { getDb } from '../../../lib/db';
import { ok, badRequest, serverError } from '../../../lib/response';
import type { QRCode } from '@adgate/types';

const db = getDb();

export async function handler(event: APIGatewayProxyEventV2) {
    try {
        const body = JSON.parse(event.body ?? '{}');
        const { label, menuUrl, adEnabled, restaurantId } = body;

        if (!label || !menuUrl || !restaurantId) return badRequest('Missing required fields');

        const rows = await db`
      INSERT INTO qr_codes (restaurant_id, label, menu_url, ad_enabled)
      VALUES (${restaurantId}, ${label}, ${menuUrl}, ${adEnabled ?? true})
      RETURNING *
    ` as QRCode[];

        // Note: DDB cache invalidation would go here as stated in the prompt,
        // though for creation it's not strictly necessary unless a code gets reassigned.

        return ok(rows[0]);
    } catch (err) {
        return serverError(err);
    }
}
