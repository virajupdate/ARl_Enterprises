"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { products } from "@/lib/data/products";
import { departments } from "@/lib/data/departments";

type Item = { title: string; sub: string; href: string; group: string };

const catalog: Item[] = [
  ...products.map((p) => ({ title: p.name, sub: p.tagline, href: `/products/${p.slug}`, group: "Products" })),
  ...departments.map((d) => ({ title: d.name, sub: d.short, href: `/departments/${d.slug}`, group: "Departments" })),
  { title: "AI Product Finder", sub: "Answer 4 questions for a shortlist", href: "/#finder", group: "Tools" },
  { title: "Compare equipment", sub: "Side-by-side specs", href: "/products#compare", group: "Tools" },
  { title: "Downloads", sub: "Catalogs, manuals, certificates", href: "/resources#downloads", group: "Resources" },
  { title: "Contact", sub: "Talk to an expert", href: "/contact", group: "Support" },
];

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [i, setI] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "/" && !isTypingIntoField(e.target)) {
        e.preventDefault();
        setOpen(true);
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(true);
      }
      if (e.key === "Escape") setOpen(false);
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("arl:open-search", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("arl:open-search", onOpen);
    };
  }, []);

  useEffect(() => {
    if (open) window.setTimeout(() => inputRef.current?.focus(), 50);
    else {
      setQ("");
      setI(0);
    }
  }, [open]);

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return catalog;
    return catalog.filter((c) => `${c.title} ${c.sub} ${c.group}`.toLowerCase().includes(term));
  }, [q]);

  useEffect(() => {
    if (i >= filtered.length) setI(0);
  }, [i, filtered.length]);

  const go = (href: string) => {
    setOpen(false);
    window.location.href = href;
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="palette"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-[180] flex items-start justify-center bg-ink-950/60 p-4 pt-24 backdrop-blur-md"
          onClick={() => setOpen(false)}
        >
          <motion.div
            initial={{ y: -12, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: -8, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass w-full max-w-2xl overflow-hidden rounded-2xl"
            role="dialog"
            aria-modal="true"
            aria-label="Search"
          >
            <div className="flex items-center gap-3 border-b border-ink-100 px-4 py-3">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden className="text-ink-500">
                <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
                <path d="m20 20-3.5-3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <input
                ref={inputRef}
                value={q}
                onChange={(e) => setQ(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown") {
                    e.preventDefault();
                    setI((n) => Math.min(filtered.length - 1, n + 1));
                  } else if (e.key === "ArrowUp") {
                    e.preventDefault();
                    setI((n) => Math.max(0, n - 1));
                  } else if (e.key === "Enter" && filtered[i]) {
                    e.preventDefault();
                    go(filtered[i]!.href);
                  }
                }}
                placeholder="Search ventilator, CT, ECG, BiPAP, departments…"
                className="flex-1 bg-transparent text-base outline-none placeholder:text-ink-400"
                autoComplete="off"
                spellCheck={false}
              />
              <kbd className="rounded border border-ink-200 bg-white px-1.5 py-0.5 text-[11px] font-medium text-ink-500">Esc</kbd>
            </div>

            <ul className="max-h-[50vh] overflow-y-auto p-2">
              {filtered.length === 0 && (
                <li className="px-4 py-8 text-center text-sm text-ink-500">No results.</li>
              )}
              {filtered.map((item, idx) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onMouseEnter={() => setI(idx)}
                    onClick={() => setOpen(false)}
                    className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-sm ${
                      idx === i
                        ? "bg-electric-500/10 text-ink-900"
                        : "text-ink-700 hover:bg-white/60"
                    }`}
                  >
                    <span>
                      <span className="font-medium">{item.title}</span>
                      <span className="ml-2 text-xs text-ink-500">{item.sub}</span>
                    </span>
                    <span className="text-[12px] uppercase tracking-[0.14em] text-electric-500">
                      {item.group}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function isTypingIntoField(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return tag === "INPUT" || tag === "TEXTAREA" || target.isContentEditable;
}
