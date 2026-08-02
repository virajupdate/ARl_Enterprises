"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

export function LoadingScreen() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    // Dismiss as soon as the document reaches "complete", or at a hard 350 ms
    // cap — whichever is sooner. Previous 1500 ms hard delay was a large
    // perceived-load penalty even after the page was fully interactive.
    let cleared = false;
    const hide = () => {
      if (cleared) return;
      cleared = true;
      setVisible(false);
    };
    if (document.readyState === "complete") {
      // Give the paint one frame so the loader isn't a jarring flash on fast networks.
      requestAnimationFrame(hide);
      return;
    }
    const t = window.setTimeout(hide, 350);
    window.addEventListener("load", hide, { once: true });
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("load", hide);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-white"
          aria-hidden="true"
        >
          <div className="relative flex w-64 items-center justify-center overflow-hidden">
            <svg viewBox="0 0 400 80" className="w-full" fill="none">
              <motion.path
                d="M0 40 L120 40 L140 20 L160 60 L180 10 L200 70 L220 40 L400 40"
                stroke="rgb(28,108,255)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0.6 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
              />
            </svg>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.25 }}
            className="mt-6 flex items-center gap-2 text-sm font-medium tracking-wide text-ink-500"
          >
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-electric-500 animate-pulseDot" />
            ARL Enterprises
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
