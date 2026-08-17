import type { Metadata } from "next";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { DownloadsGrid } from "@/components/downloads/DownloadsGrid";
import { FAQSchema } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Resources",
  description: "Brochures, quick-start manuals, and answers to common purchase questions.",
  alternates: { canonical: "/resources" },
};

const faq = [
  { q: "Do you supply new and refurbished equipment?", a: "Yes. Ventilators, monitors, ECG, BiPAP and nebulisers are supplied new from OEMs. CT and C-Arm systems are typically certified refurbished imported units with warranty." },
  { q: "What is the lead time for delivery?", a: "For in-stock items across Pune — usually 2 to 5 working days. Refurbished CT / C-Arm installations plan for site prep and take longer; we’ll share a firm timeline in the quote." },
  { q: "Do you provide installation and training?", a: "Yes. Our own biomedical engineer handles installation, commissioning and operator training. Refresher sessions can be scheduled on request." },
  { q: "Do you offer AMC?", a: "Yes — annual and comprehensive AMC options with preventive maintenance visits and priority breakdown response across Maharashtra." },
  { q: "Which areas do you serve?", a: "We're based in Pune and serve clients across India. Our largest concentration of installs is in Maharashtra — Pune, PCMC, Sangli, Latur, Beed and Solapur district — with pan-India delivery on request." },
  { q: "How do I get a quote?", a: "Use the contact form, or call our engineer L Kokare directly. Please share the product, quantity, delivery location and, if possible, your target budget." },
];

export default function ResourcesPage() {
  return (
    <>
      <FAQSchema items={faq} />
      <section className="container pt-40 pb-16">
        <SectionHeader
          eyebrow="Resources"
          title="Brochures, quick-start guides and answers."
          description="Everything a procurement or biomedical team asks us in the first email — in one place."
          align="left"
        />
      </section>

      <div className="cv-auto"><DownloadsGrid /></div>

      <section id="faq" className="cv-auto container py-24">
        <p className="text-xs uppercase tracking-[0.22em] text-electric-500">FAQ</p>
        <h2 className="mt-3 font-display text-display-md">Frequently asked questions.</h2>
        <dl className="mt-8 grid gap-3">
          {faq.map((f) => (
            <details key={f.q} className="glass group rounded-2xl p-6">
              <summary className="cursor-pointer list-none font-medium marker:hidden">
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
    </>
  );
}
