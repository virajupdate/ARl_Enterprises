"use client";

import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { products } from "@/lib/data/products";

// 3D scanner — loaded only on desktop (hidden via CSS on mobile, ssr:false so
// it never bloats the mobile critical path).
const HeroScanner = dynamic(
  () => import("./HeroScanner").then((m) => m.HeroScanner),
  { ssr: false, loading: () => null }
);

const STATS = [
  { value: `${products.length}+`, label: "Products" },
  { value: "₹20 Cr+", label: "3-yr turnover" },
  { value: "Pan-India", label: "Area served" },
  { value: "2022", label: "Founded Pune" },
] as const;

export function Hero() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section
      ref={ref}
      className="relative flex min-h-[92svh] items-center overflow-hidden"
      aria-label="ARL Enterprises — medical equipment wholesaler Pune"
    >
      {/* Background */}
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-br from-white via-white to-electric-50/30"
      />
      <div aria-hidden className="absolute inset-0 grid-bg opacity-60" />
      <ParticleField />

      {/* 3D scanner: desktop/laptop only (lg+). Hidden on mobile so
          Three.js bundle never executes on touch devices. */}
      <div className="pointer-events-none absolute inset-0 hidden lg:block">
        {mounted && <HeroScanner scrollRef={ref} />}
      </div>

      {/* Content */}
      <div className="container relative z-10 pb-12 pt-28 md:pt-32">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl lg:max-w-[52%]"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-ink-100 bg-white/80 px-3 py-1 text-[12px] font-medium uppercase tracking-[0.16em] text-ink-500 backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-electric-500 animate-pulseDot" />
            Pune, Maharashtra · Since 2022
          </span>

          <h1 className="mt-5 font-display text-display-xl">
            <span className="text-gradient">Medical equipment</span>
            <br />
            <span className="text-ink-900">
              for hospitals that can&apos;t wait.
            </span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-600 sm:text-lg">
            ARL Enterprises is a Pune-based proprietorship firm specializing in the supply,
            installation, and maintenance of high-quality medical and hospital equipment across India.
            Established with a commitment to excellence, the company deals with reputed
            global brands such as GE, Siemens, Philips, Mindray, Dräger, and others.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 rounded-full bg-ink-900 px-5 py-3 text-sm font-medium text-white transition-all hover:bg-ink-800 active:scale-95"
            >
              Browse All {products.length} Products
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path
                  d="M5 12h14M13 5l7 7-7 7"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
            <Link
              href="/contact"
              className="inline-flex rounded-full border border-ink-200 bg-white/90 px-5 py-3 text-sm font-medium text-ink-700 transition-all hover:border-electric-400 hover:text-electric-600 active:scale-95"
            >
              Get Best Quote
            </Link>
          </div>

          <ul className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-2 text-xs uppercase tracking-[0.14em] text-ink-500">
            <li>GST registered · Proprietorship</li>
            <li>GE · Siemens · Philips · Mindray · Drager · BPL</li>
          </ul>
        </motion.div>

        {/* Stats strip */}
        <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:max-w-[52%]">
          {STATS.map((s) => (
            <div
              key={s.label}
              className="rounded-2xl border border-ink-100 bg-white/80 p-4"
            >
              <p className="font-display text-3xl font-semibold tracking-tight text-ink-900">
                {s.value}
              </p>
              <p className="mt-0.5 text-xs uppercase tracking-[0.13em] text-ink-500">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ParticleField() {
  const N = 30;
  const seed = 1337;
  const rand = (i: number) => {
    const x = Math.sin(seed + i * 91.71) * 43758.5453;
    return x - Math.floor(x);
  };
  const parts = Array.from({ length: N }).map((_, i) => ({
    x: Math.round(rand(i) * 100 * 1000) / 1000,
    y: Math.round(rand(i + N) * 100 * 1000) / 1000,
    s: Math.round((0.6 + rand(i + N * 2) * 1.6) * 1000) / 1000,
    d: Math.round((3 + rand(i + N * 3) * 4) * 1000) / 1000,
  }));

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {parts.map((p, i) => (
        <span
          key={i}
          className="particle-float absolute rounded-full bg-electric-500/40"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.s,
            height: p.s,
            animationDuration: `${p.d}s`,
            animationDelay: `${(i % 6) * 0.15}s`,
          }}
        />
      ))}
    </div>
  );
}

