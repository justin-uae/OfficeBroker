import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { FEATURED_BUILDINGS, PRICING_PACKAGES, SITE } from "@/data/site";
import { TOWNS } from "@/data/towns";
import { GUIDES } from "@/data/guides";
import Breadcrumbs from "@/components/Breadcrumbs";
import ContactForm from "@/components/ContactForm";
import PricingCard from "@/components/PricingCard";
import { pageMetadata } from "@/lib/seo";
import { packageOffer } from "@/lib/schema";

export function generateStaticParams() {
  return FEATURED_BUILDINGS.map((b) => ({ slug: b.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const building = FEATURED_BUILDINGS.find((b) => b.slug === params.slug);
  if (!building) return {};
  return pageMetadata({
    title: `Office Space at ${building.name}, Abu Dhabi`,
    description: `Rent office space at ${building.name} in Abu Dhabi. Compare coworking and private office packages, then get a tailored quote from Office Broker.`,
    path: `/office-locations/${building.slug}`,
    image: `/images/office-locations/${building.slug}.jpg`,
  });
}

export default function BuildingPage({ params }: { params: { slug: string } }) {
  const building = FEATURED_BUILDINGS.find((b) => b.slug === params.slug);
  if (!building) return notFound();

  const area = TOWNS.find((t) => t.slug === building.area);
  const relatedGuides = building.relatedGuides
    .map((slug) => GUIDES.find((g) => g.slug === slug))
    .filter((g): g is (typeof GUIDES)[number] => Boolean(g));

  // The building is a Place where Office Broker offers packages — not a business Office Broker
  // owns, so no parentOrganization, and no broker phone number attributed to the building.
  const pageUrl = `${SITE.url}/office-locations/${building.slug}/`;
  const placeJsonLd = {
    "@context": "https://schema.org",
    "@type": "Place",
    "@id": `${pageUrl}#place`,
    name: building.name,
    description: building.description,
    url: pageUrl,
    image: `${SITE.url}/images/office-locations/${building.slug}.jpg`,
    address: {
      "@type": "PostalAddress",
      ...(area ? { addressRegion: area.name } : {}),
      addressLocality: "Abu Dhabi",
      addressCountry: "AE",
    },
    amenityFeature: building.amenities.map((a) => ({ "@type": "LocationFeatureSpecification", name: a, value: true })),
    makesOffer: PRICING_PACKAGES.map((pkg) =>
      packageOffer(pkg, { url: pageUrl, location: { name: building.name, url: pageUrl } }),
    ),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(placeJsonLd) }} />

      <section className="bg-brand-950 text-white py-16">
        <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Office Locations", href: "/office-locations" },
              { label: building.name },
            ]}
          tone="dark" />
          <h1 className="mt-4 text-4xl font-bold max-w-3xl">Office Space at {building.name}, Abu Dhabi</h1>
          <p className="mt-3 text-brand-200 max-w-2xl">
            Coworking from {PRICING_PACKAGES[0].price} AED/month, private offices from {PRICING_PACKAGES[1].price}{" "}
            AED/year — compare packages at {building.name} and get a tailored quote from Office Broker.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-3 gap-12">
          <article className="lg:col-span-2">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-slate-100">
              <Image
                src={`/images/office-locations/${building.slug}.jpg`}
                alt={`Office space at ${building.name}, Abu Dhabi`}
                fill
                sizes="(min-width: 1024px) 66vw, 100vw"
                className="object-cover"
              />
            </div>

            <div className="mt-8 prose-content">
              <p>{building.description}</p>
            </div>

            <h2 className="mt-10 text-xl font-bold text-slate-900 mb-4">Amenities at {building.name}</h2>
            <ul className="grid sm:grid-cols-2 gap-3">
              {building.amenities.map((a) => (
                <li key={a} className="flex items-start gap-2 text-sm text-slate-600">
                  <span className="mt-0.5 text-brand-700">✓</span> {a}
                </li>
              ))}
            </ul>

            {area && (
              <>
                <h2 className="mt-10 text-xl font-bold text-slate-900 mb-4">Nearby Landmarks</h2>
                <div className="flex flex-wrap gap-3">
                  {area.landmarks.map((landmark) => (
                    <span
                      key={landmark}
                      className="rounded-full border border-slate-200 px-4 py-2 text-sm text-slate-700"
                    >
                      {landmark}
                    </span>
                  ))}
                </div>
              </>
            )}

            {relatedGuides.length > 0 && (
              <>
                <h2 className="mt-10 text-xl font-bold text-slate-900 mb-4">Related Guides</h2>
                <div className="flex flex-wrap gap-3">
                  {relatedGuides.map((g) => (
                    <Link
                      key={g.slug}
                      href={`/guides/${g.slug}`}
                      className="rounded-full border border-slate-300 px-4 py-2 text-sm text-slate-700 hover:border-brand-500 hover:text-brand-700"
                    >
                      {g.title}
                    </Link>
                  ))}
                </div>
              </>
            )}
          </article>

          <aside>
            <div className="rounded-2xl border border-slate-200 p-6 sticky top-28">
              <h3 className="font-semibold text-slate-900 mb-4">Enquire about {building.name}</h3>
              <ContactForm context={`building-${building.slug}`} bare />
            </div>
          </aside>
        </div>
      </section>

      <section className="py-16 bg-slate-50">
        <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-slate-900">Pricing at {building.name}</h2>
          <div className="mt-8 grid sm:grid-cols-2 gap-8 max-w-3xl">
            {PRICING_PACKAGES.map((pkg, i) => (
              <PricingCard
                key={pkg.id}
                name={pkg.name}
                price={pkg.price}
                period={pkg.period}
                features={pkg.features}
                highlighted={i === 1}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
