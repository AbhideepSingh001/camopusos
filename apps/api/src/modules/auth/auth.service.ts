import { prisma } from "../../lib/prisma";
import { redis } from "../../lib/redis";
import { hashPassword, verifyPassword } from "../../utils/password";
import { signAccessToken, signRefreshToken, verifyRefreshToken } from "../../utils/jwt";
import { generateResetToken } from "../../utils/resetToken";
import { sendPasswordResetEmail } from "../../lib/resend";
import { logAudit } from "../../services/audit.service";
import { env } from "../../config/env";
import type { RoleName } from "@campusos/shared-types";

const REFRESH_KEY = (userId: string, jti: string) => `refresh:${userId}:${jti}`;
const RESET_KEY = (token: string) => `pwreset:${token}`;

async function getUserWithRoles(userId: string) {
  return prisma.user.findUnique({
    where: { id: userId },
    include: { roles: { include: { role: true } } },
  });
}

function rolesOf(user: { roles: { role: { name: RoleName } }[] }): RoleName[] {
  return user.roles.map((ur) => ur.role.name);
}

async function issueTokenPair(userId: string, email: string, roles: RoleName[]) {
  const accessToken = signAccessToken({ sub: userId, email, roles });
  const { token: refreshToken, jti } = signRefreshToken(userId);

  await redis.set(REFRESH_KEY(userId, jti), "1", "EX", env.jwtRefreshExpiresInSeconds);

  return { accessToken, refreshToken };
}

export async function register(input: {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role: RoleName;
  ipAddress?: string;
}) {
  const existing = await prisma.user.findUnique({ where: { email: input.email } });
  if (existing) {
    throw Object.assign(new Error("An account with this email already exists"), { status: 409 });
  }

  const role = await prisma.role.findUnique({ where: { name: input.role } });
  if (!role) {
    throw Object.assign(new Error(`Role ${input.role} is not seeded in the database`), { status: 500 });
  }

  const passwordHash = await hashPassword(input.password);

  const user = await prisma.user.create({
    data: {
      email: input.email,
      passwordHash,
      firstName: input.firstName,
      lastName: input.lastName,
      roles: { create: { roleId: role.id } },
    },
    include: { roles: { include: { role: true } } },
  });

  await logAudit({
    actorId: user.id,
    action: "CREATE",
    entityType: "User",
    entityId: user.id,
    metadata: { email: user.email, role: input.role },
    ipAddress: input.ipAddress,
  });

  const roles = rolesOf(user);
  const tokens = await issueTokenPair(user.id, user.email, roles);

  return { user: { id: user.id, email: user.email, firstName: user.firstName, lastName: user.lastName, roles }, tokens };
}

export async function login(input: { email: string; password: string; ipAddress?: string }) {
  const user = await getUserWithRoles(
    (await prisma.user.findUnique({ where: { email: input.email } }))?.id ?? ""
  );

  // Constant-shape error whether or not the user exists, to avoid user enumeration.
  if (!user || user.deletedAt || !user.isActive || !user.passwordHash) {
    throw Object.assign(new Error("Invalid email or password"), { status: 401 });
  }

  const passwordValid = await verifyPassword(input.password, user.passwordHash);
  if (!passwordValid) {
    throw Object.assign(new Error("Invalid email or password"), { status: 401 });
  }

  const roles = rolesOf(user);
  const tokens = await issueTokenPair(user.id, user.email, roles);

  await logAudit({
    actorId: user.id,
    action: "LOGIN",
    entityType: "User",
    entityId: user.id,
    ipAddress: input.ipAddress,
  });

  return { user: { id: user.id, email: user.email, firstName: user.firstName, lastName: user.lastName, roles }, tokens };
}

export async function refresh(refreshToken: string) {
  let payload;
  try {
    payload = verifyRefreshToken(refreshToken);
  } catch {
    throw Object.assign(new Error("Invalid or expired refresh token"), { status: 401 });
  }

  const key = REFRESH_KEY(payload.sub, payload.jti);
  const exists = await redis.get(key);
  if (!exists) {
    throw Object.assign(new Error("Refresh token has been revoked"), { status: 401 });
  }

  // Rotate: invalidate the old token, issue a new pair.
  await redis.del(key);

  const user = await getUserWithRoles(payload.sub);
  if (!user || user.deletedAt || !user.isActive) {
    throw Object.assign(new Error("Account is no longer active"), { status: 401 });
  }

  const roles = rolesOf(user);
  const tokens = await issueTokenPair(user.id, user.email, roles);

  return { user: { id: user.id, email: user.email, firstName: user.firstName, lastName: user.lastName, roles }, tokens };
}

export async function logout(refreshToken: string | undefined, userId?: string) {
  if (!refreshToken) return;

  try {
    const payload = verifyRefreshToken(refreshToken);
    await redis.del(REFRESH_KEY(payload.sub, payload.jti));

    await logAudit({
      actorId: userId ?? payload.sub,
      action: "LOGOUT",
      entityType: "User",
      entityId: payload.sub,
    });
  } catch {
    // Token already invalid/expired — nothing to revoke, treat logout as a no-op success.
  }
}

export async function forgotPassword(email: string) {
  const user = await prisma.user.findUnique({ where: { email } });

  // Always behave the same way externally, regardless of whether the user exists.
  if (!user || user.deletedAt || !user.isActive) {
    return;
  }

  const token = generateResetToken();
  await redis.set(RESET_KEY(token), user.id, "EX", env.passwordResetTokenTtlSeconds);

  const resetUrl = `${env.passwordResetUrl}?token=${token}`;
  await sendPasswordResetEmail(user.email, resetUrl);
}

export async function resetPassword(token: string, newPassword: string) {
  const userId = await redis.get(RESET_KEY(token));
  if (!userId) {
    throw Object.assign(new Error("Invalid or expired reset token"), { status: 400 });
  }

  const passwordHash = await hashPassword(newPassword);

  await prisma.user.update({
    where: { id: userId },
    data: { passwordHash },
  });

  await redis.del(RESET_KEY(token));

  // Invalidate all existing sessions for this user as a security measure.
  const sessionKeys = await redis.keys(`refresh:${userId}:*`);
  if (sessionKeys.length > 0) {
    await redis.del(...sessionKeys);
  }

  await logAudit({
    actorId: userId,
    action: "UPDATE",
    entityType: "User",
    entityId: userId,
    metadata: { reason: "password_reset" },
  });
}