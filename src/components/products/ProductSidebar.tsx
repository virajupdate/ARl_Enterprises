"use client";

import { useEffect, useMemo, useState } from "react";
import type { Product } from "@/lib/data/products";
import { cn } from "@/lib/utils";

export function ProductSidebar({ products }: { products: Product[] }) {
  const grouped = useMemo(() => {
    const map = new Map<Product["category"], Product[]>();
    for (const p of products) {
      const list = map.get(p.category);
      if (list) list.push(p);
      else map.set(p.category, [p]);
    }
    return Array.from(map.entries());
  }, [products]);

  const [activeSlug, setActiveSlug] = useState<string | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActiveSlug(visible[0].target.id.replace("product-", ""));
      },
      { rootMargin: "-120px 0px -60% 0px", threshold: 0 }
    );

    for (const p of products) {
      const el = document.getElementById(`product-${p.slug}`);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [products]);

  function scrollTo(slug: string) {
    const el = document.getElementById(`product-${slug}`);
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.scrollY - 100;
    window.scrollTo({ top: y, behavior: "smooth" });
  }

  return (
    <nav
      aria-label="All products"
      className="rounded-2xl border border-ink-100 bg-white/60 p-4"
    >
      <p className="px-2 text-[12px] font-semibold uppercase tracking-[0.18em] text-electric-500">
        All products
      </p>
      <p className="mt-1 px-2 text-xs text-ink-500">
        {products.length} items · jump to any product
      </p>

      <div className="mt-3 max-h-[calc(100vh-9rem)] space-y-4 overflow-y-auto pr-1">
        {grouped.map(([category, items]) => (
          <div key={category}>
            <p className="px-2 text-[12px] font-medium uppercase tracking-[0.14em] text-ink-400">
              {category}
            </p>
            <ul className="mt-1 space-y-0.5">
              {items.map((p) => (
                <li key={p.slug}>
                  <button
                    type="button"
                    onClick={() => scrollTo(p.slug)}
                    className={cn(
                      "block w-full rounded-lg px-2 py-1.5 text-left text-sm transition-colors",
                      activeSlug === p.slug
                        ? "bg-electric-500/10 font-medium text-electric-600"
                        : "text-ink-600 hover:bg-ink-100/70"
                    )}
                  >
                    {p.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </nav>
  );
}
