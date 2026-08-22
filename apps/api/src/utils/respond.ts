import type { Response } from "express";
import type { ApiErrorCode } from "@campusos/shared-types";

export function ok<T>(res: Response, data: T, status = 200) {
  return res.status(status).json({ success: true, data, error: null });
}

export function fail(
  res: Response,
  status: number,
  code: ApiErrorCode,
  message: string,
  details?: Record<string, string[]>
) {
  return res.status(status).json({
    success: false,
    data: null,
    error: { code, message, ...(details ? { details } : {}) },
  });
}