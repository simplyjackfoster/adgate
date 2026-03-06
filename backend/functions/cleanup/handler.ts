import { getDb } from '../../lib/db';

const db = getDb();

export async function handler() {
    // Triggered nightly at 2am UTC
    try {
        console.log('Starting cleanup...');
        const res = await db`DELETE FROM impressions WHERE created_at < NOW() - INTERVAL '30 days'` as unknown as { count: number };
        console.log(`Cleaned up ${res.count} old impressions.`);
        return { success: true, count: res.count };
    } catch (err) {
        console.error('Cleanup failed', err);
        throw err;
    }
}
