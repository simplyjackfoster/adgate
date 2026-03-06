import { getDb } from '../../lib/db';
import { getConfig } from '../../lib/ssm';
import Stripe from 'stripe';

const db = getDb();

export async function handler() {
    // Triggered by EventBridge Scheduler (e.g. cron on 1st of month)
    try {
        console.log('Starting monthly payout processing...');
        const config = await getConfig();
        const stripe = new Stripe(config.STRIPE_SECRET_KEY, { apiVersion: '2023-10-16' });

        // In a real execution, we would aggregate impressions by restaurant,
        // calculate 30% revenue share, insert payout records, and do Stripe Transfers.
        // Mock for scaffold:
        const activeRestaurants = await db`SELECT * FROM restaurants WHERE status = 'active'`;
        console.log(`Processed ${activeRestaurants.length} active restaurants for payout.`);

        return { success: true };
    } catch (err) {
        console.error('Payout processing failed', err);
        throw err;
    }
}
