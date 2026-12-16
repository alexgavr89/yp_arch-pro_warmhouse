// Domain type declarations for the Device Management context: entity props,
// the input shape for creating a device and the update patch. Behaviour lives
// in Device.

import type { DeviceStatus } from "./device-status.vo.js";
import type { DeviceType } from "./device-type.vo.js";
import type { Unit } from "./unit.vo.js";

export interface DeviceProps {
  id: number;
  name: string;
  type: DeviceType;
  location: string;
  unit: Unit;
  status: DeviceStatus;
  createdAt: Date;
  updatedAt: Date;
}

export interface NewDeviceInput {
  name: string;
  type: string;
  location: string;
  unit?: string;
}

// Mirrors smart_home PUT semantics: an empty string means "leave unchanged".
export interface DevicePatch {
  name?: string;
  type?: string;
  location?: string;
  unit?: string;
  status?: string;
}
