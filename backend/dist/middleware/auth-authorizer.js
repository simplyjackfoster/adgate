"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.handler = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const jwks_rsa_1 = __importDefault(require("jwks-rsa"));
const ssm_1 = require("../lib/ssm");
const handler = async (event) => {
    try {
        const config = await (0, ssm_1.getConfig)();
        const token = event.headers?.authorization?.replace('Bearer ', '');
        if (!token)
            return { isAuthorized: false };
        const client = (0, jwks_rsa_1.default)({
            jwksUri: `https://${config.AUTH0_DOMAIN}/.well-known/jwks.json`,
            cache: true,
            rateLimit: true,
        });
        await new Promise((resolve, reject) => {
            jsonwebtoken_1.default.verify(token, (header, cb) => {
                client.getSigningKey(header.kid, (err, key) => {
                    cb(err, key?.getPublicKey());
                });
            }, { audience: 'https://api.adgate.io', issuer: `https://${config.AUTH0_DOMAIN}/` }, (err) => err ? reject(err) : resolve());
        });
        return { isAuthorized: true };
    }
    catch {
        return { isAuthorized: false };
    }
};
exports.handler = handler;
