import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { departments, getDepartment } from "@/lib/data/departments";
import { products, getProductByName, sortByPriceDesc } from "@/lib/data/products";
import { ProductCard } from "@/components/products/ProductCard";

type Props = { params: Promise<{ slug: string }> };

export const revalidate = 3600;
export const dynamicParams = false;

export async function generateStaticParams() {
  return departments.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const d = getDepartment(slug);
  if (!d) return { title: "Department not found" };
  return {
    title: d.name,
    description: d.short,
    alternates: { canonical: `/departments/${d.slug}` },
  };
}

export default async function DepartmentDetail({ params }: Props) {
  const { slug } = await params;
  const dept = getDepartment(slug);
  if (!dept) notFound();

  // Exact name match: every department equipment entry maps to a real product.
  const related = sortByPriceDesc(
    dept.equipment
      .map((e) => getProductByName(e))
      .filter((p): p is (typeof products)[number] => Boolean(p))
  );

  return (
    <>
      <section className="relative pt-40 pb-16">
        <div aria-hidden className="absolute inset-0 grid-bg opacity-40" />
        <div className="container relative">
          <p className="text-xs uppercase tracking-[0.22em] text-electric-500">Department</p>
          <h1 className="mt-3 font-display text-display-lg">{dept.name}</h1>
          <p className="mt-4 max-w-2xl text-lg text-ink-600">{dept.description}</p>
        </div>
      </section>

      <section className="container py-16">
        <p className="text-xs uppercase tracking-[0.22em] text-electric-500">Equipment we deploy</p>
        <h2 className="mt-3 font-display text-display-md">Everything this room needs.</h2>
        <ul className="mt-8 flex flex-wrap gap-2">
          {dept.equipment.map((e) => {
            const prod = getProductByName(e);
            return prod ? (
              <li key={e}>
                <Link
                  href={`/products/${prod.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-ink-100 bg-white/70 px-4 py-2 text-sm transition-colors hover:border-electric-400 hover:text-electric-600"
                >
                  {e}
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden className="text-electric-500">
                    <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
              </li>
            ) : (
              <li
                key={e}
                className="rounded-full border border-ink-100 bg-white/70 px-4 py-2 text-sm"
              >
                {e}
              </li>
            );
          })}
        </ul>
      </section>

      {related.length > 0 && (
        <section className="container py-16">
          <p className="text-xs uppercase tracking-[0.22em] text-electric-500">Related equipment</p>
          <h2 className="mt-3 font-display text-display-md">Best-in-class for {dept.name}.</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p, i) => (
              <ProductCard key={p.slug} product={p} index={i} />
            ))}
          </div>
        </section>
      )}

      <section className="container py-24">
        <div className="glass flex flex-col items-start justify-between gap-6 rounded-3xl p-8 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-2xl font-semibold">Setting up a new {dept.name} unit?</h2>
            <p className="mt-1 text-sm text-ink-600">
              Share your requirement, quantity and location — we’ll come back with equipment options, prices and a delivery plan.
            </p>
          </div>
          <Link
            href="/contact"
            className="rounded-full bg-ink-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-ink-800"
          >
            Get best quote
          </Link>
        </div>
      </section>
    </>
  );
}
