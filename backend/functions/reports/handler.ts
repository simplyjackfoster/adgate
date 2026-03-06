import { APIGatewayProxyEventV2 } from 'aws-lambda';
import { getDb } from '../../lib/db';
import { ok, badRequest, serverError } from '../../lib/response';
import type { AuthorizerContext } from '../../lib/types';

const db = getDb();

interface ReportRow {
    campaignName: string;
    creativeHeadline: string;
    date: string;
    impressions: number;
    completedImpressions: number;
    skippedImpressions: number;
    completionRatePct: number;
    spendCents: number;
    spendFormatted: string;
}

function toCSV(rows: ReportRow[]): string {
    const headers = [
        'Campaign', 'Creative', 'Date', 'Impressions',
        'Completed', 'Skipped', 'Completion Rate (%)', 'Spend'
    ];
    const lines = rows.map(r => [
        `"${r.campaignName}"`,
        `"${r.creativeHeadline}"`,
        r.date,
        r.impressions,
        r.completedImpressions,
        r.skippedImpressions,
        r.completionRatePct,
        `"${r.spendFormatted}"`,
    ].join(','));
    return [headers.join(','), ...lines].join('\n');
}

export async function handler(event: APIGatewayProxyEventV2) {
    try {
        const authorizer = (event.requestContext as any).authorizer as AuthorizerContext;
        const auth0Sub = authorizer?.jwt?.claims?.sub;
        const role = authorizer?.jwt?.claims?.['https://adgate.io/role'];

        if (!auth0Sub || role !== 'advertiser') {
            return badRequest('Advertiser access required');
        }

        const { from, to, campaignId, format = 'json' } = event.queryStringParameters ?? {};
        if (!from || !to) return badRequest('Missing from or to dates');

        const advertiserRows = await db`SELECT id FROM advertisers WHERE owner_id = ${auth0Sub}` as { id: string }[];
        if (!advertiserRows.length) return badRequest('Advertiser not found');
        const advertiserId = advertiserRows[0].id;

        const rows = await db`
            SELECT
                c.name                                    AS campaign_name,
                cr.headline                               AS creative_headline,
                DATE(i.created_at)                        AS date,
                COUNT(*)                                  AS impressions,
                COUNT(*) FILTER (WHERE i.completed)       AS completed_impressions,
                COUNT(*) FILTER (WHERE NOT i.completed)   AS skipped_impressions,
                ROUND(
                    COUNT(*) FILTER (WHERE i.completed)::numeric
                    / NULLIF(COUNT(*), 0) * 100, 2
                )                                         AS completion_rate_pct,
                SUM(CASE WHEN i.completed THEN c.cpm_cents / 1000.0 ELSE 0 END)
                                                            AS spend_cents
            FROM impressions i
            JOIN campaigns c ON c.id = i.campaign_id
            JOIN creatives cr ON cr.id = i.creative_id
            WHERE c.advertiser_id = ${advertiserId}
              AND i.created_at >= ${from}::timestamp
              AND i.created_at < ${to}::timestamp + INTERVAL '1 day'
              AND (${campaignId || null}::uuid IS NULL OR c.id = ${campaignId || null}::uuid)
            GROUP BY c.name, cr.headline, DATE(i.created_at)
            ORDER BY date DESC, c.name
        ` as any[];

        const reportRows: ReportRow[] = rows.map(r => {
            const spend = Number(r.spend_cents) || 0;
            return {
                campaignName: String(r.campaign_name),
                creativeHeadline: String(r.creative_headline),
                date: String(r.date),
                impressions: Number(r.impressions),
                completedImpressions: Number(r.completed_impressions),
                skippedImpressions: Number(r.skipped_impressions),
                completionRatePct: Number(r.completion_rate_pct) || 0,
                spendCents: spend,
                spendFormatted: `$${(spend / 100).toFixed(2)}`
            };
        });

        if (format === 'csv') {
            const csv = toCSV(reportRows);
            return {
                statusCode: 200,
                headers: {
                    'Content-Type': 'text/csv',
                    'Content-Disposition': `attachment; filename="adgate-report-${from}-${to}.csv"`
                },
                body: csv
            };
        }

        return ok(reportRows);
    } catch (err) {
        return serverError(err);
    }
}
