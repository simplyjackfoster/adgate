"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handleError = exports.HttpError = void 0;
const logger_1 = require("../lib/logger");
class HttpError extends Error {
    constructor(statusCode, message) {
        super(message);
        this.statusCode = statusCode;
        this.name = 'HttpError';
    }
}
exports.HttpError = HttpError;
function handleError(error) {
    if (error instanceof HttpError) {
        logger_1.logger.warn('HTTP error', { statusCode: error.statusCode, message: error.message });
        return {
            statusCode: error.statusCode,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ error: error.message }),
        };
    }
    logger_1.logger.error('Unhandled error', {
        error: error instanceof Error ? error.message : String(error),
        stack: error instanceof Error ? error.stack : undefined,
    });
    return {
        statusCode: 500,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ error: 'Internal server error' }),
    };
}
exports.handleError = handleError;
