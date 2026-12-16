import type { CreateDevice } from '../../application/create-device.use-case.js';
import type { DeleteDevice } from '../../application/delete-device.use-case.js';
import type { GetDevice } from '../../application/get-device.use-case.js';
import type { ListDevices } from '../../application/list-devices.use-case.js';
import type { UpdateDevice } from '../../application/update-device.use-case.js';

export interface DeviceUseCases {
  createDevice: CreateDevice;
  getDevice: GetDevice;
  listDevices: ListDevices;
  updateDevice: UpdateDevice;
  deleteDevice: DeleteDevice;
}

export interface AppDependencies {
  devices: DeviceUseCases;
}
