import type { MetadataRoute } from "next";
import { products } from "@/lib/data/products";
import { departments } from "@/lib/data/departments";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.arlenterprises.co.in";
  const now = new Date();
  const staticRoutes = [
    "",
    "/about",
    "/products",
    "/departments",
    "/projects",
    "/services",
    "/resources",
    "/contact",
  ].map((path) => ({ url: `${base}${path}`, lastModified: now, changeFrequency: "monthly" as const }));

  const legalRoutes = ["/legal/privacy", "/legal/terms", "/legal/security"].map((path) => ({
    url: `${base}${path}`,
    lastModified: now,
    changeFrequency: "yearly" as const,
  }));

  const productRoutes = products.map((p) => ({
    url: `${base}/products/${p.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
  }));

  const deptRoutes = departments.map((d) => ({
    url: `${base}/departments/${d.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
  }));

  return [...staticRoutes, ...legalRoutes, ...productRoutes, ...deptRoutes];
}
