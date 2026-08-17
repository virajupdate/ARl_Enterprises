import type { Metadata } from "next";
import { contact } from "@/lib/data/contact";

export const metadata: Metadata = { title: "Security", alternates: { canonical: "/legal/security" } };

export default function SecurityPage() {
  return (
    <section className="container pt-40 pb-24">
      <p className="text-xs uppercase tracking-[0.22em] text-electric-500">Legal</p>
      <h1 className="mt-3 font-display text-display-md">Security</h1>
      <p className="mt-4 max-w-2xl text-ink-600">
        Report a website security issue to{" "}
        <a className="text-electric-600 hover:underline" href={`mailto:${contact.email}`}>
          {contact.email}
        </a>
        . We’ll acknowledge within one working day.
      </p>
    </section>
  );
}
