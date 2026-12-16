import { ValidationError } from './errors.js';

/**
 * Допустимые статусы устройства.
 */
export const DEVICE_STATUSES = ['active', 'inactive'] as const;

export class DeviceStatus {
  private constructor(readonly value: string) {}

  /**
   * Создаёт статус устройства.
   */
  static from(value: string): DeviceStatus {
    if (!(DEVICE_STATUSES as readonly string[]).includes(value)) {
      throw new ValidationError(
        `status must be one of: ${DEVICE_STATUSES.join(', ')}`,
      );
    }

    return new DeviceStatus(value);
  }

  /**
   * Создаёт статус устройства из сохранённой строки.
   */
  static fromDatabase(value: string): DeviceStatus {
    return new DeviceStatus(value);
  }
}
