import Link from "next/link";
import { SITE } from "@/data/site";
import { withTrailingSlash } from "@/lib/seo";

export interface Crumb {
  label: string;
  href?: string;
}

// tone="dark" for breadcrumbs placed on the navy hero bands: the default slate-500/700 text
// drops to ~3:1 and ~1.6:1 contrast there.
export default function Breadcrumbs({ items, tone = "light" }: { items: Crumb[]; tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.label,
      ...(item.href ? { item: `${SITE.url}${withTrailingSlash(item.href)}` } : {}),
    })),
  };

  return (
    <nav aria-label="Breadcrumb" className={`text-sm ${dark ? "text-brand-200" : "text-slate-600"}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((item, i) => (
          <li key={i} className="flex items-center gap-1.5">
            {item.href ? (
              <Link href={item.href} className={`inline-block py-1 ${dark ? "hover:text-white" : "hover:text-brand-700"}`}>{item.label}</Link>
            ) : (
              <span aria-current="page" className={dark ? "text-white" : "text-slate-900"}>{item.label}</span>
            )}
            {i < items.length - 1 && <span aria-hidden="true">/</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
