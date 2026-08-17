import dynamic from "next/dynamic";
import Link from "next/link";
import { Hero } from "@/components/hero/Hero";
import { ProductCard } from "@/components/products/ProductCard";
import { HospitalMap } from "@/components/departments/HospitalMap";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { CompanyPillars } from "@/components/company/CompanyPillars";
import { products, sortByPriceDesc } from "@/lib/data/products";

// Below-the-fold interactive widgets — code-split so they don't ship in the
// initial JS bundle. SSR stays on so their HTML is still streamed for SEO.
const TrustGrid = dynamic(() => import("@/components/trust/TrustGrid").then((m) => m.TrustGrid));
const AIFinder = dynamic(() => import("@/components/finder/AIFinder").then((m) => m.AIFinder));
// const CompareTool = dynamic(() => import("@/components/compare/CompareTool").then((m) => m.CompareTool));

export default function HomePage() {
  const featured = sortByPriceDesc(products).slice(0, 8);
  return (
    <>
      <Hero />

      <CompanyPillars />

      <section className="cv-auto container py-4" aria-label="Products">
        <SectionHeader
          eyebrow="Catalogue"
          title="What we supply"
          description="A sample of the equipment we wholesale and service — see the full catalogue for specs, pricing and departments."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((p, i) => (
            <ProductCard key={p.slug} product={p} index={i} />
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 rounded-full border border-ink-200 bg-white px-6 py-2.5 text-sm font-medium text-ink-700 transition-all hover:border-electric-400 hover:text-electric-600"
          >
            View all products
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>
      </section>

      <div className="cv-auto"><HospitalMap /></div>
      <div className="cv-auto"><TrustGrid /></div>
      <div className="cv-auto"><AIFinder /></div>
      {/* <div className="cv-auto"><CompareTool /></div> */}
    </>
  );
}
