import type { Device } from './device.model.js';

export interface DeviceRepository {
  /**
   * Возвращает все устройства.
   */
  list(): Promise<Device[]>;

  /**
   * Возвращает устройство по id.
   */
  findById(id: number): Promise<Device | null>;

  /**
   * Сохраняет новое устройство.
   */
  insert(device: Device): Promise<Device>;

  /**
   * Перезаписывает устройство.
   */
  save(device: Device): Promise<Device>;

  /**
   * Удаляет устройство.
   */
  delete(id: number): Promise<boolean>;
}
