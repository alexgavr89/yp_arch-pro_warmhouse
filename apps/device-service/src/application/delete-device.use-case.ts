import type { DeviceRepository } from '../domain/device-repository.port.js';
import { NotFoundError } from '../domain/errors.js';

export class DeleteDevice {
  constructor(private readonly deviceRepository: DeviceRepository) {}

  /**
   * Удаляет устройство по id.
   */
  async execute(id: number): Promise<void> {
    const deleted = await this.deviceRepository.delete(id);

    if (!deleted) {
      throw new NotFoundError(`Device ${id} not found`);
    }
  }
}
