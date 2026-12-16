import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TOWNS } from "@/data/towns";
import { PRICING_PACKAGES, SITE } from "@/data/site";
import { generateTownContent, townMetaTitle, townMetaDescription } from "@/lib/content-generator";
import Breadcrumbs from "@/components/Breadcrumbs";
import ContactForm from "@/components/ContactForm";
import PricingCard from "@/components/PricingCard";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return TOWNS.map((t) => ({ slug: t.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const town = TOWNS.find((t) => t.slug === params.slug);
  if (!town) return {};
  return pageMetadata({
    title: townMetaTitle(town),
    description: townMetaDescription(town),
    path: `/offices/${town.slug}`,
  });
}

export default function TownPage({ params }: { params: { slug: string } }) {
  const town = TOWNS.find((t) => t.slug === params.slug);
  if (!town) return notFound();

  const { paragraphs, faqs } = generateTownContent(town);

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      <section className="bg-brand-950 text-white py-16">
        <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Towns", href: "/offices" },
              { label: town.name },
            ]}
          tone="dark" />
          <h1 className="mt-4 text-4xl font-bold">Office Space for Rent in {town.name}</h1>
          <p className="mt-3 text-brand-200 max-w-2xl">
            Compare {town.officeType} in {town.name}, Abu Dhabi. Coworking from {PRICING_PACKAGES[0].price} AED/month,
            private offices from {PRICING_PACKAGES[1].price} AED/year.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-3 gap-12">
          <article className="lg:col-span-2 prose-content">
            {paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}

            <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
              Frequently Asked Questions about Office Space in {town.name}
            </h2>
            <div className="space-y-6">
              {faqs.map((f) => (
                <div key={f.q}>
                  <h3 className="font-semibold text-slate-900">{f.q}</h3>
                  <p className="text-slate-600 mt-1">{f.a}</p>
                </div>
              ))}
            </div>
          </article>

          <aside className="space-y-8">
            <div className="rounded-2xl border border-slate-200 p-6 sticky top-28">
              <h3 className="font-semibold text-slate-900 mb-4">Enquire about {town.name}</h3>
              <ContactForm context={`town-${town.slug}`} bare />
            </div>
          </aside>
        </div>
      </section>

      <section className="py-16 bg-slate-50">
        <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-slate-900">Pricing for Office Space in {town.name}</h2>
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

      <section className="py-16 bg-white">
        <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-bold text-slate-900">Nearby Areas</h2>
          <div className="mt-6 flex flex-wrap gap-3">
            {town.nearbyTowns.map((name) => {
              const match = TOWNS.find((t) => t.name === name);
              return match ? (
                <Link
                  key={match.slug}
                  href={`/offices/${match.slug}`}
                  className="rounded-full border border-slate-300 px-4 py-2 text-sm text-slate-700 hover:border-brand-500 hover:text-brand-700"
                >
                  Office Space in {match.name}
                </Link>
              ) : null;
            })}
          </div>
        </div>
      </section>
    </>
  );
}
