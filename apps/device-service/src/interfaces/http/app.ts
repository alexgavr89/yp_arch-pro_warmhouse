import express from 'express';
import type { Express } from 'express';

import { deviceRouter } from './device.router.js';
import { errorMiddleware, routeNotFound } from './error.middleware.js';
import type { AppDependencies } from './types.js';

export function createApp(deps: AppDependencies): Express {
  const app = express();

  app.use(express.json());

  app.get('/health', (_req, res) => {
    res.json({ status: 'ok' });
  });

  app.use('/api/v1/devices', deviceRouter(deps.devices));

  app.use(routeNotFound);
  app.use(errorMiddleware);

  return app;
}
