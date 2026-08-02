import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Round a float to a fixed precision. Prevents SSR/CSR hydration mismatches
 * on SVG numeric attributes derived from Math.sin/cos/sqrt etc.
 */
export function r(n: number, digits = 3): number {
  const m = 10 ** digits;
  return Math.round(n * m) / m;
}

/** Simple defense-in-depth text sanitizer for server-side form intake. */
export function sanitizeText(input: unknown, max = 2000): string {
  if (typeof input !== "string") return "";
  return input
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .replace(/<[^>]*>/g, "")
    .slice(0, max)
    .trim();
}
