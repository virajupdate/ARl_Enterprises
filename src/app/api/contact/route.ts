import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { z } from "zod";
import { sanitizeText } from "@/lib/utils";
import { createRateLimiter, clientIp } from "@/lib/rate-limit";
import { env, isProd } from "@/lib/env";
import { log } from "@/lib/logger";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const revalidate = 0;

const MAX_BODY_BYTES = 16 * 1024; // 16 KB — a contact form is never bigger.

// Token-bucket: 5 requests capacity, refills at 1 req / 12 s.
const limiter = createRateLimiter({
  name: "contact",
  capacity: 5,
  refillPerSec: 1 / 12,
});

const schema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(240),
  organization: z.string().trim().min(2).max(240),
  department: z.string().trim().max(80).optional().nullable(),
  message: z.string().trim().min(10).max(4000),
  // Honeypot — must be empty. Bots typically fill every field.
  website: z.union([z.string().max(0), z.null(), z.undefined()]).optional(),
});

function json(body: unknown, init?: ResponseInit) {
  return NextResponse.json(body, {
    ...init,
    headers: {
      "Cache-Control": "no-store, max-age=0",
      "X-Robots-Tag": "noindex, nofollow",
      ...(init?.headers ?? {}),
    },
  });
}

/**
 * Same-origin enforcement — lightweight CSRF defense for a JSON endpoint
 * that expects same-site fetch(). Server-to-server calls with no Origin
 * header are allowed through.
 */
async function isSameOrigin(req: Request): Promise<boolean> {
  const origin = req.headers.get("origin");
  if (!origin) return true;
  try {
    const originHost = new URL(origin).host;
    const h = await headers();
    const forwardedHost = h.get("x-forwarded-host") ?? h.get("host") ?? "";
    return originHost === forwardedHost;
  } catch {
    return false;
  }
}

export async function POST(req: Request) {
  const h = await headers();
  const requestId = h.get("x-request-id") ?? "unknown";
  const ip = clientIp(req);
  const rlog = log.child({ requestId, route: "contact", ip });

  // 1. Content-Type must be JSON.
  const ct = req.headers.get("content-type") ?? "";
  if (!ct.toLowerCase().includes("application/json")) {
    return json({ error: "Unsupported Media Type" }, { status: 415 });
  }

  // 2. Content-Length pre-check when declared.
  const declaredLen = Number(req.headers.get("content-length") ?? "");
  if (Number.isFinite(declaredLen) && declaredLen > MAX_BODY_BYTES) {
    return json({ error: "Payload too large" }, { status: 413 });
  }

  // 3. CSRF-lite same-origin check.
  if (isProd && !(await isSameOrigin(req))) {
    rlog.warn("cross_origin_blocked", { origin: req.headers.get("origin") });
    return json({ error: "Forbidden" }, { status: 403 });
  }

  // 4. Rate limit.
  const rl = await limiter.check(ip);
  const rateHeaders: Record<string, string> = {
    "X-RateLimit-Limit": String(rl.limit),
    "X-RateLimit-Remaining": String(rl.remaining),
    "X-RateLimit-Reset": String(Math.ceil(rl.resetMs / 1000)),
  };
  if (!rl.allowed) {
    rlog.warn("rate_limited");
    return json(
      { error: "Too many requests. Try again shortly." },
      {
        status: 429,
        headers: { "Retry-After": rateHeaders["X-RateLimit-Reset"]!, ...rateHeaders },
      }
    );
  }

  // 5. Read body with a hard byte cap (protects against chunked-encoding lies).
  let raw: string;
  try {
    raw = await readBodyCapped(req, MAX_BODY_BYTES);
  } catch (err) {
    const code = (err as Error).message === "TOO_LARGE" ? 413 : 400;
    return json(
      { error: code === 413 ? "Payload too large" : "Invalid body" },
      { status: code }
    );
  }

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return json(
      { error: "Invalid input", issues: parsed.error.flatten().fieldErrors },
      { status: 400, headers: rateHeaders }
    );
  }

  // Honeypot triggered → 202 (accepted) without processing. Do not signal to bots.
  if (parsed.data.website && parsed.data.website.length > 0) {
    rlog.info("honeypot_hit");
    return json({ ok: true }, { status: 202, headers: rateHeaders });
  }

  const clean = {
    name: sanitizeText(parsed.data.name, 120),
    email: sanitizeText(parsed.data.email, 240).toLowerCase(),
    organization: sanitizeText(parsed.data.organization, 240),
    department: sanitizeText(parsed.data.department ?? "", 80),
    message: sanitizeText(parsed.data.message, 4000),
  };

  // Structured log so a log sink can pick this up regardless of email delivery.
  rlog.info("contact_submission", {
    at: new Date().toISOString(),
    to: env.CONTACT_INBOX_EMAIL ?? "unset",
    department: clean.department,
    organization: clean.organization,
  });

  const delivered = await sendContactEmail(clean, rlog);
  if (!delivered && env.RESEND_API_KEY) {
    // Delivery was attempted and failed — submission is still safely logged
    // above, so don't fail the request; the team can recover it from logs.
    rlog.error("contact_email_delivery_failed");
  }

  return json({ ok: true }, { status: 200, headers: rateHeaders });
}

type CleanSubmission = {
  name: string;
  email: string;
  organization: string;
  department: string;
  message: string;
};

/**
 * Sends the enquiry via Resend when RESEND_API_KEY is configured. Returns
 * false (without throwing) when unconfigured or on delivery failure — the
 * caller always responds 200 since the submission is already logged.
 */
async function sendContactEmail(
  data: CleanSubmission,
  rlog: ReturnType<typeof log.child>
): Promise<boolean> {
  if (!env.RESEND_API_KEY || !env.CONTACT_INBOX_EMAIL) return false;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        // NOTE: "from" must be on a domain verified in Resend — set
        // RESEND_FROM_EMAIL once that's done, or use their onboarding
        // sender for testing.
        from: process.env.RESEND_FROM_EMAIL ?? "ARL Enterprises Website <onboarding@resend.dev>",
        to: [env.CONTACT_INBOX_EMAIL],
        reply_to: data.email,
        subject: `New enquiry: ${data.organization}${data.department ? ` (${data.department})` : ""}`,
        text: [
          `Name: ${data.name}`,
          `Email: ${data.email}`,
          `Organization: ${data.organization}`,
          data.department ? `Department: ${data.department}` : null,
          "",
          data.message,
        ]
          .filter((line) => line !== null)
          .join("\n"),
      }),
    });
    if (!res.ok) {
      rlog.error("resend_api_error", { status: res.status });
      return false;
    }
    return true;
  } catch (err) {
    rlog.error("resend_fetch_failed", { message: (err as Error).message });
    return false;
  }
}

async function readBodyCapped(req: Request, maxBytes: number): Promise<string> {
  if (!req.body) return "";
  const reader = req.body.getReader();
  const chunks: Uint8Array[] = [];
  let received = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    if (!value) continue;
    received += value.byteLength;
    if (received > maxBytes) {
      await reader.cancel().catch(() => {});
      throw new Error("TOO_LARGE");
    }
    chunks.push(value);
  }
  const merged = new Uint8Array(received);
  let offset = 0;
  for (const c of chunks) {
    merged.set(c, offset);
    offset += c.byteLength;
  }
  return new TextDecoder("utf-8", { fatal: false }).decode(merged);
}

// Reject any other method with 405 + Allow header.
export function GET() {
  return json(
    { error: "Method Not Allowed" },
    { status: 405, headers: { Allow: "POST" } }
  );
}
