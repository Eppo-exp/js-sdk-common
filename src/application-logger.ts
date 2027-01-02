import pino from 'pino';

export const loggerPrefix = '[Eppo SDK]';

const PINO_LEVELS = ['trace', 'debug', 'info', 'warn', 'error', 'fatal', 'silent'];

// LOG_LEVEL belongs to the whole application, so it can hold a level that Pino does not have, such
// as "verbose". Pino throws on those, and the SDK must not stop the application from starting.
function getLogLevel(): string {
  /* eslint-disable no-restricted-globals */
  const requestedLevel =
    typeof process !== 'undefined' ? process.env.LOG_LEVEL?.toLowerCase() : undefined;
  if (requestedLevel && PINO_LEVELS.includes(requestedLevel)) {
    return requestedLevel;
  }
  return typeof process === 'undefined' || process.env.NODE_ENV === 'production' ? 'warn' : 'info';
  /* eslint-enable no-restricted-globals */
}

// Create a Pino logger instance
export const logger = pino({
  // Use any valid specified log level, or warn in production/browser, info otherwise
  level: getLogLevel(),

  browser: { disabled: true }, // See https://getpino.io/#/docs/browser
});
