import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { products, getProduct } from "@/lib/data/products";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ContactActions } from "@/components/products/ContactActions";
import { ProductVisual } from "@/components/products/ProductVisual";
import { ProductSchema, BreadcrumbSchema } from "@/components/seo/JsonLd";

type Props = { params: Promise<{ slug: string }> };

// Cache product pages at the edge/CDN. `products` are static data today; when
// they move to a CMS, `revalidate` will refresh them on the next request.
export const revalidate = 3600;
export const dynamicParams = false;

export async function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Product not found" };
  return {
    title: product.name,
    description: product.tagline,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: {
      title: product.name,
      description: product.tagline,
      type: "article",
      url: `/products/${product.slug}`,
    },
    twitter: { card: "summary_large_image", title: product.name, description: product.tagline },
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  return (
    <article>
      <ProductSchema product={product} />
      <BreadcrumbSchema
        items={[
          { name: "Home", href: "/" },
          { name: "Products", href: "/products" },
          { name: product.name, href: `/products/${product.slug}` },
        ]}
      />
      {/* HERO */}
      <section
        className="relative flex min-h-[80dvh] items-center overflow-hidden pt-32"
        style={{ background: `linear-gradient(180deg, ${product.hero.tint}, transparent)` }}
      >
        <div aria-hidden className="absolute inset-0 grid-bg opacity-40" />
        <div className="container relative z-10 grid gap-10 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-electric-500">{product.category}</p>
            <h1 className="mt-3 font-display text-display-lg text-ink-900">{product.name}</h1>
            <p className="mt-4 max-w-xl text-lg text-ink-600">{product.tagline}</p>
            {product.price && (
              <div className="mt-4 inline-flex items-baseline gap-2 rounded-2xl border border-electric-100 bg-electric-50/60 px-4 py-2">
                <span className="text-xs uppercase tracking-[0.14em] text-electric-600">Price / piece</span>
                <span className="font-display text-2xl font-semibold text-ink-900">{product.price}</span>
              </div>
            )}
            <div className="mt-8 flex flex-wrap gap-3">
              <MagneticButton as="a" href="#specs" variant="primary">
                View specifications
              </MagneticButton>
              <MagneticButton as="a" href="/contact" variant="secondary">
                Request a quote
              </MagneticButton>
            </div>

            {/* Direct contact — WhatsApp / Call / Email for this product */}
            <div className="mt-5 max-w-md">
              <p className="mb-2 text-xs uppercase tracking-[0.16em] text-ink-500">
                Enquire directly about this product
              </p>
              <ContactActions productName={product.name} price={product.price} />
            </div>
            <ul className="mt-10 flex flex-wrap gap-2">
              {product.highlights.map((h) => (
                <li
                  key={h}
                  className="rounded-full border border-ink-100 bg-white/70 px-3 py-1 text-xs text-ink-600"
                >
                  {h}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative mx-auto aspect-square w-full max-w-md overflow-hidden rounded-3xl border border-ink-100 bg-white/60 p-6 backdrop-blur">
            <ProductVisual product={product} priority className="h-full w-full animate-floaty object-cover" />
          </div>
        </div>
      </section>

      <SectionBlock id="overview" eyebrow="Overview" title="Purpose-built for the workflow." body={product.description} />

      <section id="technology" className="container py-24">
        <p className="text-xs uppercase tracking-[0.22em] text-electric-500">Technology</p>
        <h2 className="mt-3 font-display text-display-md">What’s inside.</h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {product.highlights.map((h) => (
            <div key={h} className="glass rounded-2xl p-6">
              <p className="text-3xl">✲︎</p>
              <p className="mt-3 font-display text-lg font-semibold">{h}</p>
              <p className="mt-2 text-sm text-ink-600">
                Supplied by <span className="font-medium">{product.brand}</span>. Installed and serviced by our engineer in Pune.
              </p>
            </div>
          ))}
        </div>
      </section>

      <section id="applications" className="container py-24">
        <p className="text-xs uppercase tracking-[0.22em] text-electric-500">Applications</p>
        <h2 className="mt-3 font-display text-display-md">Deployed where it matters.</h2>
        <ul className="mt-8 flex flex-wrap gap-2">
          {product.applications.map((a) => (
            <li
              key={a}
              className="rounded-full border border-ink-100 bg-white/70 px-4 py-2 text-sm"
            >
              {a}
            </li>
          ))}
        </ul>
      </section>

      <section id="specs" className="container py-24">
        <p className="text-xs uppercase tracking-[0.22em] text-electric-500">Specifications</p>
        <h2 className="mt-3 font-display text-display-md">Every number, on the table.</h2>
        <div className="glass mt-10 divide-y divide-ink-100 overflow-hidden rounded-3xl">
          {product.specs.map((s) => (
            <div key={s.label} className="grid grid-cols-[1fr_1.5fr] items-center gap-6 px-6 py-4">
              <p className="text-xs uppercase tracking-[0.14em] text-ink-500">{s.label}</p>
              <p className="text-sm">{s.value}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="faq" className="container py-24">
        <p className="text-xs uppercase tracking-[0.22em] text-electric-500">FAQ</p>
        <h2 className="mt-3 font-display text-display-md">Common questions.</h2>
        <dl className="mt-10 grid gap-3">
          {[
            { q: "Is installation included?", a: "Yes — our engineer handles site check, physical installation, calibration and on-site operator training." },
            { q: "Do you offer AMC / CMC?", a: "Annual and comprehensive contracts are available, with preventive visits and priority breakdown support across Maharashtra." },
            { q: "Warranty and spares?", a: "Standard OEM warranty applies; genuine spares and consumables are supplied from our Pune stock." },
            { q: "Can I request a demo or quotation?", a: "Absolutely — use the Request-a-quote button above and share your location, quantity and timeline." },
          ].map((f) => (
            <details key={f.q} className="glass group rounded-2xl p-6">
              <summary className="cursor-pointer list-none font-medium text-ink-900 marker:hidden">
                <span className="flex items-center justify-between">
                  {f.q}
                  <span className="transition-transform group-open:rotate-45">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
                      <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                    </svg>
                  </span>
                </span>
              </summary>
              <p className="mt-3 text-sm text-ink-600">{f.a}</p>
            </details>
          ))}
        </dl>
      </section>

      <section className="container pb-32">
        <div className="glass flex flex-col items-start justify-between gap-6 rounded-3xl p-8 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-2xl font-semibold">Ready to place an order?</h2>
            <p className="mt-1 text-sm text-ink-600">
              Get a written quote with delivery timeline, installation plan and AMC options — usually the same day.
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
    </article>
  );
}

function SectionBlock({ id, eyebrow, title, body }: { id: string; eyebrow: string; title: string; body: string }) {
  return (
    <section id={id} className="container py-24">
      <p className="text-xs uppercase tracking-[0.22em] text-electric-500">{eyebrow}</p>
      <h2 className="mt-3 font-display text-display-md">{title}</h2>
      <p className="mt-4 max-w-2xl text-ink-600">{body}</p>
    </section>
  );
}
