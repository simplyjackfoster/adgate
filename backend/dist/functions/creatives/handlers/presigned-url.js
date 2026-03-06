"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handler = void 0;
const response_1 = require("../../../lib/response");
const db_1 = require("../../../lib/db");
// Normally we would use @aws-sdk/s3-request-presigner here
// import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';
// import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
const db = (0, db_1.getDb)();
async function handler(event) {
    try {
        const authorizer = event.requestContext.authorizer;
        const auth0Sub = authorizer.jwt.claims.sub;
        if (!auth0Sub)
            return (0, response_1.serverError)(new Error('Missing auth sub'));
        const { filename, contentType } = event.queryStringParameters ?? {};
        if (!filename || !contentType)
            return (0, response_1.badRequest)('Missing filename or contentType');
        const advRows = await db `SELECT id FROM advertisers WHERE owner_id = ${auth0Sub}`;
        if (!advRows.length)
            return (0, response_1.badRequest)('Advertiser not found');
        const advertiserId = advRows[0].id;
        // Creates the stub creative record first
        const rows = await db `
      INSERT INTO creatives (advertiser_id, campaign_id, type, url, duration_seconds, headline, destination_url)
      VALUES (${advertiserId}, (SELECT id FROM campaigns WHERE advertiser_id = ${advertiserId} LIMIT 1), 'video', '', 10, 'PendingUpload', 'https://example.com')
      RETURNING id
    `;
        const creativeId = rows[0].id;
        /*
        const s3 = new S3Client({ region: process.env.AWS_REGION });
        const command = new PutObjectCommand({
          Bucket: process.env.CREATIVES_BUCKET,
          Key: `${advertiserId}/${creativeId}/${filename}`,
          ContentType: contentType,
        });
        const url = await getSignedUrl(s3, command, { expiresIn: 900 });
        */
        const url = "https://mock-presigned-s3-url.com/upload"; // Mock for scaffold
        return (0, response_1.ok)({ url, creativeId });
    }
    catch (err) {
        return (0, response_1.serverError)(err);
    }
}
exports.handler = handler;
