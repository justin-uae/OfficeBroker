import type { Metadata } from "next";
import Image from "next/image";
import { ABOUT_CONTENT, AMENITIES, SITE } from "@/data/site";
import Breadcrumbs from "@/components/Breadcrumbs";
import Advisors from "@/components/Advisors";
import CaseStudies from "@/components/CaseStudies";
import Testimonials from "@/components/Testimonials";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About Us",
  description:
    "Office Broker helps businesses across Abu Dhabi find the right office space, from coworking desks to private suites. Get in touch to see how we can help.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
    <section className="py-16 bg-white">
      <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About Us" }]} />

        <div className="mt-4 relative h-64 sm:h-80 rounded-3xl overflow-hidden">
          <Image
            src="/images/about/abu-dhabi-skyline.jpg"
            alt="Abu Dhabi city skyline"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-950/70 via-brand-950/10 to-transparent" />
        </div>

        <div className="mt-8 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl font-bold text-slate-900">{ABOUT_CONTENT.heading}</h1>
            <p className="mt-4 text-slate-600 leading-relaxed">{ABOUT_CONTENT.body}</p>
          </div>
          <div className="relative h-64 sm:h-80 rounded-2xl overflow-hidden">
            <Image
              src="/images/about/office-interior.jpg"
              alt="Modern office interior workspace"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="mt-10 grid sm:grid-cols-2 gap-8 max-w-2xl">
          {ABOUT_CONTENT.points.map((p) => (
            <div key={p.title} className="rounded-2xl border border-slate-200 p-6">
              <h2 className="font-semibold text-slate-900">{p.title}</h2>
              <p className="mt-2 text-sm text-slate-600">{p.text}</p>
            </div>
          ))}
        </div>

        <h2 className="mt-16 text-2xl font-bold text-slate-900">Our Amenities</h2>
        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {AMENITIES.map((a) => (
            <div key={a.name} className="rounded-2xl bg-slate-50 p-6 border border-slate-200">
              <h3 className="font-semibold text-slate-900">{a.name}</h3>
              <p className="mt-2 text-sm text-slate-600">{a.blurb}</p>
            </div>
          ))}
        </div>

        <h2 className="mt-16 text-2xl font-bold text-slate-900">Building &amp; Area Benefits</h2>
        <p className="mt-2 text-slate-600 max-w-2xl">
          All of the business centres we have on our books have the below key amenities as standard:
        </p>
        <div className="mt-6 grid sm:grid-cols-3 gap-6 max-w-3xl">
          {ABOUT_CONTENT.buildingBenefits.map((b) => (
            <div key={b.title} className="rounded-2xl bg-slate-50 p-6 border border-slate-200">
              <h3 className="font-semibold text-slate-900">{b.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{b.text}</p>
            </div>
          ))}
        </div>
        <Advisors />
      </div>
    </section>
    <Testimonials />
    <CaseStudies />
    </>
  );
}
