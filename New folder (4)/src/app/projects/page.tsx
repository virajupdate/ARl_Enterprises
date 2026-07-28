import type { Metadata } from "next";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { trust } from "@/lib/data/misc";

export const metadata: Metadata = {
  title: "Projects",
  description: "Installations and service stories from hospitals, diagnostic centres and clinics across Maharashtra.",
};

const stories = trust.map((t, i) => ({
  ...t,
  headline: [
    "ICU commissioned in under two weeks.",
    "Refurbished 16-slice CT — live in a month.",
    "Twin fetal monitoring for the labour room.",
    "Mobile C-arm for weekend ortho lists.",
    "BiPAP fleet for a chest & sleep clinic.",
    "ECG machines for a rural screening camp.",
  ][i % 6],
  metric: ["12-day install", "Refurb + warranty", "FHR + TOCO", "Ortho / trauma", "Home NIV fleet", "1,200 patients"][i % 6],
}));

export default function ProjectsPage() {
  return (
    <>
      <section className="container pt-40 pb-16">
        <SectionHeader
          eyebrow="Projects"
          title="Where our equipment is quietly at work."
          description="Real hospitals across Maharashtra. Real installations. Real service calls answered."
          align="left"
        />
      </section>

      <section className="cv-auto container py-16">
        <div className="grid gap-6 md:grid-cols-2">
          {stories.map((s) => (
            <article
              key={s.hospital + s.location}
              className="glass group relative overflow-hidden rounded-3xl p-8 transition-shadow hover:shadow-glow"
            >
              <div className="flex items-baseline justify-between">
                <p className="text-xs uppercase tracking-[0.18em] text-electric-500">{s.location}</p>
                <p className="rounded-full bg-electric-500/10 px-3 py-1 text-xs font-medium text-electric-600">
                  {s.metric}
                </p>
              </div>
              <h3 className="mt-4 font-display text-2xl font-semibold">{s.headline}</h3>
              <p className="mt-2 text-sm text-ink-600">{s.hospital} · {s.equipment} </p>
              <p className="mt-4 text-sm text-ink-600">
                Site visit, supply, installation, on-site training and a follow-up service visit — handled
                by our engineer without a third-party in between.
              </p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
