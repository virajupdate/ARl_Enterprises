/**
 * Environment configuration — validated at module load so misconfiguration
 * surfaces at boot rather than at first request.
 *
 * Server-only values MUST NOT be imported into client components.
 */
import { z } from "zod";

const serverSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  CONTACT_INBOX_EMAIL: z.string().email().optional(),
  RESEND_API_KEY: z.string().min(1).optional(),
  LOG_LEVEL: z.enum(["debug", "info", "warn", "error"]).default("info"),
});

const publicSchema = z.object({
  NEXT_PUBLIC_SITE_URL: z.string().url().default("http://localhost:3000"),
  NEXT_PUBLIC_SITE_NAME: z.string().default("ARL Enterprises"),
});

const _server = serverSchema.safeParse(process.env);
const _public = publicSchema.safeParse({
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
  NEXT_PUBLIC_SITE_NAME: process.env.NEXT_PUBLIC_SITE_NAME,
});

if (!_server.success) {
  // Fail loudly at boot — do not silently continue with broken config.
  const flat = _server.error.flatten().fieldErrors;
  throw new Error(`Invalid server env: ${JSON.stringify(flat)}`);
}
if (!_public.success) {
  const flat = _public.error.flatten().fieldErrors;
  throw new Error(`Invalid public env: ${JSON.stringify(flat)}`);
}

export const env = { ..._server.data, ..._public.data };
export const isProd = env.NODE_ENV === "production";
export const isDev = env.NODE_ENV === "development";
