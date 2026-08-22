import type { Request, Response } from "express";
import {
  registerSchema,
  loginSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
} from "./auth.types";
import * as authService from "./auth.service";
import type { AuthenticatedRequest } from "../../middleware/auth.middleware";
import { env } from "../../config/env";

const REFRESH_COOKIE = "campusos_refresh_token";

const refreshCookieOptions = {
  httpOnly: true,
  secure: env.nodeEnv === "production",
  sameSite: "lax" as const,
  path: "/api/auth",
  maxAge: env.jwtRefreshExpiresInSeconds * 1000,
};

function handleError(res: Response, err: unknown) {
  const status = (err as { status?: number }).status ?? 500;
  const message = err instanceof Error ? err.message : "Unexpected error";
  if (status === 500) console.error("[auth]", err);
  return res.status(status).json({ error: message });
}

export async function registerHandler(req: Request, res: Response) {
  try {
    const input = registerSchema.parse(req.body);
    const { user, tokens } = await authService.register({ ...input, ipAddress: req.ip });

    res.cookie(REFRESH_COOKIE, tokens.refreshToken, refreshCookieOptions);
    res.status(201).json({ user, accessToken: tokens.accessToken });
  } catch (err) {
    handleError(res, err);
  }
}

export async function loginHandler(req: Request, res: Response) {
  try {
    const input = loginSchema.parse(req.body);
    const { user, tokens } = await authService.login({ ...input, ipAddress: req.ip });

    res.cookie(REFRESH_COOKIE, tokens.refreshToken, refreshCookieOptions);
    res.status(200).json({ user, accessToken: tokens.accessToken });
  } catch (err) {
    handleError(res, err);
  }
}

export async function refreshHandler(req: Request, res: Response) {
  try {
    const refreshToken = req.cookies?.[REFRESH_COOKIE];
    if (!refreshToken) {
      return res.status(401).json({ error: "No refresh token provided" });
    }

    const { user, tokens } = await authService.refresh(refreshToken);

    res.cookie(REFRESH_COOKIE, tokens.refreshToken, refreshCookieOptions);
    res.status(200).json({ user, accessToken: tokens.accessToken });
  } catch (err) {
    handleError(res, err);
  }
}

export async function logoutHandler(req: AuthenticatedRequest, res: Response) {
  try {
    const refreshToken = req.cookies?.[REFRESH_COOKIE];
    await authService.logout(refreshToken, req.user?.userId);

    res.clearCookie(REFRESH_COOKIE, { path: "/api/auth" });
    res.status(200).json({ message: "Logged out" });
  } catch (err) {
    handleError(res, err);
  }
}

export async function forgotPasswordHandler(req: Request, res: Response) {
  try {
    const input = forgotPasswordSchema.parse(req.body);
    await authService.forgotPassword(input.email);

    // Same response whether or not the account exists.
    res.status(200).json({ message: "If that email exists, a reset link has been sent" });
  } catch (err) {
    handleError(res, err);
  }
}

export async function resetPasswordHandler(req: Request, res: Response) {
  try {
    const input = resetPasswordSchema.parse(req.body);
    await authService.resetPassword(input.token, input.newPassword);

    res.status(200).json({ message: "Password has been reset. Please log in again." });
  } catch (err) {
    handleError(res, err);
  }
}