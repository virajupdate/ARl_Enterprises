"use client";

import { motion } from "framer-motion";

const items = [
  {
    title: "ARL Enterprises — Company profile",
    type: "Profile",
    size: "75 KB",
    href: "/downloads/arl-enterprises-profile.pdf",
    download: "ARL-Enterprises-Profile.pdf",
  },
  {
    title: "ARL Enterprises — Product brochure (16 pages)",
    type: "Brochure",
    size: "8.6 MB",
    href: "/downloads/arl-enterprises-brochure.pdf",
    download: "ARL-Enterprises-Brochure.pdf",
  },
  { title: "Invasive ICU Ventilator brochure", type: "Brochure", size: "On request" },
  { title: "16 Slice CT (Refurbished) datasheet", type: "Datasheet", size: "On request" },
  { title: "Bionet FC700 Fetal Monitor brochure", type: "Brochure", size: "On request" },
  { title: "ResMed Lumis 150 BiPAP guide", type: "Manual", size: "On request" },
  { title: "BPL ECG Machine leaflet", type: "Leaflet", size: "On request" },
];

export function DownloadsGrid() {
  return (
    <section id="downloads" className="container py-24" aria-label="Downloads">
      <header className="mx-auto max-w-2xl text-center">
        <p className="text-xs uppercase tracking-[0.24em] text-electric-500">Downloads</p>
        <h2 className="mt-3 font-display text-display-md">Brochures &amp; datasheets, on request.</h2>
      </header>

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((it, i) => (
          <motion.a
            key={it.title}
            href={it.href ?? "/contact"}
            download={it.download}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.04 }}
            className="glass group relative flex items-start gap-4 rounded-2xl p-5 transition-shadow hover:shadow-glow"
            data-cursor-label={it.href ? "Download" : "Request"}
          >
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-electric-500/10 text-electric-600">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path d="M12 3v12m0 0 5-5m-5 5-5-5M4 21h16" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[12px] uppercase tracking-[0.16em] text-electric-500">{it.type}</p>
              <p className="mt-1 truncate font-medium text-ink-900">{it.title}</p>
              <p className="mt-1 text-xs text-ink-500">{it.size}</p>
            </div>
            <span className="text-ink-400 transition-transform group-hover:translate-x-0.5">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
