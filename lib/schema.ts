import { SITE, PRICING_PACKAGES } from "@/data/site";

// One Organization node is declared in app/layout.tsx under this @id; every other JSON-LD block
// points at it by reference instead of re-declaring a second, slightly different "Office Broker".
export const ORG_ID = `${SITE.url}/#organization`;
export const WEBSITE_ID = `${SITE.url}/#website`;
export const orgRef = { "@id": ORG_ID };

type Package = (typeof PRICING_PACKAGES)[number];

/**
 * A package as a schema.org Offer: what is offered (a Service), who offers it (Office Broker),
 * and a "from" price per month or per year. Prices on the site are starting points
 * ("Prices are not fixed"), so this states a unit price only — no stock status or expiry
 * date that nobody has actually confirmed.
 */
export function packageOffer(pkg: Package, opts: { url: string; location?: { name: string; url: string } }) {
  return {
    "@type": "Offer",
    name: pkg.name,
    url: opts.url,
    priceCurrency: "AED",
    price: pkg.price.replace(/,/g, ""),
    priceSpecification: {
      "@type": "UnitPriceSpecification",
      price: pkg.price.replace(/,/g, ""),
      priceCurrency: "AED",
      unitCode: pkg.unitCode,
      unitText: pkg.unitCode === "MON" ? "month" : "year",
    },
    offeredBy: orgRef,
    itemOffered: {
      "@type": "Service",
      name: opts.location ? `${pkg.name} at ${opts.location.name}` : pkg.name,
      serviceType: pkg.serviceType,
      provider: orgRef,
      areaServed: { "@type": "City", name: "Abu Dhabi" },
      ...(opts.location
        ? { availableChannel: { "@type": "ServiceChannel", serviceLocation: { "@type": "Place", name: opts.location.name, url: opts.location.url } } }
        : {}),
    },
  };
}

/** FAQPage node for a list of question/answer pairs that are visible on the page. */
export function faqPage(faqs: { q: string; a: string }[], url: string) {
  return {
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}
