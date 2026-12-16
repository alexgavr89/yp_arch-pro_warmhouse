import type { Config } from './pg-device.types.js';

/**
 * Создает конфиг.
 */
export function buildConfig(env: NodeJS.ProcessEnv = process.env): Config {
  return {
    databaseUrl:
      env.DATABASE_URL ??
      'postgres://postgres:postgres@localhost:5432/devices_db',
    port: Number(env.PORT ?? 8082),
  };
}
