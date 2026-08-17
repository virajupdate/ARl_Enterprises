import type { Product } from "@/lib/data/products";
import { contact, externalProfiles } from "@/lib/data/contact";

const site = {
  name: process.env.NEXT_PUBLIC_SITE_NAME ?? "ARL Enterprises",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.arlenterprises.co.in",
};

type JsonValue =
  | string
  | number
  | boolean
  | null
  | JsonValue[]
  | { [k: string]: JsonValue };

/**
 * A safe <script type="application/ld+json"> wrapper. Content is stringified
 * on the server so it cannot inject markup, and we never accept user input.
 */
export function JsonLd({ data }: { data: JsonValue }) {
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return (
    <script
      type="application/ld+json"
      // Server-only, static input → safe.
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}

export function OrganizationSchema() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "MedicalBusiness",
        name: site.name,
        alternateName: "ARL Enterprises Pune",
        url: site.url,
        logo: `${site.url}/favicon.svg`,
        foundingDate: "2022",
        founder: [
          { "@type": "Person", name: "Reshma Layappa Kokare" },
          { "@type": "Person", name: "Layappa Kokare" },
        ],
        taxID: contact.gstin,
        priceRange: "₹₹₹",
        areaServed: { "@type": "Country", name: "India" },
        address: {
          "@type": "PostalAddress",
          streetAddress: `${contact.address.line1}, ${contact.address.line2}`,
          addressLocality: contact.address.city,
          addressRegion: contact.address.region,
          postalCode: contact.address.postalCode,
          addressCountry: contact.address.country,
        },
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "sales",
            telephone: contact.phoneDisplay,
            email: contact.email,
            areaServed: "IN",
            availableLanguage: ["English", "Hindi", "Marathi"],
          },
        ],
        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
          opens: "09:30",
          closes: "19:00",
        },
        sameAs: externalProfiles.map((p) => p.href),
      }}
    />
  );
}

export function WebSiteSchema() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: site.name,
        url: site.url,
        potentialAction: {
          "@type": "SearchAction",
          target: `${site.url}/?q={search_term_string}`,
          "query-input": "required name=search_term_string",
        },
      }}
    />
  );
}

export function ProductSchema({ product }: { product: Product }) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "Product",
        name: product.name,
        category: product.category,
        description: product.description,
        brand: { "@type": "Brand", name: product.brand },
        url: `${site.url}/products/${product.slug}`,
        additionalProperty: product.specs.map((s) => ({
          "@type": "PropertyValue",
          name: s.label,
          value: s.value,
        })),
      }}
    />
  );
}

export function FAQSchema({ items }: { items: { q: string; a: string }[] }) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: items.map((it) => ({
          "@type": "Question",
          name: it.q,
          acceptedAnswer: { "@type": "Answer", text: it.a },
        })),
      }}
    />
  );
}

export function BreadcrumbSchema({ items }: { items: { name: string; href: string }[] }) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map((it, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: it.name,
          item: `${site.url}${it.href}`,
        })),
      }}
    />
  );
}
