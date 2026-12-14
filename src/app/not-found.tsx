import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <p className="font-display text-8xl font-bold text-gold-300">404</p>
      <h1 className="mt-4 text-3xl font-semibold">This route isn’t on our map</h1>
      <p className="mt-3 max-w-md text-navy-600">The page you were looking for has moved or never existed. Let’s get you back on course.</p>
      <div className="mt-8 flex gap-3">
        <Link href="/" className="btn btn-gold">Back home</Link>
        <Link href="/contact" className="btn btn-ghost">Contact us</Link>
      </div>
    </section>
  );
}
