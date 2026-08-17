import { NextResponse, type NextRequest } from "next/server";

// Runs on the edge before every request that matches the config below.
// Responsibilities:
//   1. Attach a per-request nonce and build a strict CSP.
//   2. Force HTTPS in production (respects Forwarded / X-Forwarded-Proto).
//   3. Attach a stable request-id header (for log correlation).
//   4. Emit conservative security headers for HTML responses.

export const config = {
  // Skip static assets to keep the edge hop cheap.
  matcher: [
    "/((?!_next/static|_next/image|favicon.svg|robots.txt|sitemap.xml|.well-known).*)",
  ],
};

const isProd = process.env.NODE_ENV === "production";

function generateNonce(): string {
  // Web Crypto is available on the edge runtime; base64 → 24 chars.
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  let binary = "";
  for (const b of bytes) binary += String.fromCharCode(b);
  return btoa(binary);
}

function buildCsp(nonce: string): string {
  // Dev needs 'unsafe-eval' for React refresh + Turbopack.
  // Prod is strict: nonce + strict-dynamic + no eval.
  const scriptSrc = isProd
    ? `'self' 'nonce-${nonce}' 'strict-dynamic'`
    : `'self' 'unsafe-eval' 'unsafe-inline'`;

  const directives = [
    `default-src 'self'`,
    `script-src ${scriptSrc}`,
    // Next / Tailwind emit runtime <style> tags — nonce those.
    // NOTE: once a nonce is present, browsers ignore 'unsafe-inline' for the
    // WHOLE style-src directive (both style-src-elem AND style-src-attr) —
    // that includes every `style="..."` attribute React/Framer Motion write
    // inline. style-src-attr is split out below, with its own 'unsafe-inline'
    // (which is honored there since that directive carries no nonce), so
    // <style> blocks stay nonce-restricted while inline style attributes —
    // which can't practically carry a per-element nonce — keep working.
    `style-src 'self' 'nonce-${nonce}'`,
    `style-src-attr 'unsafe-inline'`,
    `img-src 'self' data: blob: https:`,
    `font-src 'self' data:`,
    `connect-src 'self' https:`,
    `worker-src 'self' blob:`,
    `child-src 'self' blob:`,
    `frame-ancestors 'none'`,
    `base-uri 'self'`,
    `form-action 'self'`,
    `object-src 'none'`,
    `manifest-src 'self'`,
    `media-src 'self' blob:`,
    isProd ? `upgrade-insecure-requests` : "",
  ].filter(Boolean);

  return directives.join("; ");
}

export function middleware(req: NextRequest) {
  const url = req.nextUrl;

  // 1. Force HTTPS in production (behind a proxy / CDN X-Forwarded-Proto is authoritative).
  if (isProd) {
    const proto =
      req.headers.get("x-forwarded-proto") ??
      (url.protocol === "https:" ? "https" : "http");
    if (proto === "http") {
      const httpsUrl = new URL(url.toString());
      httpsUrl.protocol = "https:";
      return NextResponse.redirect(httpsUrl.toString(), 308);
    }
  }

  const nonce = generateNonce();
  const requestId =
    req.headers.get("x-request-id") ??
    (typeof crypto.randomUUID === "function"
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(36).slice(2)}`);

  // Forward the nonce + request id to the app via request headers, so React
  // Server Components can read them with `headers()`.
  const requestHeaders = new Headers(req.headers);
  requestHeaders.set("x-nonce", nonce);
  requestHeaders.set("x-request-id", requestId);

  const res = NextResponse.next({ request: { headers: requestHeaders } });

  const csp = buildCsp(nonce);
  res.headers.set("Content-Security-Policy", csp);
  res.headers.set("x-nonce", nonce);
  res.headers.set("x-request-id", requestId);

  return res;
}
