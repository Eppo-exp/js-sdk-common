describe('application logger', () => {
  const originalEnv = process.env;

  afterEach(() => {
    process.env = originalEnv;
  });

  function loadLevel(env: { LOG_LEVEL?: string; NODE_ENV?: string }): string {
    process.env = { ...env } as NodeJS.ProcessEnv;
    let level = '';
    jest.isolateModules(() => {
      // eslint-disable-next-line @typescript-eslint/no-require-imports
      level = require('./application-logger').logger.level;
    });
    return level;
  }

  it.each(['trace', 'debug', 'info', 'warn', 'error', 'fatal', 'silent'])(
    'uses LOG_LEVEL=%s',
    (level) => {
      expect(loadLevel({ LOG_LEVEL: level, NODE_ENV: 'production' })).toBe(level);
    },
  );

  it('ignores the case of LOG_LEVEL', () => {
    expect(loadLevel({ LOG_LEVEL: 'DEBUG' })).toBe('debug');
  });

  it.each(['verbose', 'http', '30', 'constructor', ' '])(
    'uses the default level for LOG_LEVEL=%p, which Pino does not have',
    (level) => {
      expect(loadLevel({ LOG_LEVEL: level })).toBe('info');
      expect(loadLevel({ LOG_LEVEL: level, NODE_ENV: 'production' })).toBe('warn');
    },
  );

  it.each([undefined, ''])('uses the default level for LOG_LEVEL=%p', (level) => {
    expect(loadLevel({ LOG_LEVEL: level })).toBe('info');
    expect(loadLevel({ LOG_LEVEL: level, NODE_ENV: 'production' })).toBe('warn');
  });
});
