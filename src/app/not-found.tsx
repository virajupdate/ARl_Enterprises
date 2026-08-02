import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container flex min-h-[70dvh] flex-col items-center justify-center py-40 text-center">
      <p className="text-xs uppercase tracking-[0.24em] text-electric-500">404</p>
      <h1 className="mt-3 font-display text-display-md">This page can’t be found.</h1>
      <p className="mt-4 max-w-md text-ink-600">
        The page or product you’re looking for isn’t here. Try the catalogue, or head back to the homepage.
      </p>
      <div className="mt-8 flex gap-3">
        <Link
          href="/"
          className="rounded-full bg-ink-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-ink-800"
        >
          Home
        </Link>
        <Link
          href="/products"
          className="rounded-full border border-ink-100 bg-white/70 px-5 py-2.5 text-sm font-medium text-ink-900 hover:border-electric-400 hover:text-electric-600"
        >
          Products
        </Link>
      </div>
    </section>
  );
}
