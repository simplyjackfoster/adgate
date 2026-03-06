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
        const authorizer = event.requestContext.authorizer;
        const auth0Sub = authorizer.jwt.claims.sub;
        if (!auth0Sub)
            return (0, response_1.serverError)(new Error('Missing auth sub'));
        const body = JSON.parse(event.body ?? '{}');
        const { amountCents } = body;
        if (!amountCents || amountCents < 5000)
            return (0, response_1.badRequest)('Minimum topup is $50.00');
        const advertiserRows = await db `SELECT id FROM advertisers WHERE auth0_user_id = ${auth0Sub}`;
        if (!advertiserRows.length) {
            return (0, response_1.badRequest)('Advertiser not found');
        }
        const advertiserId = advertiserRows[0].id;
        const config = await (0, ssm_1.getConfig)();
        const stripe = new stripe_1.default(config.STRIPE_SECRET_KEY, { apiVersion: '2023-10-16' });
        const paymentIntent = await stripe.paymentIntents.create({
            amount: amountCents,
            currency: 'usd',
            metadata: { advertiserId },
        });
        return (0, response_1.ok)({ clientSecret: paymentIntent.client_secret });
    }
    catch (err) {
        return (0, response_1.serverError)(err);
    }
}
exports.handler = handler;
