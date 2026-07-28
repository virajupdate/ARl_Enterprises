"use client";

import { motion } from "framer-motion";
import { timeline } from "@/lib/data/misc";

export function Timeline() {
  return (
    <section className="container py-24" aria-label="Company timeline">
      <header className="mx-auto max-w-2xl text-center">
        <p className="text-xs uppercase tracking-[0.24em] text-electric-500">Our story</p>
        <h2 className="mt-3 font-display text-display-md">From a Pune proprietorship to a state-wide service network.</h2>
      </header>

      <ol className="relative mx-auto mt-16 max-w-3xl">
        <div aria-hidden className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-electric-500/60 via-ink-200 to-transparent md:left-1/2" />
        {timeline.map((t, i) => (
          <motion.li
            key={t.year}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: i * 0.05 }}
            className="relative mb-10 grid grid-cols-1 gap-4 pl-12 md:grid-cols-2 md:pl-0"
          >
            <span
              className="absolute left-4 top-2 h-2 w-2 -translate-x-1/2 rounded-full bg-electric-500 shadow-glow md:left-1/2"
              aria-hidden
            />
            <div className={i % 2 === 0 ? "md:pr-10 md:text-right" : "md:col-start-2 md:pl-10"}>
              <p className="font-mono text-xs text-electric-500">{t.year}</p>
              <h3 className="mt-1 font-display text-xl font-semibold">{t.title}</h3>
              <p className="mt-2 text-sm text-ink-600">{t.body}</p>
            </div>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}
