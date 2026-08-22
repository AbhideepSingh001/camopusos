/**
 * CampusOS API — Response Envelope
 * ---------------------------------
 * EVERY endpoint in this API — across every module (auth, admissions,
 * academics, faculty, alumni, placements) — returns this exact shape.
 * There is no endpoint that returns a bare object or a bare array.
 *
 * Usage for consumers:
 *   - Check `success` first. If true, `data` is populated and `error` is null.
 *   - If false, `error` is populated and `data` is null.
 *   - `meta` is optional and only appears on paginated/list endpoints.
 */

export interface ApiSuccessResponse<T> {
  success: true;
  data: T;
  error: null;
  meta?: ResponseMeta;
}

export interface ApiErrorResponse {
  success: false;
  data: null;
  error: {
    /** Machine-readable error code, e.g. "INVALID_CREDENTIALS", "VALIDATION_ERROR" */
    code: string;
    /** Human-readable message, safe to show directly to end users */
    message: string;
    /** Present only on validation errors (400s) — field-level messages */
    details?: Record<string, string[]>;
  };
  meta?: undefined;
}

/** The type every endpoint response should be typed as: ApiResponse<SomeDataShape> */
export type ApiResponse<T> = ApiSuccessResponse<T> | ApiErrorResponse;

export interface ResponseMeta {
  /** Only present on paginated list endpoints */
  pagination?: {
    page: number;
    pageSize: number;
    totalItems: number;
    totalPages: number;
  };
}

/** HTTP status codes this API uses, for reference when consuming errors */
export type ApiErrorCode =
  | "VALIDATION_ERROR" // 400
  | "UNAUTHENTICATED" // 401
  | "INVALID_CREDENTIALS" // 401
  | "TOKEN_EXPIRED" // 401
  | "TOKEN_REVOKED" // 401
  | "FORBIDDEN" // 403
  | "NOT_FOUND" // 404
  | "CONFLICT" // 409 e.g. duplicate email
  | "RATE_LIMITED" // 429
  | "INTERNAL_ERROR"; // 500