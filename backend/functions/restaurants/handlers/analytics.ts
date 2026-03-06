import { APIGatewayProxyEventV2 } from 'aws-lambda';
import { getDb } from '../../../lib/db';
import { ok, badRequest, serverError } from '../../../lib/response';

const db = getDb();

export async function handler(event: APIGatewayProxyEventV2) {
    try {
        const auth0Sub = (event.requestContext?.authorizer as any)?.jwt?.claims?.sub;
        if (!auth0Sub) return serverError(new Error('Missing auth sub'));

        const periodStr = event.queryStringParameters?.period ?? '30d';
        const periodDays = parseInt(periodStr.replace('d', ''), 10);
        if (isNaN(periodDays)) return badRequest('Invalid period');

        // Get restaurant
        const restRows = await db`SELECT id FROM restaurants WHERE owner_id = ${auth0Sub}`;
        if (!restRows.length) return ok({}); // return empty
        const restaurantId = restRows[0].id;

        // Aggregate analytics (Simplified mock-like logic per the prompt)
        // In a real scenario, this involves JOINs over impressions and creatives
        const overview = {
            totalScans: 0,
            totalScansChange: 0,
            revenueEarnedCents: 0,
            revenueEarnedChange: 0,
            activeQRCodes: 0,
            avgDailyScans: 0,
            scansByDay: [],
            topQRCodes: []
        };

        return ok(overview);
    } catch (err) {
        return serverError(err);
    }
}
