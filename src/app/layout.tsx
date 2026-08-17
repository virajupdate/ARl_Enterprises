import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

import { Navbar } from "@/components/nav/Navbar";
import { Footer } from "@/components/nav/Footer";
import { StickyConsult } from "@/components/nav/StickyConsult";
import { CommandPalette } from "@/components/search/CommandPalette";
import { OrganizationSchema, WebSiteSchema } from "@/components/seo/JsonLd";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

// --font-display falls back to Inter (see globals.css `:root`) so the site
// works offline-first. If you license Neue Montreal / Satoshi, wire the
// @font-face + variable override there instead of inlining it here — an
// inline <style> tag would need a per-request CSP nonce, which forces this
// layout (and therefore every page under it) into dynamic rendering.

const siteName = process.env.NEXT_PUBLIC_SITE_NAME ?? "ARL Enterprises";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.arlenterprises.co.in";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: { canonical: "/" },
  title: {
    default: `${siteName} — Medical Equipment Wholesaler & Turnkey Hospital Solutions · Pune`,
    template: `%s · ${siteName}`,
  },
  description:
    "ARL Enterprises is a Pune-based proprietorship firm specializing in the supply, installation, and maintenance of high-quality medical and hospital equipment across India, plus turnkey ICU, OT, gas pipeline, electrical and HVAC projects. The company deals with reputed global brands such as GE, Siemens, Philips, Mindray, Dräger, Maquet, BPL and others.",
  applicationName: siteName,
  keywords: [
    "ARL Enterprises",
    "medical equipment Pune",
    "ICU ventilator",
    "CT machine",
    "C-Arm",
    "multipara monitor",
    "BPL ECG",
    "ResMed BiPAP",
    "Bionet fetal monitor",
    "Philips nebulizer",
    "hospital equipment wholesaler",
    "turnkey ICU setup",
    "operation theatre project",
    "medical gas pipeline",
    "GE Siemens Mindray Drager Maquet dealer",
  ],
  authors: [{ name: siteName }],
  creator: siteName,
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName,
    title: `${siteName} — Medical Equipment · Pune, Maharashtra`,
    description:
      "Ventilators, CT & C-Arm imaging, ECG, BiPAP, fetal & multipara monitors, nebulisers, syringe pumps and more — wholesaled and serviced from Pune since 2022.",
  },
  twitter: {
    card: "summary_large_image",
    title: siteName,
    description: "Medical equipment wholesaler & service provider · Pune, Maharashtra.",
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#ffffff",
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <OrganizationSchema />
        <WebSiteSchema />
      </head>
      <body className="min-h-dvh bg-white text-ink-900 font-sans antialiased selection:bg-electric-500/20">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-electric-600 focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main" className="relative">
          {children}
        </main>
        <Footer />
        <StickyConsult />
        <CommandPalette />
      </body>
    </html>
  );
}
