import type { NextConfig } from "next";
import path from "node:path";

const isProd = process.env.NODE_ENV === "production";

// CSP is emitted per-request from `src/middleware.ts` so we can attach a
// unique nonce and drop `'unsafe-eval'` and most of `'unsafe-inline'` in prod.
// Static headers here remain a defense-in-depth backstop.
//
// HSTS is intentionally OMITTED in development — otherwise the browser pins
// http://localhost to https://, breaking `npm run dev` on the next visit.
const staticSecurityHeaders = [
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value:
      "camera=(), microphone=(), geolocation=(), interest-cohort=(), payment=(), usb=(), sync-xhr=()",
  },
  ...(isProd
    ? [
        {
          key: "Strict-Transport-Security",
          value: "max-age=63072000; includeSubDomains; preload",
        },
      ]
    : []),
  { key: "X-DNS-Prefetch-Control", value: "on" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Cross-Origin-Resource-Policy", value: "same-origin" },
  { key: "Origin-Agent-Cluster", value: "?1" },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  productionBrowserSourceMaps: false,

  // Pin the workspace root so a parent-directory lockfile can't confuse tracing.
  outputFileTracingRoot: path.join(__dirname),

  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 60 * 60 * 24 * 30, // 30 days
    dangerouslyAllowSVG: false,
    contentDispositionType: "attachment",
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "cdn.arlenterprises.example" },
    ],
  },

  experimental: {
    optimizePackageImports: [
      "framer-motion",
      "@react-three/drei",
      "@react-three/fiber",
      "three",
    ],
    scrollRestoration: true,
  },

  async headers() {
    return [
      // Long-cache immutable static assets emitted by Next
      {
        source: "/_next/static/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
      {
        source: "/_next/image/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
      // Static files under /public — cache for a day, allow SWR
      {
        source: "/:asset(.*\\.(?:svg|png|jpg|jpeg|webp|avif|ico|gif|woff2?|ttf))",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400, stale-while-revalidate=604800",
          },
        ],
      },
      // API routes must never be cached by intermediaries
      {
        source: "/api/:path*",
        headers: [
          ...staticSecurityHeaders,
          { key: "Cache-Control", value: "no-store, max-age=0" },
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
        ],
      },
      // Everything else — security backstop headers
      {
        source: "/:path*",
        headers: staticSecurityHeaders,
      },
    ];
  },

  async redirects() {
    return [
      { source: "/hospital", destination: "/departments", permanent: true },
      { source: "/catalog", destination: "/products", permanent: true },
    ];
  },
};

export default nextConfig;
