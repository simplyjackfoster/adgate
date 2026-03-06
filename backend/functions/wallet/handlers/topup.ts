import { APIGatewayProxyEventV2 } from 'aws-lambda';
import { getDb } from '../../../lib/db';
import { getConfig } from '../../../lib/ssm';
import { ok, badRequest, serverError } from '../../../lib/response';
import Stripe from 'stripe';
import type { AuthorizerContext } from '../../../lib/types';

const db = getDb();

export async function handler(event: APIGatewayProxyEventV2) {
    try {
        const authorizer = (event.requestContext as any).authorizer as AuthorizerContext;
        const auth0Sub = authorizer.jwt.claims.sub;
        if (!auth0Sub) return serverError(new Error('Missing auth sub'));

        const body = JSON.parse(event.body ?? '{}');
        const { amountCents } = body;
        if (!amountCents || amountCents < 5000) return badRequest('Minimum topup is $50.00');

        const advertiserRows = await db`SELECT id FROM advertisers WHERE auth0_user_id = ${auth0Sub}` as { id: string }[];
        if (!advertiserRows.length) {
            return badRequest('Advertiser not found');
        }
        const advertiserId = advertiserRows[0].id;

        const config = await getConfig();
        const stripe = new Stripe(config.STRIPE_SECRET_KEY, { apiVersion: '2023-10-16' });

        const paymentIntent = await stripe.paymentIntents.create({
            amount: amountCents,
            currency: 'usd',
            metadata: { advertiserId },
        });

        return ok({ clientSecret: paymentIntent.client_secret });
    } catch (err) {
        return serverError(err);
    }
}
