"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { trust } from "@/lib/data/misc";

export function TrustGrid() {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <section className="container py-24" aria-label="Trusted by leading hospitals">
      <header className="mx-auto max-w-2xl text-center">
        <p className="text-xs uppercase tracking-[0.24em] text-electric-500">Trusted by clinicians</p>
        <h2 className="mt-3 font-display text-display-md">Installed across Maharashtra.</h2>
      </header>

      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {trust.map((t, i) => (
          <motion.button
            key={t.hospital}
            type="button"
            onClick={() => setOpen(open === t.hospital ? null : t.hospital)}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.04 }}
            className="group glass relative overflow-hidden rounded-2xl p-6 text-left transition-shadow hover:shadow-glow"
            data-cursor-label="Case study"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-electric-500">{t.location}</p>
                <h3 className="mt-2 font-display text-xl font-semibold">{t.hospital}</h3>
              </div>
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ink-100 text-ink-600 transition-transform group-hover:translate-x-0.5">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </div>
            <p className="mt-6 text-sm text-ink-600">{t.equipment}</p>

            {open === t.hospital && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                transition={{ duration: 0.35 }}
                className="mt-6 overflow-hidden rounded-xl border border-ink-100 bg-white/70 p-4 text-xs text-ink-600"
              >
                Supply, on-site installation, operator training and follow-up service — handled by our engineer
                in {t.location}. Reference customer names available on request.
              </motion.div>
            )}
          </motion.button>
        ))}
      </div>
    </section>
  );
}
