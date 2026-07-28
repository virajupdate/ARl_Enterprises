import type { Metadata } from "next";
import { SectionHeader } from "@/components/ui/SectionHeader";

export const metadata: Metadata = {
  title: "Services",
  description: "Sales, installation, spares, AMC and biomedical training — delivered from Pune across Maharashtra.",
};

const services = [
  { title: "Sales & Supply", body: "Wholesale supply of medical equipment from trusted Indian and imported OEMs — new and certified refurbished." },
  { title: "Installation", body: "Site preparation, physical install, calibration and commissioning by our own biomedical engineers." },
  { title: "AMC & CMC", body: "Annual and comprehensive maintenance contracts with preventive visits and priority breakdown response." },
  { title: "Spares & Consumables", body: "Genuine spares, humidifier bottles, patient circuits, ECG rolls and other consumables from stock." },
  { title: "Training", body: "On-site operator training for nursing and technician staff, plus biomedical refresher sessions." },
  { title: "Refurbished equipment", body: "Certified refurbished CT and C-Arm imaging systems with warranty — hospital-grade at a smaller budget." },
];

export default function ServicesPage() {
  return (
    <>
      <section className="container pt-40 pb-16">
        <SectionHeader
          eyebrow="Services"
          title="What we do, beyond the box."
          description="Equipment is only as good as the team behind it. We install, service and train — so your hospital runs on the day it opens and on every day after."
          align="left"
        />
      </section>

      <section className="cv-auto container py-16" id="amc">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <div key={s.title} className="glass rounded-2xl p-6">
              <p className="text-xs uppercase tracking-[0.18em] text-electric-500">Service</p>
              <h3 className="mt-2 font-display text-xl font-semibold">{s.title}</h3>
              <p className="mt-3 text-sm text-ink-600">{s.body}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
