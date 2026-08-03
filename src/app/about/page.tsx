import type { Metadata } from "next";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Timeline } from "@/components/about/Timeline";
import { TrustGrid } from "@/components/trust/TrustGrid";

export const metadata: Metadata = {
  title: "About",
  description: "ARL Enterprises — Pune-based medical equipment wholesaler and service provider, delivering hospital-grade equipment across Maharashtra since 2022.",
};

export default function AboutPage() {
  return (
    <>
      <section className="container pt-40 pb-16">
        <SectionHeader
          eyebrow="About"
          title="Reliable medical equipment, delivered from Pune."
          description="ARL Enterprises is a proprietorship founded in 2022 in Pune, Maharashtra. We wholesale, install and service medical equipment from trusted OEMs — Philips, ResMed, BPL, Bionet, Sternmed and more — for hospitals, diagnostic centres and clinics across the state."
          align="left"
        />
      </section>

      <section className="container py-16">
        <div className="grid gap-8 sm:grid-cols-3">
          {[
            { label: "Founded", value: "2022" },
            { label: "Team", value: "Up to 10 people" },
            { label: "Registration", value: "GST-registered proprietorship" },
          ].map((s) => (
            <div key={s.label} className="glass rounded-2xl p-6">
              <p className="text-xs uppercase tracking-[0.18em] text-electric-500">{s.label}</p>
              <p className="mt-2 font-display text-2xl font-semibold">{s.value}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container py-8">
        <div className="glass grid gap-6 rounded-3xl p-8 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-electric-500">PHONE NO:</p>
            <p className="mt-2 text-sm text-ink-700">9823435747/9370987847/7875293976</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-electric-500">Email Address</p>
            <p className="mt-2 text-sm text-ink-700">arlenterprises29@gmail.com</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-electric-500">Contact person</p>
            <p className="mt-2 text-sm text-ink-700">L Kokare (Engineer)</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-electric-500">Banker</p>
            <p className="mt-2 text-sm text-ink-700">Canara Bank</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-electric-500">GST No.</p>
            <p className="mt-2 text-sm text-ink-700">27**********1ZE</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-electric-500">HSN codes</p>
            <p className="mt-2 text-sm text-ink-700">38220090 · 90189029</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-electric-500"> Address</p>
            <p className="mt-2 text-sm text-ink-700">ARL ENTERPRISES , SHOP NO 4 , ATHARVA 
RESIDENCY , BHOSALE VILLAGE, 
BHEKRAINAGAR, FURSUNGI 412308</p>
          </div>
        </div>
      </section>

      <div className="cv-auto"><Timeline /></div>
      <div className="cv-auto"><TrustGrid /></div>
    </>
  );
}
