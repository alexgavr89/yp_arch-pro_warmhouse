import express from 'express';
import type { Request, Response } from 'express';
import {
  findRoomById,
  findRoomByName,
  randomTemperature,
} from './services/room';
import type { TemperaturePayload } from './temperature.interface.js';
import { Room } from './services/room.interface.js';

function buildPayload(room: Room): TemperaturePayload {
  return {
    value: randomTemperature(room),
    unit: '°C',
    timestamp: new Date().toISOString(),
    location: room.name,
    status: 'active',
    sensor_id: room.id,
    sensor_type: 'temperature',
    description: `Temperature sensor in ${room.name}`,
  };
}

const app = express();

app.get('/health', (_req: Request, res: Response) => {
  res.json({ status: 'ok' });
});

app.get('/temperature', (req: Request, res: Response) => {
  const room = findRoomByName(String(req.query.location ?? ''));

  if (!room) {
    res.status(404).json({ error: 'Unknown location' });

    return;
  }

  const payload = buildPayload(room);

  res.json(payload);
});

app.get('/temperature/:sensorId', (req: Request, res: Response) => {
  const room = findRoomById(String(req.params.sensorId ?? ''));

  if (!room) {
    res.status(404).json({ error: 'Unknown sensor id' });

    return;
  }

  const payload = buildPayload(room);

  res.json(payload);
});

app.use((_req: Request, res: Response) => {
  res.status(404).json({ error: 'Not found' });
});

const port = Number(process.env.PORT ?? 8081);

app.listen(port, '0.0.0.0', () => {
  console.log(`temperature-api listening on :${port}`);
});
