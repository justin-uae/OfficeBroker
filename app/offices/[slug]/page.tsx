import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { TOWNS, getTown } from "@/data/towns";
import { FEATURED_BUILDINGS, PRICING_PACKAGES, SITE } from "@/data/site";
import { SERVICES_PAGES } from "@/data/services";
import { townGeneralFaqs, townMetaTitle, townMetaDescription } from "@/lib/content-generator";
import Breadcrumbs from "@/components/Breadcrumbs";
import QuoteCard from "@/components/QuoteCard";
import PricingCard from "@/components/PricingCard";
import Testimonials from "@/components/Testimonials";
import { pageMetadata } from "@/lib/seo";
import { faqPage } from "@/lib/schema";

export const dynamicParams = false;

export function generateStaticParams() {
  return TOWNS.map((t) => ({ slug: t.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const town = getTown(params.slug);
  if (!town) return {};
  return pageMetadata({
    title: townMetaTitle(town),
    description: townMetaDescription(town),
    path: `/offices/${town.slug}`,
    image: `/images/towns/${town.slug}.jpg`,
  });
}

const chip =
  "rounded-full border border-slate-300 px-4 py-2 text-sm text-slate-700 hover:border-brand-500 hover:text-brand-700";

export default function TownPage({ params }: { params: { slug: string } }) {
  const town = getTown(params.slug);
  if (!town) return notFound();

  const faqs = [...town.faqs, ...townGeneralFaqs(town)];
  const buildingsHere = FEATURED_BUILDINGS.filter((b) => b.area === town.slug);
  const nearby = town.nearby.map((s) => getTown(s)).filter((t): t is NonNullable<typeof t> => Boolean(t));
  const url = `${SITE.url}/offices/${town.slug}/`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Place",
        "@id": `${url}#place`,
        name: `${town.name}, Abu Dhabi`,
        description: `${town.name} is ${town.summary}.`,
        containedInPlace: { "@type": "City", name: "Abu Dhabi" },
        url,
      },
      faqPage(faqs, url),
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="bg-brand-950 text-white py-12 sm:py-16">
        <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-5 gap-8 items-center">
          <div className="lg:col-span-3">
            <Breadcrumbs
              tone="dark"
              items={[{ label: "Home", href: "/" }, { label: "Areas", href: "/offices" }, { label: town.name }]}
            />
            <span className="mt-4 inline-block text-xs font-semibold uppercase tracking-wide text-accent-500">
              {town.region}
            </span>
            <h1 className="mt-2 text-3xl sm:text-4xl font-bold">Office Space for Rent in {town.name}</h1>
            <p className="mt-3 text-brand-200 max-w-2xl">
              {town.name} is {town.summary}.
            </p>
            <p className="mt-3 text-sm font-semibold text-accent-500">
              Private offices from {PRICING_PACKAGES[1].price} AED/year · Coworking from {PRICING_PACKAGES[0].price}{" "}
              AED/month
            </p>
          </div>
          <div className="lg:col-span-2 relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-brand-900">
            <Image
              src={`/images/towns/${town.slug}.jpg`}
              alt={`${town.name}, Abu Dhabi`}
              fill
              priority
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-white">
        <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-3 gap-10 lg:gap-12">
          <article className="lg:col-span-2 min-w-0 text-slate-700 leading-relaxed">
            <p className="text-lg">{town.intro}</p>

            <h2 className="mt-10 text-2xl font-bold text-slate-900">Why businesses choose {town.name}</h2>
            <p className="mt-3">{town.whyHere}</p>
            <ul className="mt-4 grid sm:grid-cols-3 gap-3">
              {town.goodFor.map((g) => (
                <li key={g} className="rounded-xl bg-slate-50 border border-slate-200 p-4 text-sm font-medium text-slate-800">
                  {g}
                </li>
              ))}
            </ul>

            <h2 className="mt-10 text-2xl font-bold text-slate-900">Getting there and what&apos;s nearby</h2>
            <p className="mt-3">
              {town.name} is {town.transport}.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {town.landmarks.map((l) => (
                <span key={l} className="rounded-full border border-slate-200 px-3 py-1.5 text-sm text-slate-700">
                  {l}
                </span>
              ))}
            </div>

            <h2 className="mt-10 text-2xl font-bold text-slate-900">What to check before renting in {town.name}</h2>
            <p className="mt-3">{town.considerations}</p>

            {town.licensing && (
              <>
                <h2 className="mt-10 text-2xl font-bold text-slate-900">Licensing in {town.name}</h2>
                <p className="mt-3">{town.licensing}</p>
                <p className="mt-3 text-sm text-slate-600">
                  This is general information, not legal advice. See also our{" "}
                  <Link href="/services/office-space-for-business-setup-abu-dhabi" className="font-semibold text-brand-700">
                    office space for business setup
                  </Link>{" "}
                  service.
                </p>
              </>
            )}

            <h2 className="mt-10 text-2xl font-bold text-slate-900">Office options in {town.name}</h2>
            <p className="mt-3">
              Typical options include {town.officeType}, coworking desks, virtual offices and meeting rooms, depending
              on the building. Most serviced packages we arrange include furniture, fibre internet, utilities, cleaning
              and meeting room access in one price.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              {SERVICES_PAGES.map((s) => (
                <Link key={s.slug} href={`/services/${s.slug}`} className={chip}>
                  {s.name}
                </Link>
              ))}
            </div>

            <h2 className="mt-12 text-2xl font-bold text-slate-900">
              Frequently asked questions about offices in {town.name}
            </h2>
            <div className="mt-4 space-y-6">
              {faqs.map((f) => (
                <div key={f.q}>
                  <h3 className="font-semibold text-slate-900">{f.q}</h3>
                  <p className="text-slate-600 mt-1">{f.a}</p>
                </div>
              ))}
            </div>
          </article>

          <aside id="enquire" className="min-w-0 scroll-mt-28">
            <QuoteCard
              title={`Enquire about ${town.name}`}
              subtitle={`Tell us what you need and we'll send available offices in ${town.name}.`}
              context={`town-${town.slug}`}
              className="lg:sticky lg:top-28"
            />
          </aside>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-slate-50">
        <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-slate-900">Starting prices</h2>
          <p className="mt-2 text-slate-600 max-w-2xl">
            Guide prices across our network; your quote for {town.name} depends on building, size and term.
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

      <Testimonials area={town.slug} />

      <section className="py-12 sm:py-16 bg-white">
        <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8 space-y-10">
          {buildingsHere.length > 0 && (
            <div>
              <h2 className="text-xl font-bold text-slate-900">Featured buildings in {town.name}</h2>
              <div className="mt-4 flex flex-wrap gap-3">
                {buildingsHere.map((b) => (
                  <Link key={b.slug} href={`/office-locations/${b.slug}`} className={chip}>
                    {b.name}
                  </Link>
                ))}
              </div>
            </div>
          )}
          <div>
            <h2 className="text-xl font-bold text-slate-900">Nearby areas</h2>
            <div className="mt-4 flex flex-wrap gap-3">
              {nearby.map((t) => (
                <Link key={t.slug} href={`/offices/${t.slug}`} className={chip}>
                  Office space in {t.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
