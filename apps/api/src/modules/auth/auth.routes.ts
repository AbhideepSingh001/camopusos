import { Router } from "express";
import * as authController from "./auth.controller";
import { requireAuth } from "../../middleware/auth.middleware";
import { loginRateLimiter } from "../../middleware/rateLimit.middleware";

export const authRouter = Router();

authRouter.post("/register", authController.registerHandler);
authRouter.post("/login", loginRateLimiter, authController.loginHandler);
authRouter.post("/refresh", authController.refreshHandler);
authRouter.post("/logout", requireAuth, authController.logoutHandler);
authRouter.post("/forgot-password", authController.forgotPasswordHandler);
authRouter.post("/reset-password", authController.resetPasswordHandler);