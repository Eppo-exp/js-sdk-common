import pino from 'pino';

export const loggerPrefix = '[Eppo SDK]';

const PINO_LEVELS = ['trace', 'debug', 'info', 'warn', 'error', 'fatal', 'silent'];

// LOG_LEVEL belongs to the whole application, so it can hold a level that Pino does not have, such
// as "verbose". Pino throws on those, and the SDK must not stop the application from starting.
// Outside Node.js, process can have no env, and a bundler can replace LOG_LEVEL with a non-string.
function getLogLevel(): string {
  /* eslint-disable no-restricted-globals */
  const hasEnv = typeof process !== 'undefined' && !!process?.env;
  const requestedLevel: unknown = hasEnv ? process.env.LOG_LEVEL : undefined;
  if (typeof requestedLevel === 'string' && PINO_LEVELS.includes(requestedLevel.toLowerCase())) {
    return requestedLevel.toLowerCase();
  }
  return !hasEnv || process.env.NODE_ENV === 'production' ? 'warn' : 'info';
  /* eslint-enable no-restricted-globals */
}

// Create a Pino logger instance
export const logger = pino({
  // Use any valid specified log level, or warn in production/browser, info otherwise
  level: getLogLevel(),

  browser: { disabled: true }, // See https://getpino.io/#/docs/browser
});
