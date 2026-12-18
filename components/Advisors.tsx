import Image from "next/image";
import { ADVISORS } from "@/data/trust";
import { SITE } from "@/data/site";
import { ORG_ID } from "@/lib/schema";

// Advisor profiles from data/trust.ts, with Person structured data. Renders nothing until real
// advisors are added.
export default function Advisors() {
  if (ADVISORS.length === 0) return null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": ADVISORS.map((a) => ({
      "@type": "Person",
      "@id": `${SITE.url}/about/#${a.slug}`,
      name: a.name,
      jobTitle: a.role,
      description: a.bio,
      worksFor: { "@id": ORG_ID },
      knowsLanguage: a.languages,
      ...(a.photo ? { image: `${SITE.url}${a.photo}` } : {}),
      ...(a.linkedin ? { sameAs: [a.linkedin] } : {}),
    })),
  };

  return (
    <section className="mt-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <h2 className="text-2xl font-bold text-slate-900">Meet our office space advisors</h2>
      <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {ADVISORS.map((a) => (
          <article key={a.slug} id={a.slug} className="scroll-mt-28 rounded-2xl border border-slate-200 p-6">
            <div className="flex items-center gap-4">
              {a.photo && (
                <Image src={a.photo} alt={a.name} width={64} height={64} className="h-16 w-16 rounded-full object-cover" />
              )}
              <div>
                <h3 className="font-semibold text-slate-900">{a.name}</h3>
                <p className="text-sm text-slate-600">{a.role}</p>
              </div>
            </div>
            <p className="mt-4 text-sm text-slate-700">{a.bio}</p>
            <p className="mt-3 text-xs text-slate-600">Languages: {a.languages.join(", ")}</p>
            {a.linkedin && (
              <a href={a.linkedin} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block py-1 text-sm font-semibold text-brand-700">
                LinkedIn →
              </a>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
