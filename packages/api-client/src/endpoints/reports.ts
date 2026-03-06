import client from '../client';
import type { AnalyticsOverview } from '@adgate/types';

export async function getAnalyticsOverview(period = '30d'): Promise<AnalyticsOverview> {
    const { data } = await client.get<AnalyticsOverview>('/analytics/overview', {
        params: { period }
    });
    return data;
}
