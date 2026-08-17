import { SectionHeader } from "@/components/ui/SectionHeader";

const PILLARS = [
  {
    label: "Vision",
    text: "To become a leading and trusted provider of healthcare equipment and turnkey hospital solutions across India — known for innovation, quality, and long-term client relationships.",
    icon: (
      <path
        d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  },
  {
    label: "Mission statement",
    text: "To deliver high-quality medical equipment and turnkey healthcare solutions with reliability, efficiency, and customer-centric service — ensuring better healthcare infrastructure and patient care.",
    icon: (
      <path
        d="M12 2 2 7l10 5 10-5-10-5Z M2 17l10 5 10-5 M2 12l10 5 10-5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  },
] as const;

const OBJECTIVES = [
  "Supply world-class medical equipment from reputed global brands.",
  "Provide end-to-end turnkey solutions for hospitals and healthcare facilities.",
  "Maintain high standards of service, quality, and technical excellence.",
  "Build long-term partnerships with clients through trust and commitment.",
  "Continuously upgrade technology and skills to meet evolving healthcare needs.",
] as const;

export function CompanyPillars() {
  return (
    <section className="cv-auto container py-20" aria-label="Vision, mission and objectives">
      <SectionHeader
        eyebrow="Who we are"
        title="What drives ARL Enterprises"
        description="The principles behind every install, every AMC visit, and every quote we send."
      />

      <div className="mt-12 grid gap-5 sm:grid-cols-2">
        {PILLARS.map((p) => (
          <div key={p.label} className="glass rounded-3xl p-8">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-electric-500/10 text-electric-600">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
                {p.icon}
              </svg>
            </span>
            <p className="mt-5 text-sm font-medium uppercase tracking-[0.2em] text-electric-500">{p.label}</p>
            <p className="mt-3 text-xl leading-relaxed text-ink-800 sm:text-2xl">{p.text}</p>
          </div>
        ))}
      </div>

      <div className="mt-10">
        <p className="text-center text-sm font-medium uppercase tracking-[0.2em] text-ink-500">
          Mission objectives
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {OBJECTIVES.map((o, i) => (
            <div key={o} className="glass flex items-start gap-4 rounded-2xl p-6">
              <span className="mt-0.5 inline-flex h-8 w-8 flex-none items-center justify-center rounded-full bg-ink-900 text-sm font-semibold text-white">
                {i + 1}
              </span>
              <p className="text-lg leading-relaxed text-ink-800">{o}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
