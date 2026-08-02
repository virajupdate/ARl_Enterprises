"use client";

import Link from "next/link";

/**
 * Route-level error boundary. Runs client-side inside the app layout — the
 * navbar/footer stay mounted.
 */
export default function RouteError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="container flex min-h-[70dvh] flex-col items-center justify-center py-40 text-center">
      <p className="text-xs uppercase tracking-[0.24em] text-electric-500">Something went wrong</p>
      <h1 className="mt-3 font-display text-display-md">A small error, safely contained.</h1>
      <p className="mt-4 max-w-md text-ink-600">
        The page hit an unexpected state. Our team has been notified. Please try again, or head back to the homepage.
      </p>
      {error?.digest && (
        <p className="mt-2 font-mono text-xs text-ink-500">
          reference: {error.digest}
        </p>
      )}
      <div className="mt-8 flex gap-3">
        <button
          type="button"
          onClick={() => reset()}
          className="rounded-full bg-ink-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-ink-800"
        >
          Try again
        </button>
        <Link
          href="/"
          className="rounded-full border border-ink-100 bg-white/70 px-5 py-2.5 text-sm font-medium text-ink-900 hover:border-electric-400 hover:text-electric-600"
        >
          Home
        </Link>
      </div>
    </section>
  );
}
