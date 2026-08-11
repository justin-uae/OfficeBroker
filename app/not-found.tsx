import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="py-24 text-center">
      <h1 className="text-4xl font-bold text-slate-900">Page Not Found</h1>
      <p className="mt-3 text-slate-600">The page you're looking for doesn't exist.</p>
      <Link href="/" className="mt-6 inline-block rounded-full bg-brand-700 px-6 py-3 text-sm font-semibold text-white">
        Back to Home
      </Link>
    </section>
  );
}
