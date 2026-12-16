import { Device } from '../domain/device.model.js';
import { DeviceStatus } from '../domain/device-status.vo.js';
import { DeviceType } from '../domain/device-type.vo.js';
import { Unit } from '../domain/unit.vo.js';
import { DeviceRow } from './pg-device.types.js';

export const COLUMNS =
  'id, name, type, location, unit, status, created_at, updated_at';

/**
 * Мапер.
 */
export function toDevice(row: DeviceRow): Device {
  return Device.restore({
    id: row.id,
    name: row.name,
    type: DeviceType.fromDatabase(row.type),
    location: row.location,
    unit: Unit.fromDatabase(row.unit ?? ''),
    status: DeviceStatus.fromDatabase(row.status),
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  });
}
