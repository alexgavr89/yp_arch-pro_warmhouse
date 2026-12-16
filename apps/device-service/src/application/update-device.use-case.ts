import type { Device } from '../domain/device.model.js';
import type { DeviceRepository } from '../domain/device-repository.port.js';
import type { DevicePatch } from '../domain/device.types.js';
import { NotFoundError } from '../domain/errors.js';

export class UpdateDevice {
  constructor(private readonly deviceRepository: DeviceRepository) {}

  /**
   * Обновляет устройство.
   */
  async execute(id: number, patch: DevicePatch): Promise<Device> {
    const device = await this.deviceRepository.findById(id);

    if (!device) {
      throw new NotFoundError(`Device ${id} not found`);
    }

    return this.deviceRepository.save(device.applyPatch(patch));
  }
}
