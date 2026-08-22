/**
 * CampusOS API — Auth Module Types
 * ---------------------------------
 * Base path: /api/auth
 * All endpoints below return ApiResponse<T> (see envelope.ts).
 *
 * Auth model:
 *   - Access token: returned in response body as `accessToken`, short-lived
 *     (15 min). Send as `Authorization: Bearer <token>` on protected routes.
 *   - Refresh token: NOT in the response body. Set as an httpOnly cookie
 *     (`campusos_refresh_token`) by the server. The browser sends it
 *     automatically on requests to /api/auth/* — non-browser clients (mobile,
 *     other services) must handle cookies explicitly or use their own
 *     equivalent session strategy; talk to the API team before assuming
 *     cookie behavior in a non-browser context.
 */

export type RoleName = "ADMIN" | "FACULTY" | "STUDENT" | "RECRUITER" | "ALUMNI";

export interface AuthUser {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  roles: RoleName[];
}

/* ---------------------------------------------------------------------- */
/* POST /api/auth/register                                                */
/* ---------------------------------------------------------------------- */

export interface RegisterRequest {
  email: string;
  /** Minimum 8 characters. Hashed with bcrypt server-side, never stored plain. */
  password: string;
  firstName: string;
  lastName: string;
  /** Defaults to "STUDENT" if omitted */
  role?: RoleName;
}

export interface RegisterResponseData {
  user: AuthUser;
  accessToken: string;
  // refreshToken is NOT here — see cookie note above.
}

/* ---------------------------------------------------------------------- */
/* POST /api/auth/login                                                   */
/* Rate limited: 5 attempts per 15 minutes per IP.                        */
/* ---------------------------------------------------------------------- */

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponseData {
  user: AuthUser;
  accessToken: string;
}

/* ---------------------------------------------------------------------- */
/* POST /api/auth/refresh                                                 */
/* No request body — reads the refresh cookie automatically.              */
/* Rotates the refresh token on every call (old one is invalidated).      */
/* ---------------------------------------------------------------------- */

export type RefreshRequest = Record<string, never>; // empty body

export interface RefreshResponseData {
  user: AuthUser;
  accessToken: string;
}

/* ---------------------------------------------------------------------- */
/* POST /api/auth/logout                                                  */
/* Requires: Authorization: Bearer <accessToken>                          */
/* No request body — reads the refresh cookie to revoke that session.     */
/* ---------------------------------------------------------------------- */

export type LogoutRequest = Record<string, never>;

export interface LogoutResponseData {
  message: string;
}

/* ---------------------------------------------------------------------- */
/* POST /api/auth/forgot-password                                        */
/* Always returns 200 with a generic message, whether or not the email    */
/* exists — this is intentional (prevents user enumeration), not a bug.   */
/* ---------------------------------------------------------------------- */

export interface ForgotPasswordRequest {
  email: string;
}

export interface ForgotPasswordResponseData {
  message: string;
}

/* ---------------------------------------------------------------------- */
/* POST /api/auth/reset-password                                         */
/* `token` comes from the link emailed via Resend (15 min TTL).           */
/* Successful reset invalidates ALL existing sessions for that user.      */
/* ---------------------------------------------------------------------- */

export interface ResetPasswordRequest {
  token: string;
  /** Minimum 8 characters */
  newPassword: string;
}

export interface ResetPasswordResponseData {
  message: string;
}