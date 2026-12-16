import { ValidationError } from './errors.js';

const MAX_LENGTH = 20;

export class Unit {
  private constructor(readonly value: string) {}

  /**
   * Создаёт тип значени датчика.
   */
  static from(value: string): Unit {
    if (value.length > MAX_LENGTH) {
      throw new ValidationError(
        `unit must be at most ${MAX_LENGTH} characters`,
      );
    }

    return new Unit(value);
  }

  /**
   * Создаёт Unit из сохранённой строки без проверки.
   */
  static fromDatabase(value: string): Unit {
    return new Unit(value);
  }
}
