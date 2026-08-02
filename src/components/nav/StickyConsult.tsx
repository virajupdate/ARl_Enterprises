"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

export function StickyConsult() {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    let ticking = false;
    const check = () => {
      setVisible(window.scrollY > 500);
      ticking = false;
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (dismissed) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="fixed inset-x-0 bottom-4 z-[80] flex justify-center px-4 print:hidden"
        >
          <div className="glass flex items-center gap-3 rounded-full py-2 pl-4 pr-2 shadow-glass">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-electric-500 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-electric-500" />
            </span>
            <p className="text-xs font-medium text-ink-800 sm:text-sm">
              Need a quote or a demo?
            </p>
            <Link
              href="/contact"
              className="rounded-full bg-ink-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-ink-800"
            >
              Get in touch
            </Link>
            <button
              type="button"
              onClick={() => setDismissed(true)}
              className="inline-flex h-7 w-7 items-center justify-center rounded-full text-ink-500 hover:bg-white/60"
              aria-label="Dismiss"
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
