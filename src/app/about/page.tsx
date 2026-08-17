import type { Metadata } from "next";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Timeline } from "@/components/about/Timeline";
import { TrustGrid } from "@/components/trust/TrustGrid";
import { contact, addressLine, externalProfiles } from "@/lib/data/contact";
import { companyStats, brands, turnkeyServices } from "@/lib/data/misc";

export const metadata: Metadata = {
  title: "About",
  description: "ARL Enterprises — Pune-based medical equipment wholesaler and service provider, delivering hospital-grade equipment and turnkey hospital projects across India since 2022.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <section className="container pt-40 pb-16">
        <SectionHeader
          eyebrow="About"
          title="Reliable medical equipment, delivered from Pune."
          description={`ARL Enterprises is a proprietorship founded in 2022 in Pune, Maharashtra. We supply, install and service medical equipment from trusted global brands — ${brands.join(", ")} — for hospitals, diagnostic centres and clinics across India, alongside turnkey projects: ${turnkeyServices.join(", ")}.`}
          align="left"
        />
      </section>

      <section className="container py-16">
        <div className="grid gap-8 sm:grid-cols-3">
          {[
            { label: "Founded", value: companyStats.founded },
            { label: "Team", value: companyStats.team },
            { label: "Registration", value: companyStats.registration },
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
            <p className="text-xs uppercase tracking-[0.18em] text-electric-500">Phone</p>
            <p className="mt-2 text-sm text-ink-700">
              {[contact.phoneDisplay, ...contact.altPhoneDisplay].join(" / ")}
            </p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-electric-500">Email Address</p>
            <p className="mt-2 text-sm text-ink-700">{contact.email}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-electric-500">Contact person</p>
            <p className="mt-2 text-sm text-ink-700">{contact.personName} (Engineer)</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-electric-500">Banker</p>
            <p className="mt-2 text-sm text-ink-700">Canara Bank, Hadapsar</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-electric-500">GST / PAN</p>
            <p className="mt-2 text-sm text-ink-700">{contact.gstinMasked} · {contact.panMasked}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-electric-500">HSN codes</p>
            <p className="mt-2 text-sm text-ink-700">{contact.hsnCodes.join(" · ")}</p>
          </div>
          <div className="sm:col-span-2 lg:col-span-3">
            <p className="text-xs uppercase tracking-[0.18em] text-electric-500">Registered address</p>
            <p className="mt-2 text-sm text-ink-700">{addressLine}</p>
          </div>
          <div className="sm:col-span-2 lg:col-span-3">
            <p className="text-xs uppercase tracking-[0.18em] text-electric-500">Also find us on</p>
            <div className="mt-2 flex flex-wrap gap-3">
              {externalProfiles.map((p) => (
                <a
                  key={p.href}
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-ink-100 bg-white/70 px-3 py-1.5 text-sm text-ink-700 transition-colors hover:border-electric-400 hover:text-electric-600"
                >
                  {p.label}
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden>
                    <path d="M7 17 17 7M9 7h8v8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="cv-auto"><Timeline /></div>
      <div className="cv-auto"><TrustGrid /></div>
    </>
  );
}
