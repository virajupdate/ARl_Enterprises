"use client";

import Image from "next/image";
import { useState } from "react";
import type { Product } from "@/lib/data/products";
import { productImageMap } from "@/lib/data/product-image-map-generated";

/**
 * Per-category product visual.
 *
 * Resolution order for the photo:
 *   1. `product.image` if explicitly set in products.ts (manual override)
 *   2. `productImageMap[product.slug]` — a static map generated at build
 *      time by scripts/generate-product-image-map.mjs, which scans
 *      public/product-images once and records each file's real extension.
 *      This is resolved BEFORE the page ever renders, so the same src
 *      string is used on the server and the client — no client-side
 *      extension guessing, which is what caused hydration mismatches.
 *   3. Falls back to a clean, category-specific line illustration in the
 *      product's accent colour — so every product has a distinct visual
 *      even before/without a real photo.
 */
export function ProductVisual({
  product,
  className,
  priority = false,
}: {
  product: Product;
  className?: string;
  priority?: boolean;
}) {
  const [photoFailed, setPhotoFailed] = useState(false);

  const src = product.image ?? productImageMap[product.slug];

  if (src && !photoFailed) {
    return (
      <Image
        src={src}
        alt={product.name}
        fill
        sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 400px"
        className={className ?? "object-cover"}
        priority={priority}
        onError={() => setPhotoFailed(true)}
      />
    );
  }

  const { accent, tint } = product.hero;
  const gid = `pv-${product.slug}`;

  return (
    <svg
      viewBox="0 0 320 320"
      className={className ?? "h-full w-full"}
      role="img"
      aria-label={`${product.category} illustration`}
    >
      <defs>
        <linearGradient id={`${gid}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={tint} />
          <stop offset="100%" stopColor="transparent" />
        </linearGradient>
      </defs>

      <rect x="16" y="16" width="288" height="288" rx="40" fill={`url(#${gid}-bg)`} />
      <rect
        x="16"
        y="16"
        width="288"
        height="288"
        rx="40"
        fill="none"
        stroke={accent}
        strokeOpacity="0.18"
        strokeWidth="2"
      />

      <g
        fill="none"
        stroke={accent}
        strokeWidth="9"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {glyph(product.category, accent)}
      </g>
    </svg>
  );
}

function glyph(category: Product["category"], accent: string) {
  switch (category) {
    case "Critical Care":
      return (
        <>
          <rect x="70" y="86" width="180" height="118" rx="14" />
          <polyline points="88,150 120,150 134,118 152,186 168,138 182,150 232,150" />
          <line x1="160" y1="204" x2="160" y2="236" />
          <line x1="126" y1="236" x2="194" y2="236" />
        </>
      );
    case "Radiology":
      return (
        <>
          <circle cx="160" cy="150" r="92" />
          <circle cx="160" cy="150" r="44" />
          <line x1="40" y1="238" x2="280" y2="238" />
          <rect x="120" y="224" width="80" height="14" rx="6" fill={accent} stroke="none" />
        </>
      );
    case "Cardiology":
      return (
        <>
          <path d="M160 214C104 176 84 130 112 104c18-17 40-9 48 8 8-17 30-25 48-8 28 26 8 72-48 110Z" />
          <polyline points="60,150 110,150 128,120 146,182 162,150 260,150" />
        </>
      );
    case "Respiratory":
      return (
        <>
          <line x1="160" y1="66" x2="160" y2="118" />
          <path d="M160 118c-6 30-6 44-30 60-30 20-46 8-46-26 0-30 12-52 34-58 24-6 42 6 42 24Z" />
          <path d="M160 118c6 30 6 44 30 60 30 20 46 8 46-26 0-30-12-52-34-58-24-6-42 6-42 24Z" />
        </>
      );
    case "Operation Theater":
      return (
        <>
          <line x1="160" y1="40" x2="160" y2="96" />
          <ellipse cx="160" cy="150" rx="98" ry="60" />
          <circle cx="128" cy="140" r="15" fill={accent} stroke="none" />
          <circle cx="168" cy="132" r="15" fill={accent} stroke="none" />
          <circle cx="192" cy="164" r="15" fill={accent} stroke="none" />
          <circle cx="140" cy="176" r="15" fill={accent} stroke="none" />
        </>
      );
    case "Maternity":
      return (
        <>
          <circle cx="160" cy="164" r="88" />
          <circle cx="160" cy="120" r="22" fill={accent} stroke="none" />
          <polyline points="96,196 132,196 146,172 162,214 176,184 190,196 224,196" />
        </>
      );
    case "Neonatology":
      return (
        <>
          <path d="M64 176c0-46 44-78 96-78s96 32 96 78" />
          <line x1="52" y1="176" x2="268" y2="176" />
          <rect x="72" y="176" width="176" height="60" rx="12" />
          <circle cx="160" cy="146" r="16" fill={accent} stroke="none" />
          <line x1="96" y1="236" x2="96" y2="258" />
          <line x1="224" y1="236" x2="224" y2="258" />
        </>
      );
    case "Endoscopy":
      return (
        <>
          <rect x="120" y="52" width="80" height="52" rx="12" />
          <path d="M160 104c0 40 60 40 60 92 0 34-28 60-62 60s-58-22-58-52" />
          <circle cx="100" cy="204" r="14" fill={accent} stroke="none" />
        </>
      );
    case "Sterilisation":
      return (
        <>
          <path d="M120 60c-8 12 8 20 0 32M160 56c-8 12 8 20 0 32M200 60c-8 12 8 20 0 32" strokeWidth="7" />
          <rect x="76" y="112" width="168" height="128" rx="20" />
          <circle cx="160" cy="176" r="40" />
          <line x1="160" y1="152" x2="160" y2="176" />
        </>
      );
    case "Urology":
      return (
        <>
          <rect x="86" y="96" width="148" height="128" rx="16" />
          <path d="M160 120c22 26 34 44 34 62a34 34 0 1 1-68 0c0-18 12-36 34-62Z" fill={accent} stroke="none" />
        </>
      );
    case "Nephrology":
      return (
        <>
          <rect x="80" y="76" width="120" height="168" rx="16" />
          <path d="M200 120c40 0 40 40 0 40s-40 40 0 40" />
          <path d="M244 116c14 16 22 28 22 40a22 22 0 1 1-44 0c0-12 8-24 22-40Z" fill={accent} stroke="none" />
          <line x1="104" y1="112" x2="176" y2="112" strokeWidth="7" />
          <line x1="104" y1="140" x2="176" y2="140" strokeWidth="7" />
        </>
      );
    case "Mobility":
      return (
        <>
          <circle cx="132" cy="196" r="60" />
          <circle cx="132" cy="196" r="10" fill={accent} stroke="none" />
          <circle cx="236" cy="228" r="22" />
          <path d="M96 108h44l26 74h58" />
          <line x1="166" y1="182" x2="150" y2="132" />
          <path d="M118 108c0-8 6-14 14-14" />
        </>
      );
    default:
      return (
        <>
          <circle cx="160" cy="150" r="82" strokeOpacity="0.5" />
          <circle cx="160" cy="150" r="46" fill={accent} fillOpacity="0.12" stroke="none" />
          <circle cx="160" cy="150" r="16" fill={accent} stroke="none" />
        </>
      );
  }
}
