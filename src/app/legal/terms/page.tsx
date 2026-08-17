import type { Metadata } from "next";

export const metadata: Metadata = { title: "Terms", alternates: { canonical: "/legal/terms" } };

export default function TermsPage() {
  return (
    <section className="container pt-40 pb-24">
      <p className="text-xs uppercase tracking-[0.22em] text-electric-500">Legal</p>
      <h1 className="mt-3 font-display text-display-md">Terms of use</h1>
      <p className="mt-4 max-w-2xl text-ink-600">
        Use of this website is subject to our standard business terms. Product images and specifications are
        indicative and may change without notice — the exact model, configuration and warranty terms will be
        confirmed in the written quotation. All disputes are subject to the jurisdiction of courts in Pune,
        Maharashtra.
      </p>
    </section>
  );
}
