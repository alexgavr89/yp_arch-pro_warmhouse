import { Router } from 'express';

import {
  createDeviceBody,
  parseBody,
  parseId,
  updateDeviceBody,
} from './device.dto.js';
import type { DeviceUseCases } from './types.js';
import { toDeviceDto } from './device.mapper.js';

export function deviceRouter(useCases: DeviceUseCases): Router {
  const router = Router();

  router.get('/', async (_req, res) => {
    const devices = await useCases.listDevices.execute();
    res.json(devices.map(toDeviceDto));
  });

  router.get('/:id', async (req, res) => {
    const device = await useCases.getDevice.execute(
      parseId(String(req.params.id)),
    );
    res.json(toDeviceDto(device));
  });

  router.post('/', async (req, res) => {
    const input = parseBody(createDeviceBody, req.body);
    const device = await useCases.createDevice.execute(input);
    res.status(201).json(toDeviceDto(device));
  });

  router.put('/:id', async (req, res) => {
    const patch = parseBody(updateDeviceBody, req.body);
    const device = await useCases.updateDevice.execute(
      parseId(String(req.params.id)),
      patch,
    );
    res.json(toDeviceDto(device));
  });

  router.delete('/:id', async (req, res) => {
    await useCases.deleteDevice.execute(parseId(String(req.params.id)));
    res.json({ message: 'Device deleted successfully' });
  });

  return router;
}
