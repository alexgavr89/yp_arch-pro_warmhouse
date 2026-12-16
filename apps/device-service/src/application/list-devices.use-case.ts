import type { Device } from '../domain/device.model.js';
import type { DeviceRepository } from '../domain/device-repository.port.js';

export class ListDevices {
  constructor(private readonly deviceRepository: DeviceRepository) {}

  /**
   * Возвращает все устройства.
   */
  async execute(): Promise<Device[]> {
    return this.deviceRepository.list();
  }
}
