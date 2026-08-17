"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const HOVER_SELECTOR = "a, button, [role='button'], [data-cursor]";

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [hovered, setHovered] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.4 });

  useEffect(() => {
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!canHover) return;

    document.documentElement.classList.add("has-custom-cursor");
    setEnabled(true);

    const onMove = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };

    const onOver = (e: Event) => {
      const target = e.target as HTMLElement | null;
      const hoverEl = target?.closest?.(HOVER_SELECTOR) as HTMLElement | null;
      setHovered(!!hoverEl);
      const l = hoverEl?.getAttribute?.("data-cursor-label") ?? null;
      setLabel(l);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver);
    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
    };
  }, [x, y]);

  if (!enabled) return null;

  return (
    <>
      <motion.div
        aria-hidden
        style={{ x: sx, y: sy }}
        className="pointer-events-none fixed left-0 top-0 z-[150] -translate-x-1/2 -translate-y-1/2"
      >
        <motion.div
          animate={{
            scale: hovered ? 1.6 : 1,
            borderColor: hovered ? "rgba(28,108,255,0.9)" : "rgba(28,108,255,0.55)",
            backgroundColor: hovered ? "rgba(28,108,255,0.08)" : "rgba(28,108,255,0)",
          }}
          transition={{ type: "spring", stiffness: 350, damping: 26 }}
          className="h-8 w-8 rounded-full border"
        />
        {label && (
          <span className="absolute left-1/2 top-full mt-3 -translate-x-1/2 whitespace-nowrap rounded-full bg-ink-900 px-2.5 py-1 text-[12px] font-medium tracking-wide text-white shadow-soft">
            {label}
          </span>
        )}
      </motion.div>
      <motion.div
        aria-hidden
        style={{ x, y }}
        className="pointer-events-none fixed left-0 top-0 z-[150] -translate-x-1/2 -translate-y-1/2"
      >
        <div className="h-1.5 w-1.5 rounded-full bg-electric-500" />
      </motion.div>
    </>
  );
}
