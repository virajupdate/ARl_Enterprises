import type { Metadata } from "next";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { trust } from "@/lib/data/misc";

export const metadata: Metadata = {
  title: "Projects",
  description: "Client hospitals, diagnostic centres and clinics across India served by ARL Enterprises.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <section className="container pt-40 pb-16">
        <SectionHeader
          eyebrow="Projects"
          title="Where our equipment is quietly at work."
          description="A sample of the hospitals, diagnostic centres and clinics we supply and service."
          align="left"
        />
      </section>

      <section className="cv-auto container py-16">
        <div className="grid gap-6 md:grid-cols-2">
          {trust.map((t) => (
            <article
              key={t.hospital + t.location}
              className="glass group relative overflow-hidden rounded-3xl p-8 transition-shadow hover:shadow-glow"
            >
              <div className="flex items-baseline justify-between">
                <p className="text-xs uppercase tracking-[0.18em] text-electric-500">{t.location}</p>
                <p className="rounded-full bg-electric-500/10 px-3 py-1 text-xs font-medium text-electric-600">
                  {t.equipment}
                </p>
              </div>
              <h3 className="mt-4 font-display text-2xl font-semibold">{t.hospital}</h3>
              <p className="mt-4 text-sm text-ink-600">
                Supply, installation, on-site training and follow-up service — handled by our engineer
                without a third-party in between.
              </p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
