import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { contact, addressLine } from "@/lib/data/contact";

export const metadata: Metadata = {
  title: "Contact",
  description: "Call, WhatsApp or email ARL Enterprises in Pune — request a quote, a demo or an AMC.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <section className="container pt-40 pb-16">
        <p className="text-xs uppercase tracking-[0.22em] text-electric-500">Contact</p>
        <h1 className="mt-3 font-display text-display-lg">Let’s get you a quote.</h1>
        <p className="mt-4 max-w-2xl text-ink-600">
          Tell us what you’re installing, where you’re based, and how quickly you need it. Our engineer will call you back — typically the same day.
        </p>
      </section>

      <section className="container pb-24">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
          <ContactForm />
          <aside className="grid gap-4">
            <div className="glass rounded-2xl p-5">
              <p className="text-xs uppercase tracking-[0.18em] text-electric-500">Head office</p>
              <p className="mt-2 font-display text-lg font-semibold">ARL Enterprises, Pune</p>
              <p className="mt-1 text-sm text-ink-600">{addressLine}</p>
            </div>
            <div className="glass rounded-2xl p-5">
              <p className="text-xs uppercase tracking-[0.18em] text-electric-500">Phone</p>
              <p className="mt-2 font-display text-lg font-semibold">
                <a href={`tel:+${contact.phone}`} className="hover:underline">{contact.phoneDisplay}</a>
              </p>
              <p className="mt-1 text-sm text-ink-600">
                Also: {contact.altPhoneDisplay.join(" · ")}
              </p>
            </div>
            <div className="glass rounded-2xl p-5">
              <p className="text-xs uppercase tracking-[0.18em] text-electric-500">Business email</p>
              <a href={`mailto:${contact.email}`} className="mt-2 block font-display text-lg font-semibold text-electric-600 hover:underline">
                {contact.email}
              </a>
              <p className="mt-1 text-sm text-ink-600">Replies within one working day.</p>
            </div>
            <div className="glass rounded-2xl p-5">
              <p className="text-xs uppercase tracking-[0.18em] text-electric-500">Business hours</p>
              <p className="mt-2 font-display text-lg font-semibold">Mon – Sat</p>
              <p className="mt-1 text-sm text-ink-600">09:30 to 19:00 IST</p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
