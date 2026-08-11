import type { Metadata } from "next";
import { GUIDES } from "@/data/guides";
import GuideCard from "@/components/GuideCard";
import Breadcrumbs from "@/components/Breadcrumbs";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Office Space Guides for Abu Dhabi Businesses",
  description:
    "Guides covering everything from Tawtheeq contracts to coworking vs private offices, written for businesses renting office space in Abu Dhabi.",
  path: "/guides",
});

export default function GuidesIndexPage() {
  const categories = Array.from(new Set(GUIDES.map((g) => g.category)));

  return (
    <section className="py-16 bg-white">
      <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Guides" }]} />
        <h1 className="mt-4 text-4xl font-bold text-slate-900">Office Space Guides</h1>
        <p className="mt-3 text-slate-600 max-w-2xl">
          Practical guides on renting, comparing, and managing office space in Abu Dhabi — from your first coworking
          desk to negotiating a multi-year private office lease.
        </p>

        {categories.map((cat) => (
          <div key={cat} className="mt-12">
            <h2 className="text-2xl font-bold text-slate-900">{cat}</h2>
            <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {GUIDES.filter((g) => g.category === cat).map((g) => (
                <GuideCard key={g.slug} guide={g} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
