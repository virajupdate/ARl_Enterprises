import type { Metadata } from "next";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ProductCard } from "@/components/products/ProductCard";
import { ProductSidebar } from "@/components/products/ProductSidebar";
// import { CompareTool } from "@/components/compare/CompareTool";
import { products, sortByPriceDesc } from "@/lib/data/products";

export const metadata: Metadata = {
  title: "Products",
  description: "Medical equipment from ARL Enterprises — ventilators, CT & C-Arm, ECG, BiPAP, monitors, syringe pumps, nebulisers and more.",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  const sorted = sortByPriceDesc(products);
  return (
    <>
      <section className="container pt-40 pb-16">
        <SectionHeader
          eyebrow="Equipment"
          title="Every product, every specification."
          description="Filter, compare and open a full product page for specifications, applications and to request a quote."
          align="left"
        />
      </section>

      <section className="cv-auto container pb-24">
        <div className="lg:grid lg:grid-cols-[260px_1fr] lg:gap-8">
          <aside className="mb-8 lg:sticky lg:top-24 lg:mb-0 lg:self-start">
            <ProductSidebar products={sorted} />
          </aside>

          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {sorted.map((p, i) => (
              <div key={p.slug} id={`product-${p.slug}`} className="scroll-mt-28">
                <ProductCard product={p} index={i} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* <div id="compare" />
      <div className="cv-auto"><CompareTool /></div> */}
    </>
  );
}
