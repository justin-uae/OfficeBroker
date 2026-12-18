import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { GUIDES } from "@/data/guides";
import { SERVICES_PAGES, servicesForGuide } from "@/data/services";
import { guideReviewer } from "@/data/trust";
import { SITE } from "@/data/site";
import Breadcrumbs from "@/components/Breadcrumbs";
import QuoteCard from "@/components/QuoteCard";
import { pageMetadata, withTrailingSlash } from "@/lib/seo";
import { orgRef } from "@/lib/schema";
import { lastModified } from "@/lib/lastmod";

export const dynamicParams = false;

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const guide = GUIDES.find((g) => g.slug === params.slug);
  if (!guide) return {};
  return pageMetadata({
    title: guide.metaTitle ?? guide.title,
    description: guideDescription(guide.excerpt, guide.takeaways?.[0]),
    path: `/guides/${guide.slug}`,
  });
}

// Excerpt plus the first takeaway when both fit in ~160 characters; never cut mid-sentence.
function guideDescription(excerpt: string, takeaway?: string) {
  const combined = takeaway ? `${excerpt} ${takeaway}` : excerpt;
  return combined.length <= 160 ? combined : excerpt;
}

const anchor = (heading: string) =>
  heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export default function GuidePage({ params }: { params: { slug: string } }) {
  const guide = GUIDES.find((g) => g.slug === params.slug);
  if (!guide) return notFound();

  const articleUrl = `${SITE.url}${withTrailingSlash(`/guides/${guide.slug}`)}`;
  const dateModified = lastModified("data/guides.ts");
  const updatedLabel = dateModified?.toLocaleDateString("en-GB", { month: "long", year: "numeric" });
  const reviewer = guideReviewer(guide.slug);
  // Services that cite this guide; guides no service cites fall back to the general rental page.
  const cited = servicesForGuide(guide.slug);
  const relatedServices = cited.length > 0 ? cited : SERVICES_PAGES.slice(0, 1);
  const moreInCategory = GUIDES.filter((g) => g.category === guide.category && g.slug !== guide.slug).slice(0, 3);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.excerpt,
    articleSection: guide.category,
    mainEntityOfPage: articleUrl,
    inLanguage: "en-AE",
    ...(dateModified ? { dateModified: dateModified.toISOString() } : {}),
    // A named, real advisor is credited only once one exists in data/trust.ts.
    author: reviewer
      ? { "@type": "Person", "@id": `${SITE.url}/about/#${reviewer.slug}`, name: reviewer.name, jobTitle: reviewer.role }
      : orgRef,
    publisher: orgRef,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />

      <section className="bg-brand-950 text-white py-12 sm:py-16">
        <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            tone="dark"
            items={[{ label: "Home", href: "/" }, { label: "Guides", href: "/guides" }, { label: guide.title }]}
          />
          <span className="mt-4 inline-block text-xs font-semibold uppercase tracking-wide text-accent-500">
            {guide.category}
          </span>
          <h1 className="mt-2 text-3xl sm:text-4xl font-bold max-w-3xl">{guide.title}</h1>
          <p className="mt-3 text-brand-200 max-w-2xl">{guide.excerpt}</p>
          <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-brand-200">
            {reviewer ? (
              <span className="flex items-center gap-2">
                {reviewer.photo && (
                  <Image src={reviewer.photo} alt="" width={28} height={28} className="h-7 w-7 rounded-full object-cover" />
                )}
                Reviewed by{" "}
                <Link href={`/about/#${reviewer.slug}`} className="font-semibold text-white underline">
                  {reviewer.name}
                </Link>
                , {reviewer.role}
              </span>
            ) : (
              <span>By the Office Broker team</span>
            )}
            {updatedLabel && <span aria-hidden="true">·</span>}
            {updatedLabel && <span>Updated {updatedLabel}</span>}
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-white">
        <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-3 gap-10 lg:gap-12">
          <article className="lg:col-span-2 min-w-0">
            {guide.intro && <p className="text-lg text-slate-700 leading-relaxed">{guide.intro}</p>}

            {guide.takeaways && guide.takeaways.length > 0 && (
              <div className="mt-8 rounded-2xl border border-brand-100 bg-brand-50 p-5 sm:p-6">
                <h2 className="text-lg font-bold text-brand-900">Key takeaways</h2>
                <ul className="mt-3 space-y-2">
                  {guide.takeaways.map((t) => (
                    <li key={t} className="flex items-start gap-2 text-slate-800">
                      <span className="mt-0.5 text-brand-700" aria-hidden="true">✓</span>
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {guide.sections.length > 3 && (
              <nav aria-label="In this guide" className="mt-8">
                <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-600">In this guide</h2>
                <ol className="mt-3 grid sm:grid-cols-2 gap-x-6 gap-y-1.5 text-sm">
                  {guide.sections.map((s) => (
                    <li key={s.heading}>
                      <a href={`#${anchor(s.heading)}`} className="text-brand-700 hover:underline">
                        {s.heading}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}

            <div className="mt-10">
              {guide.sections.map((s) => (
                <section key={s.heading} id={anchor(s.heading)} className="mb-8 scroll-mt-28">
                  <h2 className="text-xl font-bold text-slate-900 mb-2">{s.heading}</h2>
                  <p className="text-slate-700 leading-relaxed">{s.body}</p>
                </section>
              ))}
            </div>

            {guide.category === "Legal & Compliance" && (
              <p className="text-sm text-slate-600 border-l-4 border-slate-200 pl-4">
                This guide is general information, not legal advice. Licensing rules change — confirm current
                requirements with the relevant authority or a licensed business setup advisor.
              </p>
            )}

            <div className="mt-12 rounded-2xl bg-slate-50 p-5 sm:p-6">
              <h2 className="text-lg font-bold text-slate-900">Ready to find an office?</h2>
              <ul className="mt-3 space-y-3">
                {relatedServices.map((s) => (
                  <li key={s.slug}>
                    <Link href={`/services/${s.slug}`} className="font-semibold text-brand-700 hover:underline">
                      {s.h1} →
                    </Link>
                    <span className="block text-sm text-slate-600">{s.summary}</span>
                  </li>
                ))}
              </ul>
            </div>

            {moreInCategory.length > 0 && (
              <div className="mt-10">
                <h2 className="text-lg font-bold text-slate-900">More {guide.category.toLowerCase()} guides</h2>
                <ul className="mt-3 space-y-2">
                  {moreInCategory.map((g) => (
                    <li key={g.slug}>
                      <Link href={`/guides/${g.slug}`} className="text-brand-700 hover:underline">
                        {g.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </article>

          <aside className="min-w-0">
            <QuoteCard
              title="Have a question?"
              subtitle="Ask an advisor about anything in this guide, or get matching office options."
              context={`guide-${guide.slug}`}
              interest={cited.length === 1 ? cited[0].name : undefined}
              className="lg:sticky lg:top-28"
            />
          </aside>
        </div>
      </section>
    </>
  );
}
