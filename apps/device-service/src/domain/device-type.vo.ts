import { ValidationError } from './errors.js';

/**
 * Допустимые типы устройств.
 */
export const DEVICE_TYPES = ['temperature'] as const;

export class DeviceType {
  private constructor(readonly value: string) {}

  /**
   * Создаёт тип утройства.
   */
  static from(value: string): DeviceType {
    if (!(DEVICE_TYPES as readonly string[]).includes(value)) {
      throw new ValidationError(
        `type must be one of: ${DEVICE_TYPES.join(', ')}`,
      );
    }

    return new DeviceType(value);
  }

  /**
   * Создаёт тип утройства из сохранённой строки.
   */
  static fromDatabase(value: string): DeviceType {
    return new DeviceType(value);
  }
}
