import { APIGatewayProxyEventV2 } from 'aws-lambda';
import { getDb } from '../../../lib/db';
import { ok, serverError } from '../../../lib/response';
import type { Campaign } from '@adgate/types';
import type { AuthorizerContext } from '../../../lib/types';

const db = getDb();

export async function handler(event: APIGatewayProxyEventV2) {
    try {
        const authorizer = (event.requestContext as any).authorizer as AuthorizerContext;
        const auth0Sub = authorizer.jwt.claims.sub;
        if (!auth0Sub) return serverError(new Error('Missing auth sub'));

        // Authenticated advertiser
        const advRows = await db`SELECT id FROM advertisers WHERE owner_id = ${auth0Sub}` as { id: string }[];
        if (!advRows.length) return ok([]);
        const advertiserId = advRows[0].id;

        // Join campaigns with stats
        const campaigns = await db`
      SELECT c.*, 
             COALESCE(c.impression_count, 0) as impressions,
             COALESCE(c.click_count, 0) as clicks,
             CASE WHEN COALESCE(c.impression_count, 0) > 0 THEN (COALESCE(c.click_count, 0)::float / c.impression_count) ELSE 0 END as ctr,
             c.spent_cents as "spentCents",
             c.cost_per_impression_cents * 1000 as cpm
      FROM campaigns c
      WHERE c.advertiser_id = ${advertiserId}
      ORDER BY c.created_at DESC
    ` as (Campaign & { impressions: string | number; clicks: string | number; ctr: number; spentCents: number; cpm: number })[];

        // Map to include a `stats` object as defined by CampaignWithStats
        const mapped = campaigns.map((c) => ({
            ...c,
            stats: {
                impressions: Number(c.impressions),
                clicks: Number(c.clicks),
                ctr: Number(c.ctr),
                spentCents: Number(c.spentCents),
                cpm: Number(c.cpm)
            }
        }));

        return ok(mapped);
    } catch (err) {
        return serverError(err);
    }
}
