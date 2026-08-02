"use client";

import { useMemo, useState } from "react";
import { products } from "@/lib/data/products";

export function CompareTool() {
  const [a, setA] = useState(products[0]!.slug);
  const [b, setB] = useState(products[1]!.slug);
  const pa = useMemo(() => products.find((p) => p.slug === a)!, [a]);
  const pb = useMemo(() => products.find((p) => p.slug === b)!, [b]);

  const rows = useMemo(() => {
    const labels = new Set<string>();
    for (const s of pa.specs) labels.add(s.label);
    for (const s of pb.specs) labels.add(s.label);
    return Array.from(labels).map((label) => ({
      label,
      a: pa.specs.find((s) => s.label === label)?.value ?? "—",
      b: pb.specs.find((s) => s.label === label)?.value ?? "—",
    }));
  }, [pa, pb]);

  return (
    <section className="container py-24" aria-label="Equipment comparison">
      <header className="mx-auto max-w-2xl text-center">
        <p className="text-xs uppercase tracking-[0.24em] text-electric-500">Compare</p>
        <h2 className="mt-3 font-display text-display-md">Side by side, spec by spec.</h2>
      </header>

      <div className="glass mt-12 overflow-hidden rounded-3xl">
        <div className="grid grid-cols-2 border-b border-ink-100 p-4 md:p-6">
          <PickerColumn label="Product A" value={a} onChange={setA} />
          <PickerColumn label="Product B" value={b} onChange={setB} />
        </div>

        <div className="divide-y divide-ink-100">
          {rows.map((row) => (
            <div key={row.label} className="grid grid-cols-[1fr_1.2fr_1.2fr] items-center gap-4 px-4 py-3 md:px-6">
              <p className="text-xs uppercase tracking-[0.14em] text-ink-500">{row.label}</p>
              <p className="text-sm">{row.a}</p>
              <p className="text-sm">{row.b}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PickerColumn({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <label className="flex items-center gap-3">
      <span className="text-xs uppercase tracking-[0.16em] text-ink-500">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="flex-1 rounded-full border border-ink-100 bg-white/80 px-3 py-2 text-sm font-medium text-ink-900 focus:outline-none focus:ring-2 focus:ring-electric-500"
      >
        {products.map((p) => (
          <option key={p.slug} value={p.slug}>
            {p.name}
          </option>
        ))}
      </select>
    </label>
  );
}
