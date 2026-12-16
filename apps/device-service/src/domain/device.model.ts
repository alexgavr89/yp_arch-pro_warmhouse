import { ValidationError } from './errors.js';
import { DeviceStatus } from './device-status.vo.js';
import { DeviceType } from './device-type.vo.js';
import { Unit } from './unit.vo.js';
import type {
  DevicePatch,
  DeviceProps,
  NewDeviceInput,
} from './device.types.js';

export class Device {
  private constructor(private readonly props: DeviceProps) {}

  /**
   * Создает новое устройство.
   */
  static create(input: NewDeviceInput, now: Date = new Date()): Device {
    if (!input.name) {
      throw new ValidationError('name is required');
    }

    if (!input.location) {
      throw new ValidationError('location is required');
    }

    return new Device({
      id: 0,
      name: input.name,
      type: DeviceType.from(input.type),
      location: input.location,
      unit: Unit.from(input.unit ?? ''),
      status: DeviceStatus.from('inactive'),
      createdAt: now,
      updatedAt: now,
    });
  }

  /**
   * Восстанавливает устройство из сохраненных свойств (гидратация строки из БД).
   */
  static restore(props: DeviceProps): Device {
    return new Device(props);
  }

  /**
   * Возвращает устройство с после обновления.
   */
  applyPatch(patch: DevicePatch, now: Date = new Date()): Device {
    const next: DeviceProps = { ...this.props, updatedAt: now };

    if (patch.name !== undefined && patch.name !== '') {
      next.name = patch.name;
    }

    if (patch.type !== undefined && patch.type !== '') {
      next.type = DeviceType.from(patch.type);
    }

    if (patch.location !== undefined && patch.location !== '') {
      next.location = patch.location;
    }

    if (patch.unit !== undefined && patch.unit !== '') {
      next.unit = Unit.from(patch.unit);
    }

    if (patch.status !== undefined && patch.status !== '') {
      next.status = DeviceStatus.from(patch.status);
    }

    if (!next.name) {
      throw new ValidationError('name must not be empty');
    }

    if (!next.location) {
      throw new ValidationError('location must not be empty');
    }

    return new Device(next);
  }

  /**
   * Возвращает id устройства.
   */
  get id(): number {
    return this.props.id;
  }

  /**
   * Возвращает название устройства.
   */
  get name(): string {
    return this.props.name;
  }

  /**
   * Возвращает тип устройства.
   */
  get type(): string {
    return this.props.type.value;
  }

  /**
   * Возвращает расположение устройства.
   */
  get location(): string {
    return this.props.location;
  }

  /**
   * Возвращает единицу измерения устройства.
   */
  get unit(): string {
    return this.props.unit.value;
  }

  /**
   * Возвращает статус устройства.
   */
  get status(): string {
    return this.props.status.value;
  }

  /**
   * Возвращает дату создания устройства.
   */
  get createdAt(): Date {
    return this.props.createdAt;
  }

  /**
   * Возвращает дату последнего изменения устройства.
   */
  get updatedAt(): Date {
    return this.props.updatedAt;
  }
}
