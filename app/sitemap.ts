import { MetadataRoute } from "next";
import { SITE, FEATURED_BUILDINGS } from "@/data/site";
import { TOWNS } from "@/data/towns";
import { GUIDES } from "@/data/guides";
import { lastModified } from "@/lib/lastmod";

// trailingSlash: true in next.config.js means every route is exported as
// /route/index.html — list the same trailing-slash URL here so crawlers hit
// the canonical page directly instead of following a redirect.
//
// lastmod comes from the files each page is actually built from (see lib/lastmod.ts),
// so it only moves when that page's content or template changes.

// Shared chrome (layout, header, footer) is deliberately left out: changing it alters every
// page's HTML but not its content, and bumping all 75 dates at once is what we're avoiding.
const entry = (path: string, files: string[]): MetadataRoute.Sitemap[number] => {
  const lastmod = lastModified(...files);
  return { url: `${SITE.url}${path}`, ...(lastmod ? { lastModified: lastmod } : {}) };
};

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    entry("/", ["app/page.tsx", "data/site.ts", "data/towns.ts", "data/guides.ts"]),
    entry("/about/", ["app/about/page.tsx", "data/site.ts"]),
    entry("/pricing/", ["app/pricing/page.tsx", "data/site.ts"]),
    entry("/contact/", ["app/contact/page.tsx", "data/site.ts"]),
    entry("/office-locations/", ["app/office-locations/page.tsx", "data/site.ts"]),
    entry("/offices/", ["app/offices/page.tsx", "data/towns.ts"]),
    entry("/guides/", ["app/guides/page.tsx", "data/guides.ts"]),
    entry("/terms/", ["app/terms/page.tsx"]),
    entry("/privacy/", ["app/privacy/page.tsx"]),
  ];

  const townPages = TOWNS.map((t) =>
    entry(`/offices/${t.slug}/`, ["app/offices/[slug]/page.tsx", "data/towns.ts", "lib/content-generator.ts"]),
  );

  const guidePages = GUIDES.map((g) => entry(`/guides/${g.slug}/`, ["app/guides/[slug]/page.tsx", "data/guides.ts"]));

  const buildingPages = FEATURED_BUILDINGS.map((b) =>
    entry(`/office-locations/${b.slug}/`, ["app/office-locations/[slug]/page.tsx", "data/site.ts"]),
  );

  return [...staticPages, ...townPages, ...guidePages, ...buildingPages];
}
