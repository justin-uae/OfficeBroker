import type { Metadata } from "next";
import { SITE } from "@/data/site";
import Breadcrumbs from "@/components/Breadcrumbs";
import QuoteCard from "@/components/QuoteCard";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact Us",
  description:
    "Speak to an Office Broker advisor about renting office space in Abu Dhabi. Call, WhatsApp, or send us your requirements today.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <section className="py-16 bg-white">
      <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Contact Us" }]} />
        <h1 className="mt-4 text-4xl font-bold text-slate-900">Contact Us</h1>
        <p className="mt-3 max-w-2xl text-slate-600">
          Speak to our office space advisors today and we'll help you find the right office for your business and
          budget anywhere in Abu Dhabi.
        </p>

        <div className="mt-12 grid lg:grid-cols-2 gap-10 lg:gap-12 [&>*]:min-w-0">
          <div className="space-y-6">
            <div>
              <h2 className="font-semibold text-slate-900">Location</h2>
              <p className="text-slate-600">{SITE.address}</p>
              <a href={SITE.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="inline-block py-1 text-sm font-semibold text-brand-700">
                View Location on Google Maps →
              </a>
            </div>
            <div>
              <h2 className="font-semibold text-slate-900">Phone</h2>
              <a href={SITE.phoneHref} className="inline-block py-1 text-slate-600">{SITE.phone}</a>
            </div>
            <div>
              <h2 className="font-semibold text-slate-900">Email</h2>
              <a href={`mailto:${SITE.email}`} className="inline-block py-1 text-slate-600">{SITE.email}</a>
            </div>
            <div>
              <h2 className="font-semibold text-slate-900">WhatsApp</h2>
              <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-block py-1 text-slate-600">
                Chat with us on WhatsApp
              </a>
            </div>
          </div>

          <QuoteCard title="Send us a message" subtitle="Share a few details and an advisor will get back to you with options." context="contact-page" />
        </div>
      </div>
    </section>
  );
}
