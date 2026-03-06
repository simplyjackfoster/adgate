import { APIGatewayProxyResultV2 } from 'aws-lambda';
export declare class HttpError extends Error {
    readonly statusCode: number;
    constructor(statusCode: number, message: string);
}
export declare function handleError(error: unknown): APIGatewayProxyResultV2;
