import pg from 'pg';
import { CreateDevice } from './application/create-device.use-case.js';
import { DeleteDevice } from './application/delete-device.use-case.js';
import { GetDevice } from './application/get-device.use-case.js';
import { ListDevices } from './application/list-devices.use-case.js';
import { UpdateDevice } from './application/update-device.use-case.js';
import { buildConfig } from './infrastructure/pg-config.js';
import { PgDeviceRepository } from './infrastructure/pg-device-repository.adapter.js';
import { ensureDeviceSchema } from './infrastructure/pg-device.schema.js';
import { createApp } from './interfaces/http/app.js';
import { ensureDatabase } from './infrastructure/pg-device.database.js';

async function main(): Promise<void> {
  const config = buildConfig();
  const pool = new pg.Pool({ connectionString: config.databaseUrl });
  await ensureDatabase(config.databaseUrl);
  await ensureDeviceSchema(pool);

  const deviceRepository = new PgDeviceRepository(pool);

  const app = createApp({
    devices: {
      createDevice: new CreateDevice(deviceRepository),
      getDevice: new GetDevice(deviceRepository),
      listDevices: new ListDevices(deviceRepository),
      updateDevice: new UpdateDevice(deviceRepository),
      deleteDevice: new DeleteDevice(deviceRepository),
    },
  });

  const server = app.listen(config.port, '0.0.0.0', () => {
    console.log(`device-service listening on :${config.port}`);
  });

  const shutdown = (signal: string): void => {
    console.log(`${signal} received, shutting down device-service`);

    server.close(() => {
      void pool.end().then(() => process.exit(0));
    });

    setTimeout(() => process.exit(1), 5000).unref();
  };

  process.on('SIGINT', () => shutdown('SIGINT'));
  process.on('SIGTERM', () => shutdown('SIGTERM'));
}

main().catch((err) => {
  console.error('Failed to start device-service:', err);

  process.exit(1);
});
