import { getDb } from '../../lib/db';
import { getConfig } from '../../lib/ssm';
import Stripe from 'stripe';
import { REVENUE_SHARE_RESTAURANT } from '../../lib/constants';

const db = getDb();

export async function handler() {
    // Triggered by EventBridge Scheduler (e.g. cron on 1st of month)
    try {
        console.log('Starting monthly payout processing...');
        const config = await getConfig();
        const stripe = new Stripe(config.STRIPE_SECRET_KEY, { apiVersion: '2023-10-16' });

        const currentMonthStart = new Date();
        currentMonthStart.setDate(1);
        currentMonthStart.setHours(0, 0, 0, 0);

        const lastMonthStart = new Date(currentMonthStart);
        lastMonthStart.setMonth(lastMonthStart.getMonth() - 1);

        const activeRestaurants = (await db`SELECT * FROM restaurants WHERE status = 'active'`) as unknown as { id: string }[];

        for (const r of activeRestaurants) {
            const stats = (await db`
                SELECT
                    SUM(CASE WHEN source = 'adgate' THEN cpm_cents / 1000.0 ELSE 0 END) as gross_native_rev,
                    SUM(CASE WHEN source != 'adgate' THEN programmatic_revenue_cents ELSE 0 END) as gross_prog_rev
                FROM (
                    -- Native
                    SELECT c.cost_per_impression_cents as cpm_cents, 0 as programmatic_revenue_cents, 'adgate' as source
                    FROM impressions i
                    JOIN campaigns c ON c.id = i.campaign_id
                    JOIN qr_codes q ON q.id = i.qr_code_id
                    WHERE q.restaurant_id = ${r.id}
                      AND i.completed = true
                      AND i.timestamp >= ${lastMonthStart.toISOString()}
                      AND i.timestamp < ${currentMonthStart.toISOString()}
                      
                    UNION ALL
                    
                    -- Programmatic
                    SELECT 0, COALESCE(pi.revenue_cents, pi.estimated_cpm_cents / 1000.0), pi.network as source
                    FROM programmatic_impressions pi
                    WHERE pi.restaurant_id = ${r.id}
                      AND pi.completed = true
                      AND pi.created_at >= ${lastMonthStart.toISOString()}
                      AND pi.created_at < ${currentMonthStart.toISOString()}
                ) combined
            `) as unknown as { gross_native_rev: string, gross_prog_rev: string }[];

            const nativeRev = Math.round((Number(stats[0]?.gross_native_rev) || 0) * REVENUE_SHARE_RESTAURANT);
            const progRev = Math.round((Number(stats[0]?.gross_prog_rev) || 0) * REVENUE_SHARE_RESTAURANT);
            const totalPayoutCents = nativeRev + progRev;

            if (totalPayoutCents >= 100) { // $1.00 minimum
                console.log(`Restaurant ${r.id} earned ${totalPayoutCents} cents.`);
                // stripe.transfers.create(...)
            }
        }

        console.log(`Processed ${activeRestaurants.length} active restaurants for payout.`);
        return { success: true };
    } catch (err) {
        console.error('Payout processing failed', err);
        throw err;
    }
}
