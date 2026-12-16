import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GUIDES } from "@/data/guides";
import { SITE } from "@/data/site";
import { withTrailingSlash } from "@/lib/seo";
import Breadcrumbs from "@/components/Breadcrumbs";
import ContactForm from "@/components/ContactForm";
import { pageMetadata } from "@/lib/seo";
import { orgRef } from "@/lib/schema";
import { lastModified } from "@/lib/lastmod";

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const guide = GUIDES.find((g) => g.slug === params.slug);
  if (!guide) return {};
  return pageMetadata({
    title: guide.title,
    description: guide.excerpt,
    path: `/guides/${guide.slug}`,
  });
}

export default function GuidePage({ params }: { params: { slug: string } }) {
  const guide = GUIDES.find((g) => g.slug === params.slug);
  if (!guide) return notFound();

  const articleUrl = `${SITE.url}${withTrailingSlash(`/guides/${guide.slug}`)}`;
  const dateModified = lastModified("data/guides.ts");
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.excerpt,
    articleSection: guide.category,
    mainEntityOfPage: articleUrl,
    inLanguage: "en-AE",
    ...(dateModified ? { dateModified: dateModified.toISOString() } : {}),
    author: orgRef,
    publisher: orgRef,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />

      <section className="bg-brand-950 text-white py-16">
        <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Guides", href: "/guides" },
              { label: guide.title },
            ]}
          tone="dark" />
          <span className="mt-4 inline-block text-xs font-semibold uppercase tracking-wide text-accent-500">
            {guide.category}
          </span>
          <h1 className="mt-2 text-4xl font-bold max-w-3xl">{guide.title}</h1>
          <p className="mt-3 text-brand-200 max-w-2xl">{guide.excerpt}</p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-3 gap-12">
          <article className="lg:col-span-2 prose-content">
            {guide.sections.map((s) => (
              <div key={s.heading} className="mb-8">
                <h2 className="text-xl font-bold text-slate-900 mb-2">{s.heading}</h2>
                <p className="text-slate-700 leading-relaxed">{s.body}</p>
              </div>
            ))}
          </article>

          <aside>
            <div className="rounded-2xl border border-slate-200 p-6 sticky top-28">
              <h3 className="font-semibold text-slate-900 mb-4">Have a question?</h3>
              <ContactForm context={`guide-${guide.slug}`} bare />
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
