"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { departments } from "@/lib/data/departments";
import { getProductByName } from "@/lib/data/products";

export function HospitalMap() {
  const [active, setActive] = useState<string | null>("critical-care");
  const current = departments.find((d) => d.slug === active) ?? null;

  return (
    <section id="hospital-map" className="container py-24" aria-label="Interactive hospital map">
      <header className="mx-auto max-w-2xl text-center">
        <p className="text-xs uppercase tracking-[0.24em] text-electric-500">Explore by department</p>
        <h2 className="mt-3 font-display text-display-md">Browse by where you work, not by SKU.</h2>
        <p className="mt-4 text-ink-600">
          Tap a department to see the equipment we supply and service there.
        </p>
      </header>

      <div className="mt-14 grid gap-8 lg:grid-cols-[1.3fr_1fr]">
        {/* Floor-plan grid — HTML so names are always readable, wrap correctly
            and remain tappable on mobile. 2 columns on phones, 4 on desktop. */}
        <div className="glass relative w-full overflow-hidden rounded-3xl p-3">
          <div aria-hidden className="absolute inset-0 grid-bg opacity-40" />
          <div className="relative grid grid-cols-2 gap-2 sm:grid-cols-4">
            {departments.map((d) => {
              const isActive = d.slug === active;
              return (
                <button
                  key={d.slug}
                  type="button"
                  onClick={() => setActive(d.slug)}
                  aria-pressed={isActive}
                  className={`flex min-h-[104px] flex-col items-center justify-center gap-2.5 rounded-xl border p-3 text-center transition-colors ${
                    isActive
                      ? "border-electric-500 bg-electric-500/10"
                      : "border-ink-100/70 bg-white/50 hover:border-electric-300 hover:bg-white/80"
                  }`}
                >
                  <span className="relative flex h-3.5 w-3.5 items-center justify-center">
                    {isActive && (
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-electric-500/50" />
                    )}
                    <span
                      className={`relative rounded-full ${
                        isActive ? "h-3 w-3 bg-electric-600" : "h-2.5 w-2.5 bg-electric-400"
                      }`}
                    />
                  </span>
                  <span
                    className={`text-[11px] font-medium leading-tight sm:text-xs ${
                      isActive
                        ? "text-electric-700"
                        : "text-ink-700"
                    }`}
                  >
                    {d.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-4">
          <div className="flex flex-wrap gap-2">
            {departments.map((d) => (
              <button
                key={d.slug}
                type="button"
                onClick={() => setActive(d.slug)}
                className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                  active === d.slug
                    ? "border-electric-500 bg-electric-500 text-white"
                    : "border-ink-100 bg-white/70 text-ink-600 hover:border-electric-400 hover:text-electric-600"
                }`}
              >
                {d.name}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {current && (
              <motion.div
                key={current.slug}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35 }}
                className="glass rounded-2xl p-6"
              >
                <p className="text-xs uppercase tracking-[0.18em] text-electric-500">Department</p>
                <h3 className="mt-2 font-display text-2xl font-semibold">{current.name}</h3>
                <p className="mt-3 text-sm text-ink-600">{current.description}</p>
                <ul className="mt-5 grid grid-cols-1 gap-2 text-sm sm:grid-cols-2">
                  {current.equipment.map((e) => {
                    const prod = getProductByName(e);
                    const cls =
                      "flex items-center justify-between gap-2 rounded-lg border border-ink-100 bg-white/60 px-3 py-2 text-ink-800 transition-colors";
                    return prod ? (
                      <li key={e}>
                        <Link
                          href={`/products/${prod.slug}`}
                          className={`${cls} hover:border-electric-400 hover:text-electric-600`}
                        >
                          <span>{e}</span>
                          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden className="shrink-0 text-electric-500">
                            <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </Link>
                      </li>
                    ) : (
                      <li key={e} className={cls}>
                        {e}
                      </li>
                    );
                  })}
                </ul>
                <Link
                  href={`/departments/${current.slug}`}
                  className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-electric-600 hover:underline"
                >
                  Open department
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
                    <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

