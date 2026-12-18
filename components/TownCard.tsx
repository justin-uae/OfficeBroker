import Image from "next/image";
import Link from "next/link";
import { Town } from "@/data/towns";

export default function TownCard({ town }: { town: Town }) {
  return (
    <Link
      href={`/offices/${town.slug}`}
      className="group block overflow-hidden rounded-2xl border border-slate-200 hover:border-brand-300 hover:shadow-md transition-all"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
        <Image
          src={`/images/towns/${town.slug}.jpg`}
          alt={`Office space in ${town.name}, Abu Dhabi`}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="p-6">
        <span className="text-xs font-semibold uppercase tracking-wide text-accent-700">{town.region}</span>
        <h3 className="mt-2 text-lg font-semibold text-slate-900 group-hover:text-brand-700">
          Office Space in {town.name}
        </h3>
        <p className="mt-2 text-sm text-slate-600 line-clamp-3">
          {town.name} is {town.summary}.
        </p>
        <span className="mt-4 inline-block py-1 text-sm font-semibold text-brand-700">View offices →</span>
      </div>
    </Link>
  );
}
