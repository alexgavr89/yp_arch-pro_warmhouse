import type { Device } from '../domain/device.model.js';
import type { DeviceRepository } from '../domain/device-repository.port.js';
import { NotFoundError } from '../domain/errors.js';

export class GetDevice {
  constructor(private readonly deviceRepository: DeviceRepository) {}

  /**
   * Возвращает устройство по id.
   */
  async execute(id: number): Promise<Device> {
    const device = await this.deviceRepository.findById(id);

    if (!device) {
      throw new NotFoundError(`Device ${id} not found`);
    }

    return device;
  }
}
