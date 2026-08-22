import type { Request, Response, NextFunction } from "express";
import { verifyAccessToken } from "../utils/jwt";
import type { RoleName } from "@campusos/shared-types";

export interface AuthenticatedRequest extends Request {
  user?: {
    userId: string;
    email: string;
    roles: RoleName[];
  };
}

export function requireAuth(req: AuthenticatedRequest, res: Response, next: NextFunction) {
  const header = req.headers.authorization;
  if (!header?.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Missing or malformed Authorization header" });
  }

  const token = header.slice("Bearer ".length);

  try {
    const payload = verifyAccessToken(token);
    req.user = { userId: payload.sub, email: payload.email, roles: payload.roles };
    next();
  } catch {
    return res.status(401).json({ error: "Invalid or expired access token" });
  }
}