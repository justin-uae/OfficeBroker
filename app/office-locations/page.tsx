import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FEATURED_BUILDINGS, SITE } from "@/data/site";
import Breadcrumbs from "@/components/Breadcrumbs";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Office Locations in Abu Dhabi",
  description:
    "Browse named business centres and towers across Abu Dhabi, from the Corniche to Al Reem Island, and find the right building for your office.",
  path: "/office-locations",
});

export default function OfficeLocationsPage() {
  return (
    <section className="py-16 bg-white">
      <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Office Locations" }]} />
        <h1 className="mt-4 text-4xl font-bold text-slate-900">Office Locations in Abu Dhabi</h1>
        <p className="mt-3 max-w-2xl text-slate-600">
          A selection of the named business centres and towers where Office Broker can arrange coworking desks,
          private offices, virtual offices, and meeting rooms.
        </p>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {FEATURED_BUILDINGS.map((b) => (
            <div key={b.slug} className="overflow-hidden rounded-2xl border border-slate-200">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                <Image
                  src={`/images/office-locations/${b.slug}.jpg`}
                  alt={b.name}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <h2 className="font-semibold text-slate-900">{b.name}</h2>
                <p className="mt-2 text-sm text-slate-600">{b.blurb}</p>
                <Link href={`/office-locations/${b.slug}`} className="mt-4 inline-block py-1 text-sm font-semibold text-brand-700">
                  Learn More<span className="sr-only"> about {b.name}</span> →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
