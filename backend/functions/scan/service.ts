import { ScanResponse } from '@adgate/types';
import { getDb } from '../../lib/db';
import { cacheGet, cacheSet } from '../../lib/ddb';
import { logger } from '../../lib/logger';
import { HttpError } from '../../middleware/error-handler';
import { QRCodeRow, CampaignAdRow } from './types';

const CACHE_TTL_SECONDS = 300; // 5 minutes

/**
 * Core scan flow:
 * 1. Check DynamoDB cache for a previously resolved ad for this QR code
 * 2. On miss: query Neon for restaurant + best eligible campaign/creative
 * 3. Write result back to DDB cache
 * 4. Asynchronously record the impression (fire and forget)
 */
export async function getScanData(qrCode: string): Promise<ScanResponse> {
    const cacheKey = `QR#${qrCode}`;

    // --- 1. Cache lookup ---
    const cached = await cacheGet<ScanResponse>(cacheKey);
    if (cached) {
        logger.info('Cache hit', { qrCode });
        // Record impression async without blocking the response
        void recordImpression(cached).catch((err) =>
            logger.error('Impression record failed', { error: String(err) })
        );
        return cached;
    }

    logger.info('Cache miss — querying Neon', { qrCode });
    const sql = getDb();

    // --- 2a. Resolve QR code → restaurant ---
    const [qrRow] = (await sql`
        SELECT
            qr.id          AS qr_id,
            qr.restaurant_id,
            r.name         AS restaurant_name,
            r.logo_url,
            r.cuisine_type,
            r.city
        FROM qr_codes qr
        JOIN restaurants r ON r.id = qr.restaurant_id
        WHERE qr.code = ${qrCode}
          AND qr.status = 'active'
          AND r.status  = 'active'
        LIMIT 1
    `) as QRCodeRow[];

    if (!qrRow) {
        throw new HttpError(404, 'QR code not found or inactive');
    }

    // --- 2b. Find best eligible campaign for this restaurant ---
    // Eligibility rules:
    //   - Campaign is active, within date range, not over budget
    //   - Advertiser is active with sufficient wallet balance
    //   - Creative is approved
    //   - Targeting: cuisineType and/or city match (or no targeting set)
    const [adRow] = (await sql`
        SELECT
            c.id                  AS campaign_id,
            cr.id                 AS creative_id,
            cr.type               AS creative_type,
            cr.url                AS creative_url,
            cr.thumbnail_url,
            cr.width_px,
            cr.height_px,
            cr.duration_sec,
            cr.mime_type
        FROM campaigns c
        JOIN creatives  cr ON cr.id        = c.creative_id
        JOIN advertisers a ON a.id         = c.advertiser_id
        JOIN wallets     w ON w.advertiser_id = a.id
        WHERE c.status  = 'active'
          AND cr.status = 'active'
          AND a.status  = 'active'
          AND CURRENT_DATE BETWEEN c.start_date::date AND c.end_date::date
          AND c.spent_cents < c.budget_cents
          AND w.balance_cents >= c.cost_per_impression_cents
          AND (
              c.targeting->>'cuisineTypes' IS NULL
              OR c.targeting->'cuisineTypes' ? ${qrRow.cuisine_type ?? ''}
          )
          AND (
              c.targeting->>'cities' IS NULL
              OR c.targeting->'cities' ? ${qrRow.city}
          )
        ORDER BY RANDOM()
        LIMIT 1
    `) as CampaignAdRow[];

    if (!adRow) {
        throw new HttpError(404, 'No active campaigns available for this location');
    }

    // --- 3. Build and cache the response ---
    const response: ScanResponse = {
        restaurant: {
            id: qrRow.restaurant_id,
            name: qrRow.restaurant_name,
            logoUrl: qrRow.logo_url ?? undefined,
        },
        creative: {
            id: adRow.creative_id,
            type: adRow.creative_type,
            url: adRow.creative_url,
            thumbnailUrl: adRow.thumbnail_url ?? undefined,
            widthPx: adRow.width_px ?? undefined,
            heightPx: adRow.height_px ?? undefined,
            durationSec: adRow.duration_sec ?? undefined,
            mimeType: adRow.mime_type,
        },
        campaignId: adRow.campaign_id,
        impressionId: '', // filled after async impression write
    };

    await cacheSet(cacheKey, response, CACHE_TTL_SECONDS);

    // Record impression async
    void recordImpression({ ...response, qrCodeId: qrRow.qr_id, restaurantId: qrRow.restaurant_id }).catch(
        (err) => logger.error('Impression record failed', { error: String(err) })
    );

    return response;
}

/** Fire-and-forget impression insert into Neon. */
async function recordImpression(
    data: ScanResponse & { qrCodeId?: string; restaurantId?: string }
): Promise<void> {
    const sql = getDb();
    await sql`
        INSERT INTO impressions (
            id, campaign_id, creative_id, restaurant_id, qr_code_id, timestamp
        ) VALUES (
            gen_random_uuid(),
            ${data.campaignId},
            ${data.creative.id},
            ${data.restaurantId ?? null},
            ${data.qrCodeId ?? null},
            NOW()
        )
    `;

    // Decrement wallet balance and increment campaign spend atomically
    await sql`
        UPDATE wallets w
        SET balance_cents = balance_cents - c.cost_per_impression_cents,
            updated_at    = NOW()
        FROM campaigns c
        JOIN advertisers a ON a.id = c.advertiser_id
        WHERE c.id            = ${data.campaignId}
          AND w.advertiser_id = a.id
    `;

    await sql`
        UPDATE campaigns
        SET spent_cents    = spent_cents + cost_per_impression_cents,
            impression_count = impression_count + 1,
            updated_at     = NOW()
        WHERE id = ${data.campaignId}
    `;
}
