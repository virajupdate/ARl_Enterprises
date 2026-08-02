"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { forwardRef, type ButtonHTMLAttributes, type ReactNode, useRef } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost";

// framer-motion re-defines animation/drag DOM handlers, which collide with
// React's synthetic-event signatures. Omit them from the base props.
type ButtonBase = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  | "onAnimationStart"
  | "onAnimationEnd"
  | "onAnimationIteration"
  | "onDragStart"
  | "onDragEnd"
  | "onDrag"
>;

type Props = ButtonBase & {
  variant?: Variant;
  children: ReactNode;
  strength?: number;
  as?: "button" | "a";
  href?: string;
};

const styles: Record<Variant, string> = {
  primary:
    "bg-ink-900 text-white hover:bg-ink-800 shadow-soft",
  secondary:
    "bg-white text-ink-900 border border-ink-100 hover:border-electric-400 hover:text-electric-600",
  ghost:
    "bg-transparent text-ink-700 hover:text-electric-600",
};

export const MagneticButton = forwardRef<HTMLButtonElement, Props>(function MagneticButton(
  { variant = "primary", children, className, strength = 18, as = "button", href, ...rest },
  _forwardedRef
) {
  const ref = useRef<HTMLButtonElement | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 22, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 260, damping: 22, mass: 0.5 });

  const onMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    x.set((relX / rect.width) * strength);
    y.set((relY / rect.height) * strength);
  };

  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  const commonClass = cn(
    "group inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium tracking-tight transition-colors will-change-transform",
    styles[variant],
    className
  );

  if (as === "a" && href) {
    return (
      <motion.a
        href={href}
        style={{ x: sx, y: sy }}
        onPointerMove={onMove as unknown as React.PointerEventHandler<HTMLAnchorElement>}
        onPointerLeave={onLeave}
        className={commonClass}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      ref={ref}
      style={{ x: sx, y: sy }}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={commonClass}
      {...rest}
    >
      {children}
    </motion.button>
  );
});
