import type { Metadata } from "next";
import { contact } from "@/lib/data/contact";

export const metadata: Metadata = { title: "Privacy", alternates: { canonical: "/legal/privacy" } };

export default function PrivacyPage() {
  return (
    <section className="container prose-page pt-40 pb-24">
      <p className="text-xs uppercase tracking-[0.22em] text-electric-500">Legal</p>
      <h1 className="mt-3 font-display text-display-md">Privacy notice</h1>
      <p className="mt-4 max-w-2xl text-ink-600">
        ARL Enterprises collects only what we need to serve hospitals and clinics safely — contact details,
        order records, and equipment service logs required for maintenance. We do not sell personal data.
        For questions or a full copy of the policy, write to us at{" "}
        <a className="text-electric-600 hover:underline" href={`mailto:${contact.email}`}>
          {contact.email}
        </a>
        .
      </p>
    </section>
  );
}
