import { APIGatewayRequestSimpleAuthorizerHandlerV2 } from 'aws-lambda';
import jwt, { JwtHeader, SigningKeyCallback } from 'jsonwebtoken';
import jwksClient from 'jwks-rsa';
import { getConfig } from '../lib/ssm';

export const handler: APIGatewayRequestSimpleAuthorizerHandlerV2 = async (event) => {
    try {
        const config = await getConfig();
        const token = event.headers?.authorization?.replace('Bearer ', '');
        if (!token) return { isAuthorized: false };

        const client = jwksClient({
            jwksUri: `https://${config.AUTH0_DOMAIN}/.well-known/jwks.json`,
            cache: true,
            rateLimit: true,
        });

        await new Promise<void>((resolve, reject) => {
            jwt.verify(token, (header: JwtHeader, cb: SigningKeyCallback) => {
                client.getSigningKey(header.kid, (err, key) => {
                    cb(err, key?.getPublicKey());
                });
            }, { audience: 'https://api.adgate.io', issuer: `https://${config.AUTH0_DOMAIN}/` },
                (err) => err ? reject(err) : resolve());
        });

        return { isAuthorized: true };
    } catch {
        return { isAuthorized: false };
    }
};
