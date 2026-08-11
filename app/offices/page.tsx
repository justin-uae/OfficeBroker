import type { Metadata } from "next";
import { TOWNS } from "@/data/towns";
import TownCard from "@/components/TownCard";
import Breadcrumbs from "@/components/Breadcrumbs";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Office Space by Town in Abu Dhabi",
  description:
    "Browse office space by town across Abu Dhabi, from Corniche-facing towers to value-focused mainland districts, and find the right area for your business.",
  path: "/offices",
});

const REGIONS = ["Abu Dhabi Island", "Mainland & Suburbs", "Off-Island & New Communities"] as const;

export default function OfficesIndexPage() {
  return (
    <section className="py-16 bg-white">
      <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Towns" }]} />
        <h1 className="mt-4 text-4xl font-bold text-slate-900">Office Space by Town in Abu Dhabi</h1>
        <p className="mt-3 text-slate-600 max-w-2xl">
          Office Broker lists office rental, coworking, and serviced office space across {TOWNS.length} towns and
          districts in Abu Dhabi, from Corniche-facing towers to value-focused mainland business centres.
        </p>

        {REGIONS.map((region) => {
          const towns = TOWNS.filter((t) => t.region === region);
          if (!towns.length) return null;
          return (
            <div key={region} className="mt-12">
              <h2 className="text-2xl font-bold text-slate-900">{region}</h2>
              <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {towns.map((t) => (
                  <TownCard key={t.slug} town={t} />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
