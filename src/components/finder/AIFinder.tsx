"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useMemo, useState } from "react";
import { products, type Product } from "@/lib/data/products";

type Answers = {
  size?: "small" | "medium" | "large";
  budget?: "starter" | "growth" | "enterprise";
  department?: string;
  usage?: "occasional" | "daily" | "24-7";
};

export function AIFinder() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});

  const questions = [
    {
      key: "size" as const,
      q: "What size is your facility?",
      options: [
        { v: "small", label: "Clinic / ≤ 30 beds" },
        { v: "medium", label: "30 – 150 beds" },
        { v: "large", label: "150+ beds" },
      ],
    },
    {
      key: "budget" as const,
      q: "What’s the budget?",
      options: [
        { v: "starter", label: "Value / refurbished" },
        { v: "growth", label: "Mid-range OEM" },
        { v: "enterprise", label: "Premium OEM" },
      ],
    },
    {
      key: "department" as const,
      q: "Which department?",
      options: [
        { v: "Critical Care", label: "Critical Care" },
        { v: "Radiology", label: "Radiology" },
        { v: "Cardiology", label: "Cardiology" },
        { v: "Respiratory", label: "Respiratory" },
        { v: "Operation Theater", label: "Operation Theater" },
        { v: "Maternity", label: "Maternity" },
        { v: "Neonatology", label: "NICU" },
        { v: "Endoscopy", label: "Endoscopy" },
        { v: "Nephrology", label: "Nephrology" },
        { v: "Sterilisation", label: "Sterilisation" },
        { v: "Urology", label: "Urology" },
        { v: "Mobility", label: "Mobility" },
        { v: "Physiotherapy", label: "Physiotherapy" },
        { v: "Ward & OPD", label: "Ward & OPD" },
      ],
    },
    {
      key: "usage" as const,
      q: "How intensive is the usage?",
      options: [
        { v: "occasional", label: "Occasional" },
        { v: "daily", label: "Daily" },
        { v: "24-7", label: "24/7" },
      ],
    },
  ];

  const recommendations = useMemo<Product[]>(() => {
    if (step < questions.length) return [];
    const pool = products.filter((p) => (answers.department ? p.category === answers.department : true));
    return pool.slice(0, 3);
  }, [answers, step, questions.length]);

  const cur = questions[step];
  const done = step >= questions.length;

  return (
    <section id="finder" className="container py-24" aria-label="AI equipment finder">
      <header className="mx-auto max-w-2xl text-center">
        <p className="text-xs uppercase tracking-[0.24em] text-electric-500">Equipment finder</p>
        <h2 className="mt-3 font-display text-display-md">Four questions. One shortlist.</h2>
        <p className="mt-4 text-ink-600">
          Tell us about your facility and we’ll narrow the catalogue down to what actually fits.
        </p>
      </header>

      <div className="glass mx-auto mt-12 max-w-3xl rounded-3xl p-6 md:p-10">
        {!done ? (
          <motion.div key={cur.key} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
            <p className="text-xs uppercase tracking-[0.18em] text-electric-500">
              Step {step + 1} of {questions.length}
            </p>
            <h3 className="mt-3 font-display text-2xl font-semibold">{cur.q}</h3>
            <div className="mt-6 flex flex-wrap gap-2">
              {cur.options.map((o) => (
                <button
                  key={o.v}
                  type="button"
                  onClick={() => {
                    setAnswers((a) => ({ ...a, [cur.key]: o.v as never }));
                    setStep((s) => s + 1);
                  }}
                  className="rounded-full border border-ink-100 bg-white/70 px-4 py-2 text-sm text-ink-800 transition-colors hover:border-electric-400 hover:text-electric-600"
                >
                  {o.label}
                </button>
              ))}
            </div>
            <div className="mt-8 flex items-center justify-between text-xs text-ink-500">
              <button
                type="button"
                onClick={() => setStep((s) => Math.max(0, s - 1))}
                disabled={step === 0}
                className="disabled:opacity-40"
              >
                ← Back
              </button>
              <div className="h-1 flex-1 mx-4 rounded-full bg-ink-100">
                <div
                  className="h-full rounded-full bg-electric-500 transition-all"
                  style={{ width: `${((step + 1) / questions.length) * 100}%` }}
                />
              </div>
              <span>
                {step + 1}/{questions.length}
              </span>
            </div>
          </motion.div>
        ) : (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
            <p className="text-xs uppercase tracking-[0.18em] text-electric-500">Recommended for you</p>
            <h3 className="mt-3 font-display text-2xl font-semibold">Your shortlist</h3>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {recommendations.length === 0 ? (
                <p className="text-sm text-ink-600">No matches — try widening the department.</p>
              ) : (
                recommendations.map((p) => (
                  <a
                    key={p.slug}
                    href={`/products/${p.slug}`}
                    className="rounded-2xl border border-ink-100 bg-white/70 p-4 transition-shadow hover:shadow-glow"
                  >
                    <p className="text-[12px] uppercase tracking-[0.16em] text-electric-500">{p.category}</p>
                    <p className="mt-1 font-display text-lg font-semibold">{p.name}</p>
                    <p className="mt-1 text-xs text-ink-600">{p.tagline}</p>
                  </a>
                ))
              )}
            </div>
            <div className="mt-8 flex items-center justify-between">
              <button
                type="button"
                onClick={() => {
                  setAnswers({});
                  setStep(0);
                }}
                className="text-sm text-ink-500 hover:text-electric-600"
              >
                Start over
              </button>
              <Link href="/contact" className="rounded-full bg-ink-900 px-4 py-2 text-sm font-medium text-white">
                Get best quote
              </Link>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
