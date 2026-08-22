import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { env } from "./config/env";
import { authRouter } from "./modules/auth/auth.routes";
import { requireAuth, type AuthenticatedRequest } from "./middleware/auth.middleware";
import { requireRole } from "./middleware/role.middleware";

const app = express();

app.use(cors({ origin: env.corsOrigin, credentials: true }));
app.use(express.json());
app.use(cookieParser());

app.get("/health", (_req, res) => res.json({ status: "ok" }));

app.use("/api/auth", authRouter);

// Example of the role middleware in action — remove once real admin routes exist.
app.get(
  "/api/admin/ping",
  requireAuth,
  requireRole(["admin"]),
  (req: AuthenticatedRequest, res) => {
    res.json({ message: `Hello admin ${req.user?.email}` });
  }
);

app.listen(env.port, () => {
  console.log(`CampusOS API listening on port ${env.port}`);
});