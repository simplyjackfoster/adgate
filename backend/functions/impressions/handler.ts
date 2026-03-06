import { APIGatewayProxyEventV2 } from 'aws-lambda';
import { getDb } from '../../lib/db';
import { ok, badRequest, serverError } from '../../lib/response';

const db = getDb();

export async function handler(event: APIGatewayProxyEventV2) {
    try {
        const body = JSON.parse(event.body ?? '{}');
        const { qrCodeId, campaignId, creativeId, deviceFpHash, skippedAtSeconds, completed } = body;

        if (!qrCodeId || !campaignId || !creativeId || !deviceFpHash) {
            return badRequest('Missing required fields');
        }

        // Write impression
        await db`
      INSERT INTO impressions (qr_code_id, campaign_id, creative_id, device_fp_hash, skipped_at_seconds, completed)
      VALUES (${qrCodeId}, ${campaignId}, ${creativeId}, ${deviceFpHash}, ${skippedAtSeconds ?? null}, ${completed})
    `;

        // Deduct from campaign budget (CPM billing)
        if (completed) {
            await db`
        UPDATE campaigns
        SET spent_cents = spent_cents + (SELECT cpm_cents FROM campaigns WHERE id = ${campaignId})
        WHERE id = ${campaignId}
      `;
        }

        return ok({ success: true });
    } catch (err) {
        return serverError(err);
    }
}
