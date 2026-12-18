import type { Metadata } from "next";
import Link from "next/link";
import { PRICING_PACKAGES, SITE } from "@/data/site";
import PricingCard from "@/components/PricingCard";
import Breadcrumbs from "@/components/Breadcrumbs";
import { pageMetadata } from "@/lib/seo";
import { faqPage, orgRef, packageOffer } from "@/lib/schema";

export const metadata: Metadata = pageMetadata({
  title: "Office Space Prices in Abu Dhabi – Compare Packages",
  description:
    "Compare Abu Dhabi office prices: coworking from 350 AED/month, private offices from 22,999 AED/year, plus virtual offices and meeting rooms.",
  path: "/pricing",
});

const [coworking, privateOffice] = PRICING_PACKAGES;

// Comparison table. Values come from the package feature lists in data/site.ts and the service
// pages in data/services.ts; "Ask us" marks anything that depends on the building or hasn't been
// published, rather than guessing.
const COLUMNS = [
  { name: "Coworking", href: "/services/coworking-space-abu-dhabi" },
  { name: "Private Office", href: "/services/serviced-offices-abu-dhabi" },
  { name: "Virtual Office", href: "/services/virtual-office-abu-dhabi" },
  { name: "Meeting Rooms", href: "/services/meeting-rooms-abu-dhabi" },
];

const ROWS: { label: string; values: string[] }[] = [
  {
    label: "Starting price",
    values: [`${coworking.price} AED / month`, `${privateOffice.price} AED / year`, "On request", "On request"],
  },
  { label: "Best for", values: ["1–3 people", "2–20 people", "Address only", "Occasional meetings"] },
  { label: "Your own lockable office", values: ["—", "✓", "—", "—"] },
  { label: "Desk space", values: ["Shared or dedicated", "✓ (4-person office)", "—", "—"] },
  { label: "Business address", values: ["Ask us", "✓", "✓", "—"] },
  { label: "Tawtheeq contract", values: ["Ask us", "✓", "Ask us", "—"] },
  { label: "Meeting rooms", values: ["✓", "✓", "When needed", "Hourly / daily"] },
  { label: "Fibre internet", values: ["✓", "✓", "—", "✓"] },
  { label: "Utilities included", values: ["✓", "✓", "—", "—"] },
  { label: "24-hour card access", values: ["✓", "✓", "—", "—"] },
  { label: "Furnished", values: ["✓", "✓", "—", "✓"] },
];

const PRICING_FAQS = [
  {
    q: "Are your prices fixed?",
    a: "No. The prices shown are starting points. Your quote depends on the building, office size, contract length and what's included, so contact us for a price for your exact requirements.",
  },
  {
    q: "What is included in the private office price?",
    a: `The ${privateOffice.price} AED/year package is a fully furnished four-person office on a Tawtheeq contract, including fibre internet, meeting room access, daily cleaning, tea and coffee, an office boy, 24-hour access, CCTV security, reception areas and parking permits, with no separate utility bills.`,
  },
  {
    q: "Is coworking or a private office cheaper?",
    a: "For one to three people coworking is usually cheaper, because you pay per desk. From around four people who need a desk every day, a private office tends to be better value and gives you privacy.",
  },
  {
    q: "How much do virtual offices and meeting rooms cost?",
    a: "Both vary by building — and for meeting rooms, by room size and duration — so we quote them on request.",
  },
];

export default function PricingPage() {
  const url = `${SITE.url}/pricing/`;
  const pricingJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "OfferCatalog",
        name: "Office Broker office space packages",
        url,
        provider: orgRef,
        itemListElement: PRICING_PACKAGES.map((pkg) => packageOffer(pkg, { url })),
      },
      faqPage(PRICING_FAQS, url),
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pricingJsonLd) }} />
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Office Pricing" }]} />
          <h1 className="mt-4 text-4xl font-bold text-slate-900">Office Space Prices in Abu Dhabi</h1>
          <p className="mt-3 max-w-2xl text-slate-600">
            Whether you need a coworking desk, a private office, a virtual office or a meeting room by the hour, compare
            the options below. Prices are starting points, not fixed —{" "}
            <Link href="/contact" className="font-semibold text-brand-700">
              get in touch for a tailored quote
            </Link>
            .
          </p>

          <h2 className="mt-12 text-2xl font-bold text-slate-900">Compare options</h2>
          <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full min-w-[640px] text-sm">
              <caption className="sr-only">Comparison of office space options and starting prices in Abu Dhabi</caption>
              <thead className="bg-slate-50">
                <tr>
                  <th scope="col" className="p-4 text-left font-semibold text-slate-700">
                    <span className="sr-only">Feature</span>
                  </th>
                  {COLUMNS.map((c) => (
                    <th key={c.name} scope="col" className="p-4 text-left font-semibold text-slate-900">
                      <Link href={c.href} className="inline-block py-1 hover:text-brand-700">
                        {c.name}
                      </Link>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {ROWS.map((row) => (
                  <tr key={row.label}>
                    <th scope="row" className="p-4 text-left font-medium text-slate-700">
                      {row.label}
                    </th>
                    {row.values.map((v, i) => (
                      <td key={i} className={`p-4 ${i === 1 ? "bg-brand-50/60 font-medium text-slate-900" : "text-slate-700"}`}>
                        {v}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2 className="mt-16 text-2xl font-bold text-slate-900">Packages</h2>
          <div className="mt-6 grid sm:grid-cols-2 gap-8 max-w-3xl">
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

          <div className="mt-16 max-w-3xl">
            <h2 className="text-2xl font-bold text-slate-900">Pricing questions</h2>
            <div className="mt-6 space-y-6">
              {PRICING_FAQS.map((f) => (
                <div key={f.q}>
                  <h3 className="font-semibold text-slate-900">{f.q}</h3>
                  <p className="mt-1 text-slate-600">{f.a}</p>
                </div>
              ))}
            </div>
            <p className="mt-8 text-slate-600">
              Want to understand what drives prices? Read our guides on{" "}
              <Link href="/guides/average-cost-of-office-space-abu-dhabi" className="font-semibold text-brand-700">
                the average cost of office space in Abu Dhabi
              </Link>{" "}
              and{" "}
              <Link href="/guides/negotiating-office-rent-abu-dhabi" className="font-semibold text-brand-700">
                negotiating office rent
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
