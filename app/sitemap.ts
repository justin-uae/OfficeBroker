import { MetadataRoute } from "next";
import { SITE, FEATURED_BUILDINGS } from "@/data/site";
import { TOWNS } from "@/data/towns";
import { GUIDES } from "@/data/guides";

// trailingSlash: true in next.config.js means every route is exported as
// /route/index.html — list the same trailing-slash URL here so crawlers hit
// the canonical page directly instead of following a redirect.
export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    "/",
    "/about/",
    "/pricing/",
    "/contact/",
    "/office-locations/",
    "/offices/",
    "/guides/",
    "/terms/",
    "/privacy/",
  ].map((path) => ({
    url: `${SITE.url}${path}`,
    lastModified: new Date(),
  }));

  const townPages = TOWNS.map((t) => ({
    url: `${SITE.url}/offices/${t.slug}/`,
    lastModified: new Date(),
  }));

  const guidePages = GUIDES.map((g) => ({
    url: `${SITE.url}/guides/${g.slug}/`,
    lastModified: new Date(),
  }));

  const buildingPages = FEATURED_BUILDINGS.map((b) => ({
    url: `${SITE.url}/office-locations/${b.slug}/`,
    lastModified: new Date(),
  }));

  return [...staticPages, ...townPages, ...guidePages, ...buildingPages];
}
