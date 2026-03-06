"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.handler = void 0;
const db_1 = require("../../../lib/db");
const ssm_1 = require("../../../lib/ssm");
const response_1 = require("../../../lib/response");
const stripe_1 = __importDefault(require("stripe"));
const db = (0, db_1.getDb)();
async function handler(event) {
    try {
        const sig = event.headers['stripe-signature'];
        const config = await (0, ssm_1.getConfig)();
        const stripe = new stripe_1.default(config.STRIPE_SECRET_KEY, { apiVersion: '2023-10-16' });
        let stripeEvent;
        try {
            stripeEvent = stripe.webhooks.constructEvent(event.body, sig, config.STRIPE_WEBHOOK_SECRET);
        }
        catch (err) {
            return (0, response_1.badRequest)(`Webhook Error: ${err.message}`);
        }
        if (stripeEvent.type === 'payment_intent.succeeded') {
            const paymentIntent = stripeEvent.data.object;
            const advertiserId = paymentIntent.metadata.advertiserId;
            if (advertiserId) {
                // Increment wallet balance using atomic update via Neon
                await db `
          UPDATE wallets
          SET balance_cents = balance_cents + ${paymentIntent.amount}, updated_at = NOW()
          WHERE advertiser_id = ${advertiserId}
        `;
                // Write transaction record
                await db `
          INSERT INTO wallet_transactions (wallet_id, type, amount_cents, description, stripe_payment_intent_id)
          SELECT id, 'topup', ${paymentIntent.amount}, 'Stripe automatic top-up', ${paymentIntent.id}
          FROM wallets WHERE advertiser_id = ${advertiserId}
        `;
            }
        }
        return (0, response_1.ok)({ received: true });
    }
    catch (err) {
        return (0, response_1.serverError)(err);
    }
}
exports.handler = handler;
