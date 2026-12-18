import type { Metadata } from "next";
import Link from "next/link";
import { SERVICES_PAGES } from "@/data/services";
import { SITE } from "@/data/site";
import Breadcrumbs from "@/components/Breadcrumbs";
import { pageMetadata } from "@/lib/seo";
import { orgRef } from "@/lib/schema";

export const metadata: Metadata = pageMetadata({
  title: "Office Space Services in Abu Dhabi",
  description:
    "Serviced private offices, coworking, virtual offices, meeting rooms and offices for business setup in Abu Dhabi. Compare every option with Office Broker.",
  path: "/services",
});

export default function ServicesPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Office Broker services",
    itemListElement: SERVICES_PAGES.map((s, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${SITE.url}/services/${s.slug}/`,
      name: s.h1,
    })),
    provider: orgRef,
  };

  return (
    <section className="py-16 bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Services" }]} />
        <h1 className="mt-4 text-4xl font-bold text-slate-900">Office Space Services in Abu Dhabi</h1>
        <p className="mt-3 max-w-2xl text-slate-600">
          Whether you need a single desk, a private office for a growing team, an address for your trade licence or a
          room for tomorrow&apos;s client meeting, start with the service that fits — or{" "}
          <Link href="/contact" className="font-semibold text-brand-700">
            tell us what you need
          </Link>{" "}
          and we&apos;ll recommend one.
        </p>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES_PAGES.map((s) => (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              className="group flex flex-col rounded-2xl border border-slate-200 p-6 hover:border-brand-500 hover:shadow-sm transition"
            >
              <h2 className="text-lg font-semibold text-slate-900 group-hover:text-brand-700">{s.h1}</h2>
              <p className="mt-2 text-sm text-slate-600 flex-1">{s.summary}</p>
              <p className="mt-4 text-xs font-semibold text-slate-700">{s.priceNote.split(".")[0]}.</p>
              <span className="mt-4 text-sm font-semibold text-brand-700">
                Explore {s.name.toLowerCase()} →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
