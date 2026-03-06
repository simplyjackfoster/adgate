"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.logger = void 0;
function log(level, message, context) {
    const entry = {
        level,
        message,
        timestamp: new Date().toISOString(),
        ...context,
    };
    // Lambda captures stdout as structured JSON in CloudWatch
    console[level === 'debug' ? 'log' : level](JSON.stringify(entry));
}
exports.logger = {
    info: (message, context) => log('info', message, context),
    warn: (message, context) => log('warn', message, context),
    error: (message, context) => log('error', message, context),
    debug: (message, context) => log('debug', message, context),
};
