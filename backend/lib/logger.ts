type LogLevel = 'info' | 'warn' | 'error' | 'debug';

interface LogEntry {
    level: LogLevel;
    message: string;
    timestamp: string;
    [key: string]: unknown;
}

function log(level: LogLevel, message: string, context?: Record<string, unknown>): void {
    const entry: LogEntry = {
        level,
        message,
        timestamp: new Date().toISOString(),
        ...context,
    };
    // Lambda captures stdout as structured JSON in CloudWatch
    console[level === 'debug' ? 'log' : level](JSON.stringify(entry));
}

export const logger = {
    info: (message: string, context?: Record<string, unknown>) => log('info', message, context),
    warn: (message: string, context?: Record<string, unknown>) => log('warn', message, context),
    error: (message: string, context?: Record<string, unknown>) => log('error', message, context),
    debug: (message: string, context?: Record<string, unknown>) => log('debug', message, context),
};
