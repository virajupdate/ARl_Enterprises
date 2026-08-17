/**
 * Central business contact configuration — sourced from the ARL Enterprises
 * company profile. Update here once and every WhatsApp / Call / Email button
 * across the site (product cards, product pages, contact page) stays in sync.
 *
 * Phone format: full international, digits only, no "+" or spaces (the
 * WhatsApp click-to-chat API requires this). Example for India:
 * 9198XXXXXXXX  (91 = country code).
 */
export const contact = {
  /** Display name of the person who answers enquiries. */
  personName: "L Kokare",
  /** E.164 digits only (country code + number), used by tel: and WhatsApp links. */
  phone: "919823435747",
  /** Human-friendly phone for display. */
  phoneDisplay: "+91 98234 35747",
  /** Additional lines, human-friendly, for display only (not used in WhatsApp links). */
  altPhoneDisplay: ["+91 93709 87847", "+91 78752 93976"],
  /** Business email. */
  email: "arlenterprises29@gmail.com",
  /** City / region for context lines. */
  location: "Pune, Maharashtra",
  /** Full registered address, as filed. */
  address: {
    line1: "Shop No. 4, Ground Floor, Atharva Residency",
    line2: "Bhosale Village, Bhekrainagar, Fursungi",
    city: "Pune",
    region: "Maharashtra",
    postalCode: "412308",
    country: "IN",
  },
  /** Full GSTIN — for structured data (JSON-LD) only. Do not render this to the page; use gstinMasked. */
  gstin: "27JAEPK1326N1ZE",
  /** Masked GSTIN for on-page display. */
  gstinMasked: "27JAEPK****N1ZE",
  /** Full PAN — kept for records only. Do not render this to the page; use panMasked. */
  pan: "JAEPK1326N",
  /** Masked PAN for on-page display. */
  panMasked: "JAEPK****N",
  hsnCodes: ["38220090", "90189029"],
} as const;

/** One-line postal address for display. */
export const addressLine = `${contact.address.line1}, ${contact.address.line2}, ${contact.address.city} – ${contact.address.postalCode}`;

/**
 * Verified external listings — same NAP (name/address/phone) as this site.
 * Linked from the footer and included in JSON-LD `sameAs` so search engines
 * associate all of these profiles with the same business entity.
 */
export const externalProfiles = [
  { label: "IndiaMART", href: "https://www.indiamart.com/arlenterprises/profile.html" },
  { label: "JustDial", href: "https://www.justdial.com/Pune/Arl-Enterprises-Fursungi/020PXX20-XX20-230208121933-S1N8_BZDET" },
  // TODO: add the Google Business Profile / reviews URL here once available.
] as const;

/**
 * Build a WhatsApp click-to-chat link with an optional pre-filled message.
 * Uses api.whatsapp.com/send (not the wa.me short link) — it's the format
 * Meta documents for reliably carrying the `text` param into the chat
 * composer across browsers and the desktop/mobile app.
 */
export function whatsappLink(message?: string): string {
  const base = `https://api.whatsapp.com/send?phone=${contact.phone}`;
  return message ? `${base}&text=${encodeURIComponent(message)}` : base;
}

/** Build a tel: link. */
export function telLink(): string {
  return `tel:+${contact.phone}`;
}

/**
 * Build a mailto: link with optional subject + body.
 *
 * Deliberately NOT using URLSearchParams — it percent-encodes spaces as "+"
 * (application/x-www-form-urlencoded), which mail clients then show as a
 * literal "+" between words instead of decoding it back to a space. RFC 6068
 * mailto URIs need plain percent-encoding, so we encode each part directly.
 */
export function mailtoLink(subject?: string, body?: string): string {
  const parts: string[] = [];
  if (subject) parts.push(`subject=${encodeURIComponent(subject)}`);
  if (body) parts.push(`body=${encodeURIComponent(body)}`);
  const qs = parts.join("&");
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
