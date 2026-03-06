import { APIGatewayProxyResultV2 } from 'aws-lambda';
import { logger } from '../lib/logger';

export class HttpError extends Error {
    constructor(
        public readonly statusCode: number,
        message: string
    ) {
        super(message);
        this.name = 'HttpError';
    }
}

export function handleError(error: unknown): APIGatewayProxyResultV2 {
    if (error instanceof HttpError) {
        logger.warn('HTTP error', { statusCode: error.statusCode, message: error.message });
        return {
            statusCode: error.statusCode,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ error: error.message }),
        };
    }

    logger.error('Unhandled error', {
        error: error instanceof Error ? error.message : String(error),
        stack: error instanceof Error ? error.stack : undefined,
    });

    return {
        statusCode: 500,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ error: 'Internal server error' }),
    };
}
