import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { SITE, PRICING_PACKAGES, SERVICES, AMENITIES, ABOUT_CONTENT, FEATURED_BUILDINGS } from "@/data/site";
import { TOWNS } from "@/data/towns";
import { GUIDES } from "@/data/guides";
import PricingCard from "@/components/PricingCard";
import TownCard from "@/components/TownCard";
import GuideCard from "@/components/GuideCard";
import ContactForm from "@/components/ContactForm";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Office Space Rental Abu Dhabi | Coworking & Virtual Offices",
  description:
    "Find and rent office space in Abu Dhabi, from coworking desks to private suites and virtual offices. Compare prices and book with Office Broker today.",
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

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-brand-950 text-white">
        <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8 py-24 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-block text-xs font-semibold uppercase tracking-wide text-accent-500 mb-3">
              Office Space Rental Abu Dhabi
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">Office Space Rental in Abu Dhabi</h1>
            <p className="mt-4 text-lg text-brand-200">{SITE.subTagline}</p>
            <p className="mt-4 text-brand-200 max-w-xl">
              Office Broker is Abu Dhabi's trusted partner for coworking desks, private offices, virtual offices,
              and meeting rooms — whatever your business needs, we'll help you find the right space quickly and
              at the right price.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/contact" className="rounded-full bg-accent-500 px-6 py-3 font-semibold text-brand-950 hover:bg-accent-600 transition-colors">
                Send a Message
              </Link>
              <a href={SITE.phoneHref} className="rounded-full border border-white/30 px-6 py-3 font-semibold hover:bg-white/10 transition-colors">
                Call Us: {SITE.phone}
              </a>
            </div>
          </div>
          <div className="rounded-2xl bg-white p-6">
            <h2 className="text-slate-900 font-semibold mb-4">Request a Call Back</h2>
            <ContactForm context="homepage-hero" bare />
          </div>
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
          <Link href="/pricing" className="mt-8 inline-block text-sm font-semibold text-brand-700">
            See full pricing details →
          </Link>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-slate-50">
        <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-900 max-w-2xl">
            We offer you the most creative and cost effective office space solutions
          </h2>
          <p className="mt-3 text-slate-600 max-w-2xl">
            Team up with Office Broker and save time and money by finding the most suitable office for your new or
            existing business.
          </p>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.map((s) => (
              <div key={s.name} className="rounded-2xl bg-white border border-slate-200 p-6">
                <h3 className="font-semibold text-slate-900">{s.name}</h3>
                <p className="mt-2 text-sm text-slate-600">{s.blurb}</p>
              </div>
            ))}
          </div>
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
            <Link href="/about" className="mt-6 inline-block text-sm font-semibold text-brand-700">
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
                    className="mt-4 inline-block text-sm font-semibold text-brand-700"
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
                <Link href={`/office-locations/${b.slug}`} className="mt-4 inline-block text-sm font-semibold text-brand-700">
                  View Details →
                </Link>
              </div>
            ))}
          </div>
          <Link href="/office-locations" className="mt-8 inline-block text-sm font-semibold text-brand-700">
            View all office locations →
          </Link>
        </div>
      </section>

      {/* Towns */}
      <section className="py-20 bg-slate-50">
        <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-900">Office Space by Town in Abu Dhabi</h2>
          <p className="mt-3 text-slate-600 max-w-2xl">
            Browse office rental options across {TOWNS.length}+ towns and districts across Abu Dhabi.
          </p>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {TOWNS.slice(0, 6).map((t) => (
              <TownCard key={t.slug} town={t} />
            ))}
          </div>
          <Link href="/offices" className="mt-8 inline-block text-sm font-semibold text-brand-700">
            View all {TOWNS.length} towns →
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
          <Link href="/guides" className="mt-8 inline-block text-sm font-semibold text-brand-700">
            View all guides →
          </Link>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-brand-950 text-white">
        <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold">
            We don't just provide office solutions — we help build businesses grow stronger.
          </h2>
          <p className="mt-3 text-brand-200">For a free consultation with our office advisors please give us a call.</p>
          <a href={SITE.phoneHref} className="mt-8 inline-block rounded-full bg-accent-500 px-8 py-3 font-semibold text-brand-950 hover:bg-accent-600">
            Call {SITE.phone}
          </a>
        </div>
      </section>
    </>
  );
}
