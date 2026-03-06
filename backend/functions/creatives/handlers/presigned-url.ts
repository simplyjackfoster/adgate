import { APIGatewayProxyEventV2 } from 'aws-lambda';
import { ok, badRequest, serverError } from '../../../lib/response';
import { getDb } from '../../../lib/db';
import type { AuthorizerContext } from '../../../lib/types';
// Normally we would use @aws-sdk/s3-request-presigner here
// import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';
// import { getSignedUrl } from '@aws-sdk/s3-request-presigner';

const db = getDb();

export async function handler(event: APIGatewayProxyEventV2) {
  try {
    const authorizer = (event.requestContext as any).authorizer as AuthorizerContext;
    const auth0Sub = authorizer.jwt.claims.sub;
    if (!auth0Sub) return serverError(new Error('Missing auth sub'));

    const { filename, contentType } = event.queryStringParameters ?? {};
    if (!filename || !contentType) return badRequest('Missing filename or contentType');

    const advRows = await db`SELECT id FROM advertisers WHERE owner_id = ${auth0Sub}` as { id: string }[];
    if (!advRows.length) return badRequest('Advertiser not found');
    const advertiserId = advRows[0].id;

    // Creates the stub creative record first
    const rows = await db`
      INSERT INTO creatives (advertiser_id, campaign_id, type, url, duration_seconds, headline, destination_url)
      VALUES (${advertiserId}, (SELECT id FROM campaigns WHERE advertiser_id = ${advertiserId} LIMIT 1), 'video', '', 10, 'PendingUpload', 'https://example.com')
      RETURNING id
    ` as { id: string }[];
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

    return ok({ url, creativeId });
  } catch (err) {
    return serverError(err);
  }
}
