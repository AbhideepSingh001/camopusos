import type { Response, NextFunction } from "express";
import type { AuthenticatedRequest } from "./auth.middleware";
import type { RoleName } from "@campusos/shared-types";

// Accepts any casing, e.g. requireRole(['admin', 'faculty'])
export function requireRole(allowed: string[]) {
  const normalizedAllowed = allowed.map((r) => r.toUpperCase());

  return (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    const hasRole = req.user.roles.some((r: RoleName) => normalizedAllowed.includes(r));
    if (!hasRole) {
      return res.status(403).json({ error: "Insufficient role permissions" });
    }

    next();
  };
}