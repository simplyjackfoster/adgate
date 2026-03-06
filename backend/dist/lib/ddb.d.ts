import { DynamoDBDocumentClient } from '@aws-sdk/lib-dynamodb';
export declare const ddb: DynamoDBDocumentClient;
export declare const TABLES: {
    readonly QR_CACHE: "adgate-qr-cache";
    readonly FREQ_CAPS: "adgate-freq-caps";
};
