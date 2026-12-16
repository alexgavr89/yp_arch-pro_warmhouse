import { Device } from '../domain/device.model.js';
import type { DeviceRepository } from '../domain/device-repository.port.js';
import type { NewDeviceInput } from '../domain/device.types.js';

export class CreateDevice {
  constructor(private readonly deviceRepository: DeviceRepository) {}

  /**
   * Создает устройство.
   */
  async execute(input: NewDeviceInput): Promise<Device> {
    const device = Device.create(input);

    return this.deviceRepository.insert(device);
  }
}
