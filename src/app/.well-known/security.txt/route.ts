import { NextResponse } from "next/server";
import { contact } from "@/lib/data/contact";

const site = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.arlenterprises.co.in";

/**
 * RFC 9116 — /.well-known/security.txt. Points researchers at a stable
 * disclosure channel. Update Expires yearly.
 */
export function GET() {
  const oneYear = new Date();
  oneYear.setFullYear(oneYear.getFullYear() + 1);

  const body = [
    `Contact: mailto:${contact.email}`,
    `Contact: ${site}/legal/security`,
    `Expires: ${oneYear.toISOString()}`,
    `Preferred-Languages: en`,
    `Canonical: ${site}/.well-known/security.txt`,
    `Policy: ${site}/legal/security`,
    ``,
  ].join("\n");

  return new NextResponse(body, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=86400",
    },
  });
}
