import type { Device } from '../../domain/device.model.js';

/**
 * Маппер в DTO ответа.
 */
export function toDeviceDto(device: Device) {
  return {
    id: device.id,
    name: device.name,
    type: device.type,
    location: device.location,
    unit: device.unit,
    status: device.status,
    created_at: device.createdAt.toISOString(),
    updated_at: device.updatedAt.toISOString(),
  };
}
