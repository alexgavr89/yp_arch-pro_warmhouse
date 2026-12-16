import { z } from 'zod';
import type { Device } from '../../domain/device.model.js';
import { ValidationError } from '../../domain/errors.js';

export const createDeviceBody = z.object({
  name: z.string().min(1),
  type: z.string().min(1),
  location: z.string().min(1),
  unit: z.string().optional(),
});

export const updateDeviceBody = z.object({
  name: z.string().optional(),
  type: z.string().optional(),
  location: z.string().optional(),
  unit: z.string().optional(),
  status: z.string().optional(),
});

/**
 * Получает body.
 */
export function parseBody<T>(schema: z.ZodType<T>, body: unknown): T {
  const result = schema.safeParse(body);

  if (!result.success) {
    const details = result.error.issues
      .map((issue) => `${issue.path.join('.') || 'body'}: ${issue.message}`)
      .join('; ');

    throw new ValidationError(details);
  }

  return result.data;
}

/**
 * Получает id устройства.
 */
export function parseId(raw: string): number {
  if (!/^\d+$/.test(raw)) {
    throw new ValidationError('Invalid device ID');
  }

  return Number(raw);
}
