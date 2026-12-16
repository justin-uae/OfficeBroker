import type { Metadata } from "next";
import { PRICING_PACKAGES, SITE } from "@/data/site";
import PricingCard from "@/components/PricingCard";
import Breadcrumbs from "@/components/Breadcrumbs";
import { pageMetadata } from "@/lib/seo";
import { orgRef, packageOffer } from "@/lib/schema";

export const metadata: Metadata = pageMetadata({
  title: "Office Space Pricing",
  description:
    "Coworking from 350 AED/month and private offices from 22,999 AED/year. Contact Office Broker for a tailored pricing quote.",
  path: "/pricing",
});

export default function PricingPage() {
  const pricingJsonLd = {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    name: "Office Broker office space packages",
    url: `${SITE.url}/pricing/`,
    provider: orgRef,
    itemListElement: PRICING_PACKAGES.map((pkg) => packageOffer(pkg, { url: `${SITE.url}/pricing/` })),
  };

  return (
    <section className="py-16 bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pricingJsonLd) }} />
      <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Office Pricing" }]} />
        <h1 className="mt-4 text-4xl font-bold text-slate-900">Office Space Pricing Packages</h1>
        <p className="mt-3 max-w-2xl text-slate-600">
          Whether you need a coworking desk, a private office, or a meeting room by the hour, find some of our
          best deals below. Prices are not fixed, so get in touch for a tailored quote.
        </p>

        <h2 className="sr-only">Packages</h2>
        <div className="mt-12 grid sm:grid-cols-2 gap-8 max-w-3xl">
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
  );
}
