import Link from "next/link";
import { Guide } from "@/data/guides";

export default function GuideCard({ guide }: { guide: Guide }) {
  return (
    <Link
      href={`/guides/${guide.slug}`}
      className="group block rounded-2xl border border-slate-200 p-6 hover:border-brand-300 hover:shadow-md transition-all"
    >
      <span className="text-xs font-semibold uppercase tracking-wide text-accent-700">{guide.category}</span>
      <h3 className="mt-2 text-lg font-semibold text-slate-900 group-hover:text-brand-700">{guide.title}</h3>
      <p className="mt-2 text-sm text-slate-600 line-clamp-3">{guide.excerpt}</p>
      <span className="mt-4 inline-block py-1 text-sm font-semibold text-brand-700">Read guide →</span>
    </Link>
  );
}
