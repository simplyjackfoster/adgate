import { APIGatewayProxyEventV2 } from 'aws-lambda';
import { REVENUE_SHARE_RESTAURANT } from '../../../lib/constants';
import { getDb } from '../../../lib/db';
import { ok, badRequest, serverError } from '../../../lib/response';

const db = getDb();

export async function handler(event: APIGatewayProxyEventV2) {
    try {
        const auth0Sub = (event.requestContext as any)?.authorizer?.jwt?.claims?.sub;
        if (!auth0Sub) return serverError(new Error('Missing auth sub'));

        const periodStr = event.queryStringParameters?.period ?? '30d';
        const periodDays = parseInt(periodStr.replace('d', ''), 10);
        if (isNaN(periodDays)) return badRequest('Invalid period');

        // Get restaurant
        const restRows = (await db`SELECT id FROM restaurants WHERE owner_id = ${auth0Sub}`) as unknown as { id: string }[];
        if (!restRows.length) return ok({}); // return empty
        const restaurantId = restRows[0].id;

        // Combined revenue query
        const revenueRows = (await db`
            SELECT
              DATE(created_at) as date,
              COUNT(*) as impressions,
              SUM(CASE WHEN completed THEN cpm_cents / 1000.0 ELSE 0 END) as gross_revenue_cents,
              source
            FROM (
              -- Native impressions
              SELECT i.timestamp as created_at, i.completed, c.cost_per_impression_cents as cpm_cents, 'adgate' as source
              FROM impressions i
              JOIN campaigns c ON c.id = i.campaign_id
              JOIN qr_codes q ON q.id = i.qr_code_id
              WHERE q.restaurant_id = ${restaurantId}

              UNION ALL

              -- Programmatic impressions
              SELECT pi.created_at, pi.completed, pi.estimated_cpm_cents as cpm_cents, pi.network as source
              FROM programmatic_impressions pi
              WHERE pi.restaurant_id = ${restaurantId}
            ) combined
            WHERE created_at >= NOW() - CAST(${periodDays + ' days'} AS INTERVAL)
            GROUP BY DATE(created_at), source
            ORDER BY date ASC
        `) as unknown as { date: string; impressions: string; gross_revenue_cents: string; source: string }[];

        let totalScans = 0;
        let revenueEarnedCents = 0;
        const revenueBySource = { adgate: 0, google: 0, meta: 0, amazon: 0 };
        const scansMap = new Map<string, number>();

        for (const row of revenueRows) {
            const dateStr = new Date(row.date).toISOString().split('T')[0];
            const impressions = Number(row.impressions) || 0;
            const rev = Math.round((Number(row.gross_revenue_cents) || 0) * REVENUE_SHARE_RESTAURANT);

            totalScans += impressions;
            revenueEarnedCents += rev;

            if (row.source in revenueBySource) {
                (revenueBySource as any)[row.source] += rev;
            }

            scansMap.set(dateStr, (scansMap.get(dateStr) || 0) + impressions);
        }

        const scansByDay = Array.from(scansMap.entries()).map(([date, scans]) => ({
            date,
            scans,
            impressions: scans
        })).sort((a, b) => a.date.localeCompare(b.date));

        const overview = {
            totalScans,
            totalScansChange: 0, // Mocked for now
            revenueEarnedCents,
            revenueEarnedChange: 0,
            activeQRCodes: 0,
            avgDailyScans: periodDays > 0 ? totalScans / periodDays : 0,
            scansByDay,
            topQRCodes: [],
            revenueBySource
        };

        return ok(overview);
    } catch (err) {
        return serverError(err);
    }
}
