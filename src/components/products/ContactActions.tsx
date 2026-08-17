import { productEnquiry } from "@/lib/data/contact";

type Size = "sm" | "md";

/**
 * WhatsApp / Call / Email action buttons for a specific product.
 * Server-component friendly (no hooks) — renders plain anchors so it works
 * inside both the product card and the product detail page.
 */
export function ContactActions({
  productName,
  price,
  size = "md",
  className = "",
}: {
  productName: string;
  price?: string;
  size?: Size;
  className?: string;
}) {
  const { whatsapp, tel, mailto } = productEnquiry(productName, price);

  // Icon-only ("sm") buttons stay at least 40px — comfortably above the
  // ~40-44px minimum touch target recommended for mobile tap accuracy.
  const pad = size === "sm" ? "h-10 w-10" : "h-11 flex-1 gap-2 px-3";
  const iconOnly = size === "sm";
  const base =
    "inline-flex items-center justify-center rounded-xl text-sm font-medium transition-all active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {/* WhatsApp */}
      <a
        href={whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`WhatsApp enquiry for ${productName}`}
        title="Chat on WhatsApp"
        className={`${base} ${pad} bg-[#25D366] text-white hover:bg-[#1ebe5a]`}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.004c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.15h-.004a8.23 8.23 0 0 1-4.19-1.15l-.3-.18-3.11.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.24-8.23 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.82c0 4.54-3.69 8.23-8.24 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.42-.14 0-.31-.02-.47-.02-.17 0-.43.06-.66.31-.23.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.14-1.18-.06-.11-.22-.17-.47-.29Z" />
        </svg>
        {!iconOnly && <span>WhatsApp</span>}
      </a>

      {/* Call */}
      <a
        href={tel}
        aria-label={`Call about ${productName}`}
        title="Call now"
        className={`${base} ${pad} bg-ink-900 text-white hover:bg-ink-800`}
      >
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M6.6 10.8a15.5 15.5 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.24 11.4 11.4 0 0 0 3.6.58 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.58 3.6a1 1 0 0 1-.25 1l-2.23 2.2Z"
            fill="currentColor"
          />
        </svg>
        {!iconOnly && <span>Call</span>}
      </a>

      {/* Email */}
      <a
        href={mailto}
        aria-label={`Email about ${productName}`}
        title="Send email"
        className={`${base} ${pad} border border-ink-200 bg-white text-ink-700 hover:border-electric-400 hover:text-electric-600`}
      >
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden>
          <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.6" />
          <path d="m4 7 8 6 8-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        {!iconOnly && <span>Email</span>}
      </a>
    </div>
  );
}
