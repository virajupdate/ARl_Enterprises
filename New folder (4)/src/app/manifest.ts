import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  const name = process.env.NEXT_PUBLIC_SITE_NAME ?? "ARL Enterprises";
  return {
    name,
    short_name: "ARL",
    description: "Medical equipment wholesaler & service provider · Pune, Maharashtra.",
    start_url: "/",
    display: "standalone",
    background_color: "#050912",
    theme_color: "#050912",
    icons: [
      { src: "/favicon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" },
    ],
  };
}
