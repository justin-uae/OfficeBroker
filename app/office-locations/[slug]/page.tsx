import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { FEATURED_BUILDINGS, PRICING_PACKAGES, SITE } from "@/data/site";
import { getTown } from "@/data/towns";
import { GUIDES } from "@/data/guides";
import { SERVICES_PAGES } from "@/data/services";
import Breadcrumbs from "@/components/Breadcrumbs";
import QuoteCard from "@/components/QuoteCard";
import PricingCard from "@/components/PricingCard";
import Testimonials from "@/components/Testimonials";
import { pageMetadata } from "@/lib/seo";
import { faqPage, packageOffer } from "@/lib/schema";

export const dynamicParams = false;

export function generateStaticParams() {
  return FEATURED_BUILDINGS.map((b) => ({ slug: b.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const building = FEATURED_BUILDINGS.find((b) => b.slug === params.slug);
  if (!building) return {};
  return pageMetadata({
    // "Al Sila Tower – Al Maryah Island" -> "Offices at Al Sila Tower, Al Maryah Island" (fits the SERP limit).
    title: `Offices at ${building.name.replace(/ [–-] /, ", ")}`,
    description: `Serviced offices at ${building.name.replace(/ [–-] /, ", ")}, Abu Dhabi. Suits ${building.goodFor[0].toLowerCase()}. Private offices from ${PRICING_PACKAGES[1].price} AED/year.`,
    path: `/office-locations/${building.slug}`,
    image: `/images/office-locations/${building.slug}.jpg`,
  });
}

const chip =
  "rounded-full border border-slate-300 px-4 py-2 text-sm text-slate-700 hover:border-brand-500 hover:text-brand-700";

export default function BuildingPage({ params }: { params: { slug: string } }) {
  const building = FEATURED_BUILDINGS.find((b) => b.slug === params.slug);
  if (!building) return notFound();

  const area = getTown(building.area);
  const relatedGuides = building.relatedGuides
    .map((slug) => GUIDES.find((g) => g.slug === slug))
    .filter((g): g is (typeof GUIDES)[number] => Boolean(g));
  const v = building.verified;
  const checkedOn = v?.checkedOn
    ? new Date(v.checkedOn).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })
    : null;
  const keyFacts = [
    { label: "Area", value: area ? area.name : undefined, href: area ? `/offices/${area.slug}` : undefined },
    { label: "Address", value: v?.address },
    { label: "Office sizes", value: v?.officeSizes?.join(", ") },
    { label: "Availability", value: v?.availability },
    { label: "Private offices from", value: `${PRICING_PACKAGES[1].price} AED / year` },
    { label: "Coworking from", value: `${PRICING_PACKAGES[0].price} AED / month` },
  ].filter((f) => f.value);

  const pageUrl = `${SITE.url}/office-locations/${building.slug}/`;
  // The building is a Place where Office Broker offers packages — not a business Office Broker
  // owns, so no parentOrganization, and no broker phone number attributed to the building.
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Place",
        "@id": `${pageUrl}#place`,
        name: building.name,
        description: building.description,
        url: pageUrl,
        image: [
          `${SITE.url}/images/office-locations/${building.slug}.jpg`,
          ...(v?.photos ?? []).map((p) => `${SITE.url}${p.src}`),
        ],
        address: {
          "@type": "PostalAddress",
          ...(v?.address ? { streetAddress: v.address } : {}),
          ...(area ? { addressRegion: area.name } : {}),
          addressLocality: "Abu Dhabi",
          addressCountry: "AE",
        },
        // Only claim amenities as facts about this building once they've been confirmed.
        ...(v?.amenities
          ? {
              amenityFeature: building.amenities.map((a) => ({
                "@type": "LocationFeatureSpecification",
                name: a,
                value: true,
              })),
            }
          : {}),
        makesOffer: PRICING_PACKAGES.map((pkg) =>
          packageOffer(pkg, { url: pageUrl, location: { name: building.name, url: pageUrl } }),
        ),
      },
      faqPage(building.faqs, pageUrl),
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="bg-brand-950 text-white py-12 sm:py-16">
        <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            tone="dark"
            items={[
              { label: "Home", href: "/" },
              { label: "Office Locations", href: "/office-locations" },
              { label: building.name },
            ]}
          />
          <h1 className="mt-4 text-3xl sm:text-4xl font-bold max-w-3xl">Office Space at {building.name}, Abu Dhabi</h1>
          <p className="mt-3 text-brand-200 max-w-2xl">{building.blurb}</p>
          <p className="mt-3 text-sm font-semibold text-accent-500">
            Private offices from {PRICING_PACKAGES[1].price} AED/year · Coworking from {PRICING_PACKAGES[0].price}{" "}
            AED/month
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-white">
        <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-3 gap-10 lg:gap-12">
          <article className="lg:col-span-2 min-w-0 text-slate-700 leading-relaxed">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-slate-100">
              <Image
                src={`/images/office-locations/${building.slug}.jpg`}
                alt={`${building.name}, Abu Dhabi`}
                fill
                priority
                sizes="(min-width: 1024px) 66vw, 100vw"
                className="object-cover"
              />
            </div>

            {v?.photos && v.photos.length > 0 && (
              <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-3">
                {v.photos.map((p) => (
                  <div key={p.src} className="relative aspect-[4/3] overflow-hidden rounded-xl bg-slate-100">
                    <Image src={p.src} alt={p.alt} fill sizes="(min-width: 640px) 22vw, 50vw" className="object-cover" />
                  </div>
                ))}
              </div>
            )}

            <p className="mt-8 text-lg">{building.description}</p>
            <p className="mt-4">{building.overview}</p>

            <h2 className="mt-10 text-2xl font-bold text-slate-900">Key facts</h2>
            <dl className="mt-4 divide-y divide-slate-100 rounded-2xl border border-slate-200">
              {keyFacts.map((f) => (
                <div key={f.label} className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 p-4">
                  <dt className="text-sm font-semibold text-slate-800">{f.label}</dt>
                  <dd className="sm:col-span-2 text-sm text-slate-700">
                    {f.href ? (
                      <Link href={f.href} className="font-semibold text-brand-700">
                        {f.value}
                      </Link>
                    ) : (
                      f.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-2 text-xs text-slate-600">
              {checkedOn
                ? `Details last confirmed with the building on ${checkedOn}.`
                : "Exact office sizes, availability and the building address are confirmed when you enquire."}
            </p>

            <h2 className="mt-10 text-2xl font-bold text-slate-900">Who {building.name.split(/ [–-] /)[0]} suits</h2>
            <ul className="mt-4 grid sm:grid-cols-3 gap-3">
              {building.goodFor.map((g) => (
                <li key={g} className="rounded-xl bg-slate-50 border border-slate-200 p-4 text-sm font-medium text-slate-800">
                  {g}
                </li>
              ))}
            </ul>

            <h2 className="mt-10 text-2xl font-bold text-slate-900">Getting there</h2>
            <p className="mt-3">{building.access}</p>

            <h2 className="mt-10 text-2xl font-bold text-slate-900">
              {v?.amenities ? "Amenities" : "Typical amenities"}
            </h2>
            {!v?.amenities && (
              <p className="mt-2 text-sm text-slate-600">
                Included with most serviced packages we arrange. We confirm the exact list for this building before
                you sign.
              </p>
            )}
            <ul className="mt-4 grid sm:grid-cols-2 gap-3">
              {building.amenities.map((a) => (
                <li key={a} className="flex items-start gap-2 text-sm text-slate-700">
                  <span className="mt-0.5 text-brand-700" aria-hidden="true">✓</span> {a}
                </li>
              ))}
            </ul>

            {area && (
              <>
                <h2 className="mt-10 text-2xl font-bold text-slate-900">About {area.name}</h2>
                <p className="mt-3">{area.intro}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {area.landmarks.map((l) => (
                    <span key={l} className="rounded-full border border-slate-200 px-3 py-1.5 text-sm text-slate-700">
                      {l}
                    </span>
                  ))}
                </div>
                <Link href={`/offices/${area.slug}`} className="mt-4 inline-block py-1 font-semibold text-brand-700">
                  More office space in {area.name} →
                </Link>
              </>
            )}

            <h2 className="mt-12 text-2xl font-bold text-slate-900">Frequently asked questions</h2>
            <div className="mt-4 space-y-6">
              {building.faqs.map((f) => (
                <div key={f.q}>
                  <h3 className="font-semibold text-slate-900">{f.q}</h3>
                  <p className="mt-1 text-slate-600">{f.a}</p>
                </div>
              ))}
            </div>

            <h2 className="mt-12 text-xl font-bold text-slate-900">Options at {building.name}</h2>
            <div className="mt-4 flex flex-wrap gap-3">
              {SERVICES_PAGES.map((s) => (
                <Link key={s.slug} href={`/services/${s.slug}`} className={chip}>
                  {s.name}
                </Link>
              ))}
            </div>

            {relatedGuides.length > 0 && (
              <>
                <h2 className="mt-10 text-xl font-bold text-slate-900">Related guides</h2>
                <div className="mt-4 flex flex-wrap gap-3">
                  {relatedGuides.map((g) => (
                    <Link key={g.slug} href={`/guides/${g.slug}`} className={chip}>
                      {g.title}
                    </Link>
                  ))}
                </div>
              </>
            )}
          </article>

          <aside id="enquire" className="min-w-0 scroll-mt-28">
            <QuoteCard
              title={`Enquire about ${building.name}`}
              subtitle="Ask about availability, sizes and pricing in this building."
              context={`building-${building.slug}`}
              className="lg:sticky lg:top-28"
            />
          </aside>
        </div>
      </section>

      <Testimonials building={building.slug} heading={`What tenants at ${building.name} say`} />

      <section className="py-12 sm:py-16 bg-slate-50">
        <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-slate-900">Pricing at {building.name}</h2>
          <p className="mt-2 text-slate-600 max-w-2xl">
            Starting prices across our network — we&apos;ll confirm current rates for this building.
          </p>
          <div className="mt-8 grid sm:grid-cols-2 gap-6 sm:gap-8 max-w-3xl">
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
