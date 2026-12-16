import type { NextFunction, Request, Response } from 'express';
import {
  NotFoundError,
  UpstreamError,
  ValidationError,
} from '../../domain/errors.js';

/**
 * Переводит ошибки домена в HTTP-коды: ValidationError - 400, NotFoundError - 404, UpstreamError - 502, другие - 500.
 */
export function errorMiddleware(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void {
  if (err instanceof ValidationError) {
    res.status(400).json({ error: err.message });
    return;
  }

  if (err instanceof NotFoundError) {
    res.status(404).json({ error: err.message });
    return;
  }

  if (err instanceof UpstreamError) {
    res.status(502).json({ error: err.message });
    return;
  }

  console.error('Unhandled error:', err);

  res.status(500).json({ error: 'Internal server error' });
}

/**
 * Отвечает 404 на несуществующие маршруты.
 */
export function routeNotFound(_req: Request, res: Response): void {
  res.status(404).json({ error: 'Not found' });
}
