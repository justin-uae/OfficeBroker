import { publishedTestimonials, type Testimonial } from "@/data/trust";

// Shows real, consented testimonials (data/trust.ts). Filters narrow to a district, building or
// service; with no match it falls back to nothing — never to placeholder quotes.
export default function Testimonials({
  area,
  building,
  service,
  limit = 3,
  heading = "What our clients say",
}: {
  area?: string;
  building?: string;
  service?: string;
  limit?: number;
  heading?: string;
}) {
  const all = publishedTestimonials();
  const filtered = all.filter(
    (t: Testimonial) =>
      (!area || t.area === area) && (!building || t.building === building) && (!service || t.service === service),
  );
  const items = filtered.slice(0, limit);
  if (items.length === 0) return null;

  return (
    <section className="py-12 sm:py-16 bg-white">
      <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-slate-900">{heading}</h2>
        <div className="mt-8 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((t) => (
            <figure key={t.id} className="flex flex-col rounded-2xl border border-slate-200 p-6">
              <blockquote className="flex-1 text-slate-700 leading-relaxed">“{t.quote}”</blockquote>
              <figcaption className="mt-4 text-sm">
                <span className="font-semibold text-slate-900">{t.name}</span>
                {(t.role || t.company) && (
                  <span className="block text-slate-600">{[t.role, t.company].filter(Boolean).join(", ")}</span>
                )}
                <span className="block text-xs text-slate-500 mt-1">
                  {t.sourceUrl ? (
                    <a href={t.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline">
                      {t.source}
                    </a>
                  ) : (
                    t.source
                  )}
                  {" · "}
                  {new Date(`${t.date}-01`).toLocaleDateString("en-GB", { month: "long", year: "numeric" })}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
