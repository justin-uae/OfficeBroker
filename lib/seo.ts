import type { Metadata } from "next";

// next.config.js sets trailingSlash: true so static export emits /route/index.html —
// canonical/OG URLs must end in "/" too, or crawlers take a redirect hop on every page.
export function withTrailingSlash(path: string): string {
  return path.endsWith("/") ? path : `${path}/`;
}

/** Builds matching canonical + Open Graph + Twitter fields from a page's own title/description. */
// absoluteTitle: use the title as-is instead of appending the layout's "| Office Broker" template
// (for titles that already carry the brand, or are written to fit the ~60-character SERP limit).
export function pageMetadata(opts: {
  title: string;
  description: string;
  path: string;
  image?: string;
  absoluteTitle?: boolean;
}): Metadata {
  const { title, description, image = "/images/about/abu-dhabi-skyline.jpg" } = opts;
  const path = withTrailingSlash(opts.path);
  return {
    title: opts.absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, images: [{ url: image }] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
