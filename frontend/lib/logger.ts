export type LogLevel = 'info' | 'warn' | 'error' | 'debug';

export interface LogData {
    level: LogLevel;
    event: string;
    timestamp: string;
    reqId?: string;
    [key: string]: any;
}

class Logger {
    private isDevelopment = process.env.NODE_ENV === 'development';
    log(level: LogLevel, event: string, data: Record<string, any> = {}) {
        const logEntry: LogData = {
            level,
            event,
            timestamp: new Date().toISOString(),
            ...data,
        };
        const logString = JSON.stringify(logEntry);
        if (this.isDevelopment) {
            console.log(`[${logEntry.level.toUpperCase()}] ${logEntry.event}`, data);
        } else {
            console.log(logString);
        }
    }

    info(event: string, data?: Record<string, any>) {
        this.log('info', event, data);
    }

    warn(event: string, data?: Record<string, any>) {
        this.log('warn', event, data);
    }

    error(event: string, data?: Record<string, any>) {
        this.log('error', event, data);
    }

    debug(event: string, data?: Record<string, any>) {
        this.log('debug', event, data);
    }
}

export const logger = new Logger();

export const generateRequestId = (): string => {
    return `req_${Date.now()}_${Math.random().toString(36).slice(2, 11)}`;
};