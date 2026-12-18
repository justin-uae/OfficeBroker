import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { SITE, PRICING_PACKAGES, AMENITIES, ABOUT_CONTENT, FEATURED_BUILDINGS } from "@/data/site";
import { SERVICES_PAGES } from "@/data/services";
import { faqPage } from "@/lib/schema";
import { TOWNS } from "@/data/towns";
import { GUIDES } from "@/data/guides";
import PricingCard from "@/components/PricingCard";
import TownCard from "@/components/TownCard";
import GuideCard from "@/components/GuideCard";
import QuoteCard from "@/components/QuoteCard";
import Testimonials from "@/components/Testimonials";
import CaseStudies from "@/components/CaseStudies";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Office Space for Rent in Abu Dhabi | Office Broker",
  absoluteTitle: true,
  description:
    "Rent office space in Abu Dhabi: serviced private offices from 22,999 AED/year, coworking from 350 AED/month, virtual offices and meeting rooms across 33 areas.",
  path: "/",
});

const AMENITY_GUIDES: Record<string, string> = {
  "Virtual Offices": "virtual-office-abu-dhabi-explained",
  "24/7 Office Access": "office-space-amenities-explained",
  "Conference Rooms": "meeting-rooms-abu-dhabi-guide",
  "Global Access": "global-access-pass-explained",
  "Discounted Products": "company-formation-and-office-space-abu-dhabi",
  "B2B Opportunities": "abu-dhabi-office-market-overview",
};

const STEPS = [
  {
    title: "Tell us what you need",
    text: "Headcount, preferred area, budget and must-have amenities — by form, phone or WhatsApp.",
  },
  {
    title: "Compare a shortlist",
    text: "We shortlist offices from the business centres we work with and compare what each price really includes.",
  },
  {
    title: "View, sign and move in",
    text: "We arrange viewings and help with the Tawtheeq contract. Furnished offices are usually ready within days.",
  },
];

const HOME_FAQS = [
  {
    q: "How much does office space cost in Abu Dhabi?",
    a: `As a guide, coworking desks start from ${PRICING_PACKAGES[0].price} AED per month and a fully furnished four-person private office on a Tawtheeq contract starts from ${PRICING_PACKAGES[1].price} AED per year. Prices vary by building, area and term.`,
  },
  {
    q: "Which is better for me: coworking, a private office or a virtual office?",
    a: "Coworking is usually cheapest for one to three people; a private office tends to be better value from about four people who need a desk daily; a virtual office suits businesses that mainly need an address for licensing and occasional meeting rooms.",
  },
  {
    q: "Do your offices come with a Tawtheeq contract?",
    a: "Private offices are offered on Tawtheeq-registered contracts, which you typically need for trade licence renewals, employee visas and corporate bank accounts.",
  },
  {
    q: "Which areas of Abu Dhabi do you cover?",
    a: "We cover 33 areas, including the Corniche, Al Maryah Island, Al Reem Island, Hamdan Street, Khalidiyah, Khalifa City, Mussafah, Yas Island and Masdar City.",
  },
];

export default function HomePage() {
  const faqJsonLd = { "@context": "https://schema.org", ...faqPage(HOME_FAQS, `${SITE.url}/`) };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      {/* Hero */}
      <section className="relative bg-brand-950 text-white">
        <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24 grid lg:grid-cols-2 gap-10 lg:gap-12 items-center">
          <div className="min-w-0">
            <span className="inline-block text-xs font-semibold uppercase tracking-wide text-accent-500 mb-3">
              Serviced offices · Coworking · Virtual offices
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">Office Space for Rent in Abu Dhabi</h1>
            <p className="mt-4 text-brand-200 max-w-xl">
              Office Broker helps you compare and rent furnished private offices, coworking desks, virtual offices
              and meeting rooms across Abu Dhabi — one enquiry, a shortlist that fits your team and budget, and help
              with the Tawtheeq contract.
            </p>
            <ul className="mt-6 grid sm:grid-cols-2 gap-2 text-sm text-brand-100 max-w-xl">
              <li>✓ Coworking from {PRICING_PACKAGES[0].price} AED/month</li>
              <li>✓ Private offices from {PRICING_PACKAGES[1].price} AED/year</li>
              <li>✓ Offices across 33 Abu Dhabi areas</li>
              <li>✓ Tawtheeq contracts, no utility bills</li>
            </ul>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/services" className="rounded-full bg-accent-500 px-6 py-3 font-semibold text-brand-950 hover:bg-accent-600 transition-colors">
                Explore Services
              </Link>
              <a href={SITE.phoneHref} data-track-location="home-hero" className="rounded-full border border-white/30 px-6 py-3 font-semibold hover:bg-white/10 transition-colors">
                Call Us: {SITE.phone}
              </a>
            </div>
          </div>
          <QuoteCard context="homepage-hero" />
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold text-slate-900">Our Pricing Packages</h2>
            <p className="mt-3 text-slate-600">
              Find below some of our great deals on office space solutions. Please remember our prices are not fixed
              so for a more in-depth discussion please contact us.
            </p>
          </div>
          <div className="mt-10 grid sm:grid-cols-2 gap-8 max-w-3xl">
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
          <Link href="/pricing" className="mt-8 inline-block py-1 text-sm font-semibold text-brand-700">
            See full pricing details →
          </Link>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-slate-50">
        <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-900 max-w-2xl">Office space solutions for every stage of your business</h2>
          <p className="mt-3 text-slate-600 max-w-2xl">
            From a single desk to a 20-person office, choose the option that fits — or tell us what you need and
            we&apos;ll recommend one.
          </p>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES_PAGES.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="group flex flex-col rounded-2xl bg-white border border-slate-200 p-6 hover:border-brand-500 transition-colors"
              >
                <h3 className="font-semibold text-slate-900 group-hover:text-brand-700">{s.h1}</h3>
                <p className="mt-2 text-sm text-slate-600 flex-1">{s.summary}</p>
                <span className="mt-4 text-sm font-semibold text-brand-700">Learn more →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-900">How it works</h2>
          <ol className="mt-10 grid md:grid-cols-3 gap-6">
            {STEPS.map((step, i) => (
              <li key={step.title} className="rounded-2xl border border-slate-200 p-6">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-700 text-sm font-bold text-white">
                  {i + 1}
                </span>
                <h3 className="mt-4 font-semibold text-slate-900">{step.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* About */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-sm font-semibold uppercase tracking-wide text-accent-700">About Us</span>
            <h2 className="mt-2 text-3xl font-bold text-slate-900">{ABOUT_CONTENT.heading}</h2>
            <p className="mt-4 text-slate-600 leading-relaxed">{ABOUT_CONTENT.body}</p>
            <div className="mt-6 grid sm:grid-cols-2 gap-6">
              {ABOUT_CONTENT.points.map((p) => (
                <div key={p.title}>
                  <h3 className="font-semibold text-slate-900">{p.title}</h3>
                  <p className="text-sm text-slate-600">{p.text}</p>
                </div>
              ))}
            </div>
            <Link href="/about" className="mt-6 inline-block py-1 text-sm font-semibold text-brand-700">
              More About Us →
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="relative aspect-square rounded-2xl overflow-hidden">
              <Image
                src="/images/about/abu-dhabi-skyline.jpg"
                alt="Abu Dhabi city skyline"
                fill
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-square rounded-2xl overflow-hidden mt-8">
              <Image
                src="/images/about/office-interior.jpg"
                alt="Modern office interior workspace"
                fill
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Amenities */}
      <section className="py-20 bg-slate-50">
        <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-900 max-w-2xl">Our Amenities</h2>
          <p className="mt-3 text-slate-600 max-w-2xl">
            Please find below some of the amenities we offer at our business centre locations across the beautiful
            emirate of Abu Dhabi.
          </p>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {AMENITIES.map((a) => (
              <div key={a.name} className="rounded-2xl bg-white p-6 border border-slate-200">
                <h3 className="font-semibold text-slate-900">{a.name}</h3>
                <p className="mt-2 text-sm text-slate-600">{a.blurb}</p>
                {AMENITY_GUIDES[a.name] && (
                  <Link
                    href={`/guides/${AMENITY_GUIDES[a.name]}`}
                    className="mt-4 inline-block py-1 text-sm font-semibold text-brand-700"
                  >
                    Learn More →
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured buildings */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-900">Featured Office Locations</h2>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURED_BUILDINGS.map((b) => (
              <div key={b.name} className="rounded-2xl border border-slate-200 p-6">
                <h3 className="font-semibold text-slate-900">{b.name}</h3>
                <p className="mt-2 text-sm text-slate-600">{b.blurb}</p>
                <Link href={`/office-locations/${b.slug}`} className="mt-4 inline-block py-1 text-sm font-semibold text-brand-700">
                  View Details →
                </Link>
              </div>
            ))}
          </div>
          <Link href="/office-locations" className="mt-8 inline-block py-1 text-sm font-semibold text-brand-700">
            View all office locations →
          </Link>
        </div>
      </section>

      {/* Towns */}
      <section className="py-20 bg-slate-50">
        <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-900">Office Space by Area in Abu Dhabi</h2>
          <p className="mt-3 text-slate-600 max-w-2xl">
            Browse office options across {TOWNS.length} areas of Abu Dhabi.
          </p>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {TOWNS.slice(0, 6).map((t) => (
              <TownCard key={t.slug} town={t} />
            ))}
          </div>
          <Link href="/offices" className="mt-8 inline-block py-1 text-sm font-semibold text-brand-700">
            View all {TOWNS.length} areas →
          </Link>
        </div>
      </section>

      {/* Guides */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-900">Office Space Guides</h2>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {GUIDES.slice(0, 6).map((g) => (
              <GuideCard key={g.slug} guide={g} />
            ))}
          </div>
          <Link href="/guides" className="mt-8 inline-block py-1 text-sm font-semibold text-brand-700">
            View all guides →
          </Link>
        </div>
      </section>

      <Testimonials />
      <CaseStudies />

      {/* FAQ */}
      <section className="py-20 bg-slate-50">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-900">Frequently asked questions</h2>
          <div className="mt-8 space-y-6">
            {HOME_FAQS.map((f) => (
              <div key={f.q}>
                <h3 className="font-semibold text-slate-900">{f.q}</h3>
                <p className="mt-1 text-slate-600">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-brand-950 text-white">
        <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold">
            We don't just provide office solutions — we help build businesses grow stronger.
          </h2>
          <p className="mt-3 text-brand-200">For a free consultation with our office advisors please give us a call.</p>
          <a href={SITE.phoneHref} data-track-location="home-cta" className="mt-8 inline-block rounded-full bg-accent-500 px-8 py-3 font-semibold text-brand-950 hover:bg-accent-600">
            Call {SITE.phone}
          </a>
        </div>
      </section>
    </>
  );
}
