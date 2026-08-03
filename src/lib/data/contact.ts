/**
 * Central business contact configuration.
 *
 * ⚠️ REPLACE THE PLACEHOLDERS BELOW with ARL Enterprises' real number & email.
 * IndiaMART masks these, so update them once here and every WhatsApp / Call /
 * Email button across the site (product cards, product pages, contact page)
 * will use the correct values.
 *
 * Phone format: full international, digits only, no "+" or spaces (WhatsApp
 * wa.me requires this). Example for India: 9198XXXXXXXX  (91 = country code).
 */
export const contact = {
  /** Display name of the person who answers enquiries. */
  personName: "L Kokare",
  /** E.164 digits only (country code + number), used by tel: and wa.me links. */
  phone: "919823435747", // TODO: replace with real number
  /** Human-friendly phone for display. */
  phoneDisplay: "+91 98234 35747", // TODO: replace with real number
  /** Business email. */
  email: "arlenterprises29@gmail.com", // TODO: replace with real email
  /** City / region for context lines. */
  location: "Pune, Maharashtra",
} as const;

/** Build a WhatsApp click-to-chat link with an optional pre-filled message. */
export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${contact.phone}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/** Build a tel: link. */
export function telLink(): string {
  return `tel:+${contact.phone}`;
}

/** Build a mailto: link with optional subject + body. */
export function mailtoLink(subject?: string, body?: string): string {
  const params = new URLSearchParams();
  if (subject) params.set("subject", subject);
  if (body) params.set("body", body);
  const qs = params.toString();
  return `mailto:${contact.email}${qs ? `?${qs}` : ""}`;
}

/**
 * Pre-composed enquiry links for a specific product. `price` is optional and
 * appended to the message when present.
 */
export function productEnquiry(productName: string, price?: string) {
  const priceLine = price ? ` (listed at ${price})` : "";
  const msg = `Hello ${contact.personName}, I'm interested in the ${productName}${priceLine} listed by ARL Enterprises. Please share availability, best price and delivery details.`;
  const subject = `Enquiry: ${productName} — ARL Enterprises`;
  return {
    whatsapp: whatsappLink(msg),
    tel: telLink(),
    mailto: mailtoLink(subject, msg),
  };
}
