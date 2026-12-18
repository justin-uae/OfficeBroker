import Link from "next/link";
import { publishedCaseStudies } from "@/data/trust";
import { TOWNS } from "@/data/towns";

// Real client case studies from data/trust.ts. Renders nothing until one exists.
export default function CaseStudies({ service, limit = 3 }: { service?: string; limit?: number }) {
  const items = publishedCaseStudies()
    .filter((c) => !service || c.service === service)
    .slice(0, limit);
  if (items.length === 0) return null;

  return (
    <section className="py-12 sm:py-16 bg-slate-50">
      <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-slate-900">Client case studies</h2>
        <div className="mt-8 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((c) => {
            const town = TOWNS.find((t) => t.slug === c.area);
            return (
              <article key={c.slug} className="rounded-2xl border border-slate-200 bg-white p-6">
                <h3 className="font-semibold text-slate-900">{c.title}</h3>
                <p className="mt-1 text-xs text-slate-600">
                  {[c.client, c.teamSize, town?.name].filter(Boolean).join(" · ")}
                </p>
                <dl className="mt-4 space-y-3 text-sm">
                  <div>
                    <dt className="font-semibold text-slate-800">Challenge</dt>
                    <dd className="text-slate-600">{c.challenge}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-slate-800">What we did</dt>
                    <dd className="text-slate-600">{c.solution}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-slate-800">Result</dt>
                    <dd className="text-slate-600">{c.outcome}</dd>
                  </div>
                </dl>
                {town && (
                  <Link href={`/offices/${town.slug}`} className="mt-4 inline-block py-1 text-sm font-semibold text-brand-700">
                    Offices in {town.name} →
                  </Link>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
