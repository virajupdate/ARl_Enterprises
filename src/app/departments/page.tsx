import type { Metadata } from "next";
import { HospitalMap } from "@/components/departments/HospitalMap";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { departments } from "@/lib/data/departments";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Departments",
  description: "Browse ARL Enterprises equipment by hospital department — Critical Care, Radiology, Cardiology, Respiratory, Maternity, Mobility.",
  alternates: { canonical: "/departments" },
};

export default function DepartmentsPage() {
  return (
    <>
      <section className="container pt-40 pb-8">
        <SectionHeader
          eyebrow="Departments"
          title="Browse by hospital department."
          description="Every equipment recommendation, mapped to the room where it lives — ICU, radiology, cardiology, respiratory care, maternity and ward mobility."
          align="left"
        />
      </section>

      <div className="cv-auto"><HospitalMap /></div>

      <section className="cv-auto container py-24">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {departments.map((d) => (
            <Link
              key={d.slug}
              href={`/departments/${d.slug}`}
              className="glass group block rounded-2xl p-6 transition-shadow hover:shadow-glow"
              data-cursor-label="Open"
            >
              <p className="text-xs uppercase tracking-[0.18em] text-electric-500">Department</p>
              <h3 className="mt-2 font-display text-xl font-semibold">{d.name}</h3>
              <p className="mt-2 text-sm text-ink-600">{d.short}</p>
              <div className="mt-6 flex items-center gap-1 text-sm font-medium text-electric-600 transition-transform group-hover:translate-x-1">
                Explore
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
