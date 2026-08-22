import type { Request, Response } from "express";
import { ZodError } from "zod";
import {
  registerSchema,
  loginSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
} from "./auth.types";
import * as authService from "./auth.service";
import type { AuthenticatedRequest } from "../../middleware/auth.middleware";
import { env } from "../../config/env";
import { ok, fail } from "../../utils/respond";
import type { ApiErrorCode } from "@campusos/shared-types";

const REFRESH_COOKIE = "campusos_refresh_token";

const refreshCookieOptions = {
  httpOnly: true,
  secure: env.nodeEnv === "production",
  sameSite: "lax" as const,
  path: "/api/auth",
  maxAge: env.jwtRefreshExpiresInSeconds * 1000,
};

function handleError(res: Response, err: unknown) {
  if (err instanceof ZodError) {
    const details: Record<string, string[]> = {};
    for (const issue of err.issues) {
      const key = issue.path.join(".") || "root";
      (details[key] ??= []).push(issue.message);
    }
    return fail(res, 400, "VALIDATION_ERROR", "Request failed validation", details);
  }

  const status = (err as { status?: number }).status ?? 500;
  const message = err instanceof Error ? err.message : "Unexpected error";
  const code: ApiErrorCode = status === 401 ? "INVALID_CREDENTIALS" : status === 409 ? "CONFLICT" : "INTERNAL_ERROR";

  if (status === 500) console.error("[auth]", err);
  return fail(res, status, code, message);
}

export async function registerHandler(req: Request, res: Response) {
  try {
    const input = registerSchema.parse(req.body);
    const { user, tokens } = await authService.register({ ...input, ipAddress: req.ip });

    res.cookie(REFRESH_COOKIE, tokens.refreshToken, refreshCookieOptions);
    return ok(res, { user, accessToken: tokens.accessToken }, 201);
  } catch (err) {
    handleError(res, err);
  }
}

export async function loginHandler(req: Request, res: Response) {
  try {
    const input = loginSchema.parse(req.body);
    const { user, tokens } = await authService.login({ ...input, ipAddress: req.ip });

    res.cookie(REFRESH_COOKIE, tokens.refreshToken, refreshCookieOptions);
    return ok(res, { user, accessToken: tokens.accessToken });
  } catch (err) {
    handleError(res, err);
  }
}

export async function refreshHandler(req: Request, res: Response) {
  try {
    const refreshToken = req.cookies?.[REFRESH_COOKIE];
    if (!refreshToken) {
      return fail(res, 401, "UNAUTHENTICATED", "No refresh token provided");
    }

    const { user, tokens } = await authService.refresh(refreshToken);

    res.cookie(REFRESH_COOKIE, tokens.refreshToken, refreshCookieOptions);
    return ok(res, { user, accessToken: tokens.accessToken });
  } catch (err) {
    handleError(res, err);
  }
}

export async function logoutHandler(req: AuthenticatedRequest, res: Response) {
  try {
    const refreshToken = req.cookies?.[REFRESH_COOKIE];
    await authService.logout(refreshToken, req.user?.userId);

    res.clearCookie(REFRESH_COOKIE, { path: "/api/auth" });
    return ok(res, { message: "Logged out" });
  } catch (err) {
    handleError(res, err);
  }
}

export async function forgotPasswordHandler(req: Request, res: Response) {
  try {
    const input = forgotPasswordSchema.parse(req.body);
    await authService.forgotPassword(input.email);

    return ok(res, { message: "If that email exists, a reset link has been sent" });
  } catch (err) {
    handleError(res, err);
  }
}

export async function resetPasswordHandler(req: Request, res: Response) {
  try {
    const input = resetPasswordSchema.parse(req.body);
    await authService.resetPassword(input.token, input.newPassword);

    return ok(res, { message: "Password has been reset. Please log in again." });
  } catch (err) {
    handleError(res, err);
  }
}