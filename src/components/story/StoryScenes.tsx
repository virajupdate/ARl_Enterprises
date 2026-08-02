"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export function StoryScenes() {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref as React.RefObject<HTMLElement>,
    offset: ["start start", "end end"],
  });

  // Scene 1: hospital powering on
  const darkness = useTransform(scrollYProgress, (v) => Math.max(0, 1 - Math.max(0, (v - 0) / 0.18)));
  const heartbeat = useTransform(scrollYProgress, (v) => Math.max(0, Math.min(1, (v - 0.12) / 0.15)));
  const line1 = useTransform(scrollYProgress, (v) => Math.max(0, Math.min(1, (v - 0.2) / 0.1)));

  // Scene 2: rotating CT — highlight parts
  const scannerAppear = useTransform(scrollYProgress, (v) => Math.max(0, Math.min(1, (v - 0.32) / 0.1)));
  const scannerRotate = useTransform(scrollYProgress, [0.32, 0.7], [-15, 25]);
  const detector = useTransform(scrollYProgress, (v) => Math.max(0, Math.min(1, (v - 0.4) / 0.08)));
  const aiSw = useTransform(scrollYProgress, (v) => Math.max(0, Math.min(1, (v - 0.48) / 0.08)));
  const cooling = useTransform(scrollYProgress, (v) => Math.max(0, Math.min(1, (v - 0.56) / 0.08)));
  const speed = useTransform(scrollYProgress, (v) => Math.max(0, Math.min(1, (v - 0.64) / 0.08)));

  // Scene 3: stats
  const statsAppear = useTransform(scrollYProgress, (v) => Math.max(0, Math.min(1, (v - 0.78) / 0.12)));

  return (
    <section
      id="story"
      ref={ref}
      className="relative h-[400vh] w-full"
      aria-label="Scroll-driven story: from darkness to precision"
    >
      <div className="sticky top-0 flex h-dvh w-full items-center overflow-hidden bg-white">
        {/* Fade-in darkness overlay for scene 1 */}
        <motion.div
          aria-hidden
          style={{ opacity: darkness }}
          className="absolute inset-0 bg-ink-950"
        />

        <div className="container relative z-10 grid gap-16">
          {/* SCENE 1 */}
          <motion.div
            style={{ opacity: heartbeat }}
            className="mx-auto max-w-3xl text-center"
          >
            <p className="text-xs uppercase tracking-[0.24em] text-electric-500">Scene 01 · Powering on</p>
            <div className="mx-auto mt-8 h-16 w-full max-w-xl">
              <svg viewBox="0 0 400 60" className="h-full w-full">
                <motion.path
                  d="M0 30 L110 30 L130 12 L150 48 L170 6 L190 54 L210 30 L400 30"
                  stroke="rgb(28,108,255)"
                  strokeWidth="1.6"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ pathLength: line1 }}
                />
              </svg>
            </div>
            <h2 className="mt-6 font-display text-display-md text-ink-900">
              Every hospital breath, every heartbeat,
              <br />
              <span className="text-electric-500">supported by dependable equipment.</span>
            </h2>
          </motion.div>

          {/* SCENE 2 — inline SVG CT scanner with highlights */}
          <motion.div
            style={{ opacity: scannerAppear }}
            className="grid items-center gap-10 lg:grid-cols-[1.1fr_1fr]"
          >
            <motion.div style={{ rotate: scannerRotate }} className="relative mx-auto aspect-square w-full max-w-md">
              <svg viewBox="-100 -100 200 200" className="h-full w-full">
                <defs>
                  <radialGradient id="core" cx="0.5" cy="0.5" r="0.5">
                    <stop offset="0%" stopColor="#3e86ff" stopOpacity="0.55" />
                    <stop offset="100%" stopColor="#3e86ff" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <circle r="86" fill="none" stroke="rgba(28,108,255,0.15)" strokeWidth="1" />
                <circle r="70" fill="none" stroke="rgba(28,108,255,0.35)" strokeWidth="1.5" />
                <circle r="60" fill="url(#core)" />
                <motion.circle r="46" fill="none" stroke="#1c6cff" strokeWidth="2" strokeDasharray="6 6" style={{ opacity: detector }} />
                <motion.circle r="34" fill="none" stroke="#3e86ff" strokeWidth="1.5" style={{ opacity: aiSw }} />
                <motion.circle r="22" fill="none" stroke="#6ea6ff" strokeWidth="1" style={{ opacity: cooling }} />
                <motion.circle r="10" fill="#3e86ff" style={{ opacity: speed }} />
              </svg>
            </motion.div>

            <div className="grid gap-4">
              <p className="text-xs uppercase tracking-[0.24em] text-electric-500">Scene 02 · Inside a CT scanner</p>
              <ul className="grid gap-3">
                <ScannerPart label="Detector" desc="16-slice detector array (refurbished units)" progress={detector} />
                <ScannerPart label="Console" desc="Operator workstation & reporting" progress={aiSw} />
                <ScannerPart label="Cooling" desc="Air / water gantry cooling loop" progress={cooling} />
                <ScannerPart label="Installation" desc="Site prep · install · operator training" progress={speed} />
              </ul>
            </div>
          </motion.div>

          {/* SCENE 3 — big stats */}
          <motion.div style={{ opacity: statsAppear }} className="grid grid-cols-2 gap-6 md:grid-cols-4">
            <BigNumber value={13} suffix="+" label="Product categories" progress={statsAppear} />
            <BigNumber value={68} suffix="%" label="Call response rate" progress={statsAppear} />
            <BigNumber value={8} suffix="+" label="Districts served" progress={statsAppear} />
            <BigNumber value={10} suffix="+" label="Trusted OEM brands" progress={statsAppear} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ScannerPart({
  label,
  desc,
  progress,
}: {
  label: string;
  desc: string;
  progress: import("framer-motion").MotionValue<number>;
}) {
  const width = useTransform(progress, (v) => `${Math.round(v * 100)}%`);
  return (
    <li className="rounded-2xl border border-ink-100 bg-white/60 p-4 backdrop-blur">
      <div className="flex items-baseline justify-between">
        <p className="font-display text-lg font-semibold text-ink-900">{label}</p>
        <p className="text-xs text-ink-500">{desc}</p>
      </div>
      <div className="mt-3 h-1 overflow-hidden rounded-full bg-ink-100">
        <motion.div style={{ width }} className="h-full rounded-full bg-electric-500" />
      </div>
    </li>
  );
}

function BigNumber({
  value,
  suffix,
  label,
  progress,
}: {
  value: number;
  suffix?: string;
  label: string;
  progress: import("framer-motion").MotionValue<number>;
}) {
  const n = useTransform(progress, (v) => Math.round(v * value).toLocaleString());
  return (
    <div className="rounded-2xl border border-ink-100 bg-white/60 p-5 backdrop-blur">
      <motion.p className="font-display text-4xl font-semibold tracking-tight text-ink-900 sm:text-5xl">
        <motion.span>{n}</motion.span>
        {suffix}
      </motion.p>
      <p className="mt-2 text-xs uppercase tracking-[0.16em] text-ink-500">{label}</p>
    </div>
  );
}
