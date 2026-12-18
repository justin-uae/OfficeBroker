import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SERVICES_PAGES, getService } from "@/data/services";
import { FEATURED_BUILDINGS, PRICING_PACKAGES, SITE } from "@/data/site";
import { TOWNS } from "@/data/towns";
import { GUIDES } from "@/data/guides";
import Breadcrumbs from "@/components/Breadcrumbs";
import QuoteCard from "@/components/QuoteCard";
import PricingCard from "@/components/PricingCard";
import Testimonials from "@/components/Testimonials";
import CaseStudies from "@/components/CaseStudies";
import { pageMetadata } from "@/lib/seo";
import { faqPage, orgRef, packageOffer } from "@/lib/schema";

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICES_PAGES.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const service = getService(params.slug);
  if (!service) return {};
  return pageMetadata({
    title: service.metaTitle,
    description: service.metaDescription,
    path: `/services/${service.slug}`,
  });
}

export default function ServicePage({ params }: { params: { slug: string } }) {
  const service = getService(params.slug);
  if (!service) return notFound();

  const pkg = PRICING_PACKAGES.find((p) => p.id === service.packageId);
  const towns = service.featuredTowns.map((s) => TOWNS.find((t) => t.slug === s)).filter((t): t is (typeof TOWNS)[number] => Boolean(t));
  const buildings = service.featuredBuildings
    .map((s) => FEATURED_BUILDINGS.find((b) => b.slug === s))
    .filter((b): b is (typeof FEATURED_BUILDINGS)[number] => Boolean(b));
  const guides = service.relatedGuides
    .map((s) => GUIDES.find((g) => g.slug === s))
    .filter((g): g is (typeof GUIDES)[number] => Boolean(g));
  const otherServices = SERVICES_PAGES.filter((s) => s.slug !== service.slug);

  const url = `${SITE.url}/services/${service.slug}/`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: service.h1,
        serviceType: service.serviceType,
        description: service.metaDescription,
        url,
        provider: orgRef,
        areaServed: { "@type": "City", name: "Abu Dhabi" },
        // Only services with a published package price carry an Offer; the rest are quoted on request.
        ...(pkg ? { offers: packageOffer(pkg, { url }) } : {}),
      },
      faqPage(service.faqs, url),
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="bg-brand-950 text-white py-16">
        <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            tone="dark"
            items={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: service.name }]}
          />
          <h1 className="mt-4 text-4xl font-bold max-w-3xl">{service.h1}</h1>
          <p className="mt-3 text-brand-200 max-w-2xl">{service.summary}</p>
          <p className="mt-2 text-sm text-accent-500 font-semibold">{service.priceNote}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#enquire" className="rounded-full bg-accent-500 px-6 py-3 font-semibold text-brand-950 hover:bg-accent-600 transition-colors">
              Get a Quote
            </a>
            <a
              href={SITE.phoneHref}
              data-track-location={`service-${service.slug}`}
              className="rounded-full border border-white/30 px-6 py-3 font-semibold hover:bg-white/10 transition-colors"
            >
              Call {SITE.phone}
            </a>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-3 gap-12">
          <article className="lg:col-span-2 min-w-0">
            <div className="prose-content space-y-4 text-slate-700 leading-relaxed">
              {service.intro.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <div className="mt-10 grid sm:grid-cols-2 gap-8">
              <div>
                <h2 className="text-xl font-bold text-slate-900 mb-4">What&apos;s included</h2>
                <ul className="space-y-2">
                  {service.includes.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-slate-700">
                      <span className="mt-0.5 text-brand-700" aria-hidden="true">✓</span> {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="text-xl font-bold text-slate-900 mb-4">Who it&apos;s for</h2>
                <ul className="space-y-2">
                  {service.idealFor.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-slate-700">
                      <span className="mt-0.5 text-brand-700" aria-hidden="true">→</span> {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {service.sections.map((s) => (
              <div key={s.heading} className="mt-10">
                <h2 className="text-xl font-bold text-slate-900 mb-2">{s.heading}</h2>
                <p className="text-slate-700 leading-relaxed">{s.body}</p>
              </div>
            ))}

            <h2 className="mt-12 text-2xl font-bold text-slate-900 mb-4">Frequently asked questions</h2>
            <div className="space-y-6">
              {service.faqs.map((f) => (
                <div key={f.q}>
                  <h3 className="font-semibold text-slate-900">{f.q}</h3>
                  <p className="text-slate-600 mt-1">{f.a}</p>
                </div>
              ))}
            </div>
          </article>

          <aside id="enquire" className="min-w-0 scroll-mt-28">
            <QuoteCard
              title={`Get a quote for ${service.name.toLowerCase()}`}
              context={`service-${service.slug}`}
              interest={service.name}
              className="lg:sticky lg:top-28"
            />
          </aside>
        </div>
      </section>

      <Testimonials service={service.slug} />
      <CaseStudies service={service.slug} />

      {pkg && (
        <section className="py-16 bg-slate-50">
          <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-slate-900">Pricing</h2>
            <p className="mt-2 text-slate-600 max-w-2xl">
              Starting prices — your quote depends on building, size and contract length.{" "}
              <Link href="/pricing" className="font-semibold text-brand-700">
                Compare all packages
              </Link>
              .
            </p>
            <div className="mt-8 grid sm:grid-cols-2 gap-8 max-w-3xl">
              <PricingCard name={pkg.name} price={pkg.price} period={pkg.period} features={pkg.features} highlighted />
            </div>
          </div>
        </section>
      )}

      <section className="py-16 bg-white">
        <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8 space-y-12">
          {towns.length > 0 && (
            <div>
              <h2 className="text-xl font-bold text-slate-900">Popular areas for {service.name.toLowerCase()}</h2>
              <div className="mt-4 flex flex-wrap gap-3">
                {towns.map((t) => (
                  <Link
                    key={t.slug}
                    href={`/offices/${t.slug}`}
                    className="rounded-full border border-slate-300 px-4 py-2 text-sm text-slate-700 hover:border-brand-500 hover:text-brand-700"
                  >
                    Office space in {t.name}
                  </Link>
                ))}
                <Link href="/offices" className="px-4 py-2 text-sm font-semibold text-brand-700">
                  All 33 areas →
                </Link>
              </div>
            </div>
          )}

          {buildings.length > 0 && (
            <div>
              <h2 className="text-xl font-bold text-slate-900">Buildings to consider</h2>
              <div className="mt-4 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {buildings.map((b) => (
                  <Link
                    key={b.slug}
                    href={`/office-locations/${b.slug}`}
                    className="rounded-2xl border border-slate-200 p-5 hover:border-brand-500"
                  >
                    <span className="font-semibold text-slate-900">{b.name}</span>
                    <span className="mt-1 block text-sm text-slate-600">{b.blurb}</span>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {guides.length > 0 && (
            <div>
              <h2 className="text-xl font-bold text-slate-900">Helpful guides</h2>
              <ul className="mt-4 grid sm:grid-cols-2 gap-3">
                {guides.map((g) => (
                  <li key={g.slug}>
                    <Link href={`/guides/${g.slug}`} className="text-brand-700 font-medium hover:underline">
                      {g.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div>
            <h2 className="text-xl font-bold text-slate-900">Other services</h2>
            <div className="mt-4 flex flex-wrap gap-3">
              {otherServices.map((s) => (
                <Link
                  key={s.slug}
                  href={`/services/${s.slug}`}
                  className="rounded-full border border-slate-300 px-4 py-2 text-sm text-slate-700 hover:border-brand-500 hover:text-brand-700"
                >
                  {s.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
