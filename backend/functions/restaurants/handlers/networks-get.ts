import { APIGatewayProxyEventV2 } from 'aws-lambda';
import { getDb } from '../../../lib/db';
import { ok, notFound, serverError } from '../../../lib/response';
import { NETWORK_ESTIMATED_CPM_CENTS, NETWORK_CPM_RANGES, REVENUE_SHARE_RESTAURANT } from '../../../lib/constants';
import type { NetworkOption, AdNetworkId } from '@adgate/types';

const db = getDb();

const NETWORK_METADATA: Record<AdNetworkId, { name: string; logoUrl: string; description: string }> = {
    adgate: {
        name: 'AdGate Native Campaigns',
        logoUrl: '/logos/adgate.png',
        description: 'Direct advertisers · Highest CPM · Most targeted · Premium ads'
    },
    google: {
        name: 'Google Ads',
        logoUrl: '/logos/google.png',
        description: 'Google video ads · High fill rate · Global advertiser base'
    },
    meta: {
        name: 'Meta Audience Network',
        logoUrl: '/logos/meta.png',
        description: 'Facebook & Instagram ads · Strong local advertiser targeting'
    },
    amazon: {
        name: 'Amazon Ads',
        logoUrl: '/logos/amazon.png',
        description: 'Amazon display & video · Strong retail & consumer targeting'
    }
};

export async function handler(event: APIGatewayProxyEventV2) {
    try {
        const auth0Sub = (event.requestContext as any)?.authorizer?.jwt?.claims?.sub;
        if (!auth0Sub) return serverError(new Error('Missing auth sub'));

        const restRows = (await db`SELECT id, enabled_networks, network_priority FROM restaurants WHERE owner_id = ${auth0Sub}`) as unknown as { id: string, enabled_networks: string[], network_priority: string[] }[];
        if (!restRows.length) return notFound('Restaurant not found');

        const restaurantItem = restRows[0];
        const restaurantId = restaurantItem.id;
        const enabledNetworks = (restaurantItem.enabled_networks || ['adgate']) as AdNetworkId[];
        const networkPriority = (restaurantItem.network_priority || ['adgate', 'google', 'meta', 'amazon']) as AdNetworkId[];

        // Average monthly scans (last 3 months)
        const scanRows = (await db`
            SELECT ROUND(COUNT(*) / 3.0) AS avg_monthly_scans
            FROM impressions i
            JOIN qr_codes q ON q.id = i.qr_code_id
            WHERE q.restaurant_id = ${restaurantId}
              AND i.timestamp >= NOW() - INTERVAL '3 months'
        `) as unknown as { avg_monthly_scans: string }[];

        let avgMonthlyScans = Number(scanRows[0]?.avg_monthly_scans) || 0;
        if (avgMonthlyScans < 200) avgMonthlyScans = 200; // default assumption

        const options: NetworkOption[] = (['adgate', 'google', 'meta', 'amazon'] as AdNetworkId[]).map(id => {
            let estimatedMonthlyMinCents = 0;
            let estimatedMonthlyMaxCents = 0;
            let cpmRangeStr = '';

            if (id === 'adgate') {
                const est = avgMonthlyScans * (NETWORK_ESTIMATED_CPM_CENTS.adgate / 1000) * REVENUE_SHARE_RESTAURANT;
                estimatedMonthlyMinCents = est;
                estimatedMonthlyMaxCents = est;
                cpmRangeStr = '$7.00 CPM';
            } else {
                const range = NETWORK_CPM_RANGES[id];
                estimatedMonthlyMinCents = avgMonthlyScans * (range.min / 1000) * REVENUE_SHARE_RESTAURANT;
                estimatedMonthlyMaxCents = avgMonthlyScans * (range.max / 1000) * REVENUE_SHARE_RESTAURANT;
                cpmRangeStr = range.display;
            }

            const baseCpmCents = id === 'adgate'
                ? NETWORK_ESTIMATED_CPM_CENTS.adgate
                : NETWORK_ESTIMATED_CPM_CENTS[id];

            return {
                id,
                ...NETWORK_METADATA[id],
                cpmRange: cpmRangeStr,
                estimatedMonthlyCents: avgMonthlyScans * (baseCpmCents / 1000) * REVENUE_SHARE_RESTAURANT,
                estimatedMonthlyMinCents,
                estimatedMonthlyMaxCents,
                enabled: enabledNetworks.includes(id),
                priority: networkPriority.indexOf(id) !== -1 ? networkPriority.indexOf(id) : 99,
                locked: id === 'adgate'
            };
        });

        // Sort properly by priority
        options.sort((a, b) => a.priority - b.priority);

        return ok(options);
    } catch (err) {
        return serverError(err);
    }
}
