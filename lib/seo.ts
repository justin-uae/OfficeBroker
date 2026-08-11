import type { Metadata } from "next";

// next.config.js sets trailingSlash: true so static export emits /route/index.html —
// canonical/OG URLs must end in "/" too, or crawlers take a redirect hop on every page.
export function withTrailingSlash(path: string): string {
  return path.endsWith("/") ? path : `${path}/`;
}

/** Builds matching canonical + Open Graph + Twitter fields from a page's own title/description. */
export function pageMetadata(opts: { title: string; description: string; path: string; image?: string }): Metadata {
  const { title, description, image = "/images/about/abu-dhabi-skyline.jpg" } = opts;
  const path = withTrailingSlash(opts.path);
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, images: [{ url: image }] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
