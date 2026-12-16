import type { Pool } from 'pg';
import { Device } from '../domain/device.model.js';
import type { DeviceRepository } from '../domain/device-repository.port.js';
import { NotFoundError } from '../domain/errors.js';
import type { DeviceRow } from './pg-device.types.js';
import { toDevice } from './pg-device.mapper.js';

const COLUMNS =
  'id, name, type, location, unit, status, created_at, updated_at';

export class PgDeviceRepository implements DeviceRepository {
  constructor(private readonly pool: Pool) {}

  /**
   * Возвращает все устройства.
   */
  async list(): Promise<Device[]> {
    const { rows } = await this.pool.query<DeviceRow>(
      `SELECT ${COLUMNS} FROM devices ORDER BY id`,
    );

    return rows.map(toDevice);
  }

  /**
   * Возвращает устройство по id.
   */
  async findById(id: number): Promise<Device | null> {
    const { rows } = await this.pool.query<DeviceRow>(
      `SELECT ${COLUMNS} FROM devices WHERE id = $1`,
      [id],
    );

    return rows[0] ? toDevice(rows[0]) : null;
  }

  /**
   * Сохраняет устройство.
   */
  async insert(device: Device): Promise<Device> {
    const { rows } = await this.pool.query<DeviceRow>(
      `INSERT INTO devices (name, type, location, unit, status, created_at, updated_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING ${COLUMNS}`,
      [
        device.name,
        device.type,
        device.location,
        device.unit,
        device.status,
        device.createdAt,
        device.updatedAt,
      ],
    );

    return toDevice(rows[0]);
  }

  /**
   * Обновляет устройство.
   */
  async save(device: Device): Promise<Device> {
    const { rows } = await this.pool.query<DeviceRow>(
      `UPDATE devices
       SET name = $1, type = $2, location = $3, unit = $4, status = $5, updated_at = $6
       WHERE id = $7
       RETURNING ${COLUMNS}`,
      [
        device.name,
        device.type,
        device.location,
        device.unit,
        device.status,
        device.updatedAt,
        device.id,
      ],
    );

    if (!rows[0]) {
      throw new NotFoundError(`Device ${device.id} not found`);
    }

    return toDevice(rows[0]);
  }

  /**
   * Удаляет устройство по id.
   */
  async delete(id: number): Promise<boolean> {
    const result = await this.pool.query('DELETE FROM devices WHERE id = $1', [
      id,
    ]);

    return (result.rowCount ?? 0) > 0;
  }
}
