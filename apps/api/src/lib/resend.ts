import { Resend } from "resend";
import { env } from "../config/env";

export const resend = new Resend(env.resendApiKey);

export async function sendPasswordResetEmail(to: string, resetUrl: string) {
  await resend.emails.send({
    from: env.resendFromEmail,
    to,
    subject: "Reset your CampusOS password",
    html: `
      <p>We received a request to reset your CampusOS password.</p>
      <p><a href="${resetUrl}">Click here to reset your password</a> — this link expires in 15 minutes.</p>
      <p>If you didn't request this, you can safely ignore this email.</p>
    `,
  });
}