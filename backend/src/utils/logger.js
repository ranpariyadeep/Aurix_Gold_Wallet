import env from '../config/env.js';

const LOG_LEVELS = {
  ERROR: 'ERROR',
  WARN: 'WARN',
  INFO: 'INFO',
  DEBUG: 'DEBUG',
};

export const logger = {
  // Get current timestamp
  getTimestamp: () => {
    return new Date().toISOString();
  },

  // Format log message
  formatMessage: (level, message, data = null) => {
    const timestamp = logger.getTimestamp();
    const prefix = `[${timestamp}] [${level}]`;
    const msg = data ? `${message} ${JSON.stringify(data)}` : message;
    return `${prefix} ${msg}`;
  },

  // Error log
  error: (message, error = null) => {
    const formatted = logger.formatMessage(LOG_LEVELS.ERROR, message, error);
    console.error(formatted);
  },

  // Warning log
  warn: (message, data = null) => {
    const formatted = logger.formatMessage(LOG_LEVELS.WARN, message, data);
    console.warn(formatted);
  },

  // Info log
  info: (message, data = null) => {
    const formatted = logger.formatMessage(LOG_LEVELS.INFO, message, data);
    console.log(formatted);
  },

  // Debug log
  debug: (message, data = null) => {
    if (env.LOG_LEVEL === 'debug') {
      const formatted = logger.formatMessage(LOG_LEVELS.DEBUG, message, data);
      console.log(formatted);
    }
  },

  // HTTP request logger
  httpRequest: (method, path, statusCode, duration) => {
    const status = statusCode >= 400 ? 'ERROR' : 'INFO';
    logger[status.toLowerCase()](`${method} ${path} - ${statusCode} (${duration}ms)`);
  },

  // Database logger
  database: (operation, collection, duration) => {
    logger.debug(`DB: ${operation} on ${collection} (${duration}ms)`);
  },
};

export default logger;
