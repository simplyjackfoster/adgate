import { APIGatewayProxyResultV2 } from 'aws-lambda';
export declare function ok(body: unknown): APIGatewayProxyResultV2;
export declare function created(body: unknown): APIGatewayProxyResultV2;
export declare function notFound(message?: string): APIGatewayProxyResultV2;
export declare function badRequest(message: string): APIGatewayProxyResultV2;
export declare function serverError(err: unknown): APIGatewayProxyResultV2;
