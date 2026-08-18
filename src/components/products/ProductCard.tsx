"use client";

import Link from "next/link";
import type { Product } from "@/lib/data/products";
import { GlassCard } from "@/components/ui/GlassCard";
import { ContactActions } from "@/components/products/ContactActions";
import { ProductVisual } from "@/components/products/ProductVisual";

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  return (
    <div
      className="group relative animate-card-in"
      style={{ animationDelay: `${index * 0.05}s` }}
      data-cursor-label="View"
    >
      <GlassCard className="relative flex h-full min-h-[420px] flex-col p-5 transition-shadow duration-200 hover:shadow-glow">
        {/* accent glow — desktop only (expensive filter) */}
        <div
          aria-hidden
          className="pointer-events-none absolute -right-16 -top-16 hidden h-64 w-64 rounded-full blur-3xl opacity-40 transition-opacity duration-300 group-hover:opacity-70 md:block"
          style={{ background: product.hero.tint }}
        />

        {/* Clickable area → product detail */}
        <Link href={`/products/${product.slug}`} className="block flex-1 active:scale-[0.99]">
          {/* visual */}
          <div className="relative mx-auto mt-2 flex aspect-square w-full max-w-[200px] items-center justify-center overflow-hidden rounded-2xl">
            <ProductVisual
              product={product}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
            />
          </div>

          <div className="mt-4">
            <p className="text-[12px] uppercase tracking-[0.18em] text-electric-500">{product.category}</p>
            <p className="mt-0.5 text-[12px] font-medium text-ink-500">{product.brand}</p>
            <h3 className="mt-1.5 font-display text-lg font-semibold text-ink-900">{product.name}</h3>
            <p className="mt-1.5 line-clamp-2 text-sm text-ink-600">{product.tagline}</p>

            <ul className="mt-3 flex flex-wrap gap-1.5">
              {product.highlights.slice(0, 3).map((h) => (
                <li
                  key={h}
                  className="rounded-full border border-ink-100 bg-white/70 px-2 py-0.5 text-[12px] text-ink-600"
                >
                  {h}
                </li>
              ))}
            </ul>

            {/* Price */}
            <div className="mt-4">
              {product.price ? (
                <>
                  <p className="text-[12px] uppercase tracking-[0.14em] text-ink-400">Price / piece</p>
                  <p className="font-display text-lg font-semibold text-ink-900">{product.price}</p>
                </>
              ) : (
                <p className="text-sm font-medium text-electric-600">Get Best Quote</p>
              )}
            </div>
          </div>
        </Link>

        {/* Contact actions — outside the Link so taps don't navigate */}
        <div className="mt-4 border-t border-ink-100 pt-4">
          <ContactActions productName={product.name} price={product.price} size="sm" />
        </div>
      </GlassCard>
    </div>
  );
}



