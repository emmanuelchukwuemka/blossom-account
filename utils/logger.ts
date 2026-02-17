/**
 * Global Logger Utility for Bloomzon App
 * Provides structured logging with timestamps and categories
 */

export enum LogLevel {
  DEBUG = 'DEBUG',
  INFO = 'INFO',
  WARN = 'WARN',
  ERROR = 'ERROR',
}

interface LogEntry {
  timestamp: string;
  level: LogLevel;
  category: string;
  message: string;
  data?: any;
}

// Color codes for console styling (works in Expo Dev Tools)
const colors = {
  DEBUG: '#6C757D',    // Gray
  INFO: '#0DCAF0',    // Cyan
  WARN: '#FFC107',    // Yellow
  ERROR: '#DC3545',   // Red
};

// Format timestamp
const formatTimestamp = (): string => {
  return new Date().toISOString();
};

// Main logging function
const log = (
  level: LogLevel,
  category: string,
  message: string,
  data?: any
): void => {
  const entry: LogEntry = {
    timestamp: formatTimestamp(),
    level,
    category,
    message,
    data,
  };

  // Console output with styling
  const style = `color: ${colors[level]}; font-weight: bold;`;
  const prefix = `[${entry.timestamp}] [${level}] [${category}]`;
  
  switch (level) {
    case LogLevel.DEBUG:
      console.debug(`%c${prefix}`, style, message, data || '');
      break;
    case LogLevel.INFO:
      console.info(`%c${prefix}`, style, message, data || '');
      break;
    case LogLevel.WARN:
      console.warn(`%c${prefix}`, style, message, data || '');
      break;
    case LogLevel.ERROR:
      console.error(`%c${prefix}`, style, message, data || '');
      if (data instanceof Error) {
        console.error('Stack trace:', data.stack);
      }
      break;
  }
};

// Convenience methods
export const logger = {
  debug: (category: string, message: string, data?: any) => 
    log(LogLevel.DEBUG, category, message, data),
  
  info: (category: string, message: string, data?: any) => 
    log(LogLevel.INFO, category, message, data),
  
  warn: (category: string, message: string, data?: any) => 
    log(LogLevel.WARN, category, message, data),
  
  error: (category: string, message: string, data?: any) => 
    log(LogLevel.ERROR, category, message, data),
};

// Category constants for consistent logging
export const LogCategories = {
  APP: 'APP',
  NAVIGATION: 'NAVIGATION',
  REDUX: 'REDUX',
  API: 'API',
  AUTH: 'AUTH',
  CART: 'CART',
  PRODUCT: 'PRODUCT',
  UI: 'UI',
  DEVICE: 'DEVICE',
  PERFORMANCE: 'PERFORMANCE',
} as const;

// Global Error Handler Setup
export const setupGlobalErrorHandlers = (): void => {
  logger.info(LogCategories.APP, 'Setting up global error handlers');

  // Handle uncaught errors
  if (typeof window !== 'undefined') {
    window.onerror = (message, source, lineno, colno, error) => {
      logger.error(LogCategories.APP, 'Uncaught error', {
        message,
        source,
        lineno,
        colno,
        error: error?.message,
        stack: error?.stack,
      });
      return false;
    };

    window.onunhandledrejection = (event) => {
      logger.error(LogCategories.APP, 'Unhandled promise rejection', {
        reason: event.reason,
        stack: event.reason?.stack,
      });
    };
  }

  // React Native specific error handling
  logger.info(LogCategories.APP, 'Global error handlers initialized');
};

export default logger;
