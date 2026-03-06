// Lazy Stripe client — only initialised in functions that need it,
// so the scan Lambda cold-start is not affected.
let _stripe: import('stripe').default | null = null;

export async function getStripe(): Promise<import('stripe').default> {
    if (_stripe) return _stripe;

    const Stripe = (await import('stripe')).default;
    const secretKey = process.env.STRIPE_SECRET_KEY;
    if (!secretKey) throw new Error('STRIPE_SECRET_KEY is not set');

    _stripe = new Stripe(secretKey, { apiVersion: '2023-10-16' });
    return _stripe;
}
