"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { contact, addressLine, externalProfiles } from "@/lib/data/contact";

const offices = [
  { city: "Pune", cx: 24, cy: 30 },
  { city: "Pimpri-Chinchwad", cx: 19, cy: 22 },
  { city: "PIMPLE SAUDAGAR", cx: 27, cy: 20 },
  { city: "SANGALI", cx: 17, cy: 48 },
  { city: "MANGALWEDHA", cx: 38, cy: 53 },
  { city: "BEED", cx: 63, cy: 27 },
  { city: "LATUR", cx: 75, cy: 45 },
];

export function Footer() {
  const [year, setYear] = useState<number | null>(null);
  const formRef = useRef<HTMLFormElement | null>(null);
  const [status, setStatus] = useState<"idle" | "ok" | "err">("idle");

  useEffect(() => setYear(new Date().getFullYear()), []);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const email = String(data.get("email") ?? "");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("err");
      return;
    }
    // Placeholder — wire to /api/newsletter when backend exists.
    setStatus("ok");
    formRef.current?.reset();
  };

  return (
    <footer className="relative mt-32 overflow-hidden bg-ink-950 text-ink-200">
      <div aria-hidden className="absolute inset-0 grid-bg opacity-40" />
      <div className="container relative py-20">
        <div className="grid gap-14 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-electric-400">Serving India</p>
            <h3 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Headquartered in Pune. Delivering pan-India.
            </h3>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-ink-300">
              From our base in Pune, our team of service and sales engineers installs, supports and
              maintains hospital equipment for clients across India — with repeat business from
              customers we’ve trained.
            </p>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-ink-300">{addressLine}</p>

            <div className="mt-8 aspect-[2/1] w-full rounded-2xl border border-white/10 bg-ink-900/60 p-4">
              <svg viewBox="0 0 100 60" className="h-full w-full">
                <defs>
                  <radialGradient id="glowdot" cx="0.5" cy="0.5" r="0.5">
                    <stop offset="0%" stopColor="#3e86ff" stopOpacity="1" />
                    <stop offset="100%" stopColor="#3e86ff" stopOpacity="0" />
                  </radialGradient>
                </defs>
                {/* Stylised world grid — no external map assets, hydration-safe */}
                {Array.from({ length: 10 }).map((_, i) => (
                  <line
                    key={`h${i}`}
                    x1={0}
                    x2={100}
                    y1={(i + 1) * 5}
                    y2={(i + 1) * 5}
                    stroke="rgba(255,255,255,0.05)"
                    strokeWidth={0.15}
                  />
                ))}
                {Array.from({ length: 18 }).map((_, i) => (
                  <line
                    key={`v${i}`}
                    y1={0}
                    y2={60}
                    x1={(i + 1) * 5}
                    x2={(i + 1) * 5}
                    stroke="rgba(255,255,255,0.05)"
                    strokeWidth={0.15}
                  />
                ))}
                {offices.map((o) => (
                  <g key={o.city}>
                    <circle cx={o.cx} cy={o.cy} r="4" fill="url(#glowdot)" opacity="0.7" />
                    <circle cx={o.cx} cy={o.cy} r="1" fill="#7fb3ff">
                      <animate attributeName="opacity" values="1;0.4;1" dur="2.4s" repeatCount="indefinite" />
                    </circle>
                    <text x={o.cx + 2} y={o.cy - 2} fontSize="1.8" fill="rgba(255,255,255,0.72)">
                      {o.city}
                    </text>
                  </g>
                ))}
              </svg>
            </div>
          </div>

          <div className="grid gap-8">
            <FooterCol
              title="Company"
              items={[
                { href: "/about", label: "About" },
                { href: "/projects", label: "Case studies" },
                { href: "/services", label: "Services" },
                { href: "/resources", label: "Resources" },
              ]}
            />
            <FooterCol
              title="Solutions"
              items={[
                { href: "/departments/critical-care", label: "Critical Care" },
                { href: "/departments/radiology", label: "Radiology & Imaging" },
                { href: "/departments/cardiology", label: "Cardiology" },
                { href: "/departments/respiratory-care", label: "Respiratory Care" },
                { href: "/departments/operation-theater", label: "Operation Theater" },
                { href: "/departments/maternity-nicu", label: "Maternity & NICU" },
                { href: "/departments/endoscopy-urology-nephrology", label: "Endoscopy & Urology" },
                { href: "/departments/sterilisation-mobility", label: "Sterilisation & Mobility" },
              ]}
            />
            <FooterCol
              title="Support"
              items={[
                { href: "/contact", label: "Contact" },
                { href: "/resources#downloads", label: "Brochures" },
                { href: "/resources#faq", label: "FAQ" },
                { href: "/services#amc", label: "AMC" },
              ]}
            />

            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-ink-300">Verified listings</p>
              <ul className="mt-3 grid gap-2">
                {externalProfiles.map((p) => (
                  <li key={p.href}>
                    <a
                      href={p.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm text-ink-200 hover:text-white"
                    >
                      {p.label}
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" aria-hidden className="opacity-60">
                        <path d="M7 17 17 7M9 7h8v8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <form
              ref={formRef}
              onSubmit={onSubmit}
              className="rounded-2xl border border-white/10 bg-white/5 p-4"
              noValidate
            >
              <label htmlFor="newsletter" className="text-xs uppercase tracking-[0.18em] text-ink-300">
                Product updates
              </label>
              <div className="mt-2 flex items-center gap-2">
                <input
                  id="newsletter"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@hospital.in"
                  className="flex-1 rounded-full bg-ink-900 px-4 py-2 text-sm text-white placeholder:text-ink-500 focus:outline-none focus:ring-2 focus:ring-electric-500"
                />
                <button
                  type="submit"
                  className="rounded-full bg-electric-500 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-electric-400"
                >
                  Subscribe
                </button>
              </div>
              <p
                className="mt-2 text-xs"
                role="status"
                aria-live="polite"
              >
                {status === "ok" && <span className="text-electric-300">Subscribed. New arrivals and offers land in your inbox.</span>}
                {status === "err" && <span className="text-red-300">Please enter a valid email.</span>}
                {status === "idle" && <span className="text-ink-400">New arrivals, price drops, no spam.</span>}
              </p>
            </form>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-ink-400 sm:flex-row sm:items-center">
          <p>© {year ?? ""} ARL Enterprises · Pune, Maharashtra. All rights reserved. GST: {contact.gstinMasked}</p>
          <div className="flex items-center gap-4">
            <Link href="/legal/privacy" className="hover:text-white">Privacy</Link>
            <Link href="/legal/terms" className="hover:text-white">Terms</Link>
            <Link href="/legal/security" className="hover:text-white">Security</Link>
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulseDot" />
              Service desk open
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, items }: { title: string; items: { href: string; label: string }[] }) {
  return (
    <div>
      <p className="text-xs uppercase tracking-[0.18em] text-ink-300">{title}</p>
      <ul className="mt-3 grid gap-2">
        {items.map((i) => (
          <li key={i.href}>
            <Link href={i.href} className="text-sm text-ink-200 hover:text-white">
              {i.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
