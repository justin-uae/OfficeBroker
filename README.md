# Office Broker — Next.js Rebuild

Rebuild of www.officebroker.ae as a SEO-optimised Next.js site, built for the
following requirements:

- All real copy (hero, about, pricing, amenities, 8 named buildings, contact
  info) lifted directly from www.officebroker.ae — see `data/site.ts`.
- 32 individual "office space in [town]" pages covering Abu Dhabi Island,
  the mainland/suburbs, and new communities — see `data/towns.ts` and
  `app/offices/[slug]/page.tsx`.
- 24 long-form guide pages on office space topics — see `data/guides.ts` and
  `app/guides/[slug]/page.tsx`.
- Tailwind CSS styling, fully typed with TypeScript, App Router.

## Stack
Next.js 14 (App Router) · React 18 · TypeScript · Tailwind CSS

## Getting started
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build, statically generates all town & guide pages
npm run start    # serve the production build
```

## Structure
```
app/
  page.tsx                  Home
  about/page.tsx
  pricing/page.tsx
  contact/page.tsx
  office-locations/page.tsx Real 8 named buildings from the old site
  offices/page.tsx          Index of all 32 town pages
  offices/[slug]/page.tsx   Dynamic, statically generated per town
  guides/page.tsx           Index of all 24 guide pages
  guides/[slug]/page.tsx    Dynamic, statically generated per guide
  sitemap.ts                Auto-generated sitemap.xml (all towns + guides)
  robots.ts                 robots.txt
data/
  site.ts                   Single source of truth for contact info,
                             pricing, amenities, featured buildings — pulled
                             verbatim from www.officebroker.ae. Edit here to
                             update copy site-wide.
  towns.ts                  32 Abu Dhabi towns with unique facts used to
                             generate each town's content
  guides.ts                 24 guide pages, each with 4-5 hand-written
                             sections
lib/
  content-generator.ts      Builds the ~750-word article + FAQ block for
                             each town page from data/towns.ts, using
                             rotating sentence templates (per-slug hash) so
                             pages don't read as duplicate content to Google
components/                 Header, Footer, ContactForm, PricingCard,
                             TownCard, GuideCard, Breadcrumbs, WhatsAppButton
```

## Things to do before going live

1. **Images** — the old site's images live at
   `www.officebroker.ae/public/assets/img/...`. None were copied into this
   project (rights/quality unknown). Source new photography or licensed
   stock for: hero, about section, gallery, partner logos, building photos
   for each of the 8 featured locations and ideally for the most important
   town pages.
2. **Contact form backend** — `components/ContactForm.tsx` currently has a
   `TODO` where the submit handler should POST to your CRM / email API
   (e.g. a `/api/lead` route, Zapier webhook, or HubSpot form endpoint).
3. **Legal pages** — `app/terms/page.tsx` is a placeholder; paste in the
   real Privacy Policy / Terms text from the current site.
4. **Town content depth** — `lib/content-generator.ts` produces unique,
   keyword-targeted ~750-word pages from structured facts per town. If you
   want hand-written, more deeply researched copy for your highest-priority
   towns (e.g. Al Maryah Island, Corniche, Khalidiyah), you can replace the
   generated paragraphs for those specific towns with bespoke copy without
   touching the templating system for the rest.
5. **Google Search Console** — submit the generated `/sitemap.xml` once
   live, and set up 301 redirects from any old URLs (e.g.
   `/office-locations.html`) to their new equivalents to preserve existing
   SEO equity.
6. **Analytics & tracking** — add GA4 / Google Tag Manager in
   `app/layout.tsx`.
7. **Domain & hosting** — this is a standard Next.js app; deploys cleanly to
   Vercel, or any Node host that supports `next build && next start`.

## Notes for whoever continues SEO work
- Each town page has its own `<title>`, meta description, canonical URL,
  and FAQPage JSON-LD, generated in `lib/content-generator.ts`.
- The site-wide Organization/RealEstateAgent JSON-LD is in `app/layout.tsx`.
- All pages are statically generated at build time (`generateStaticParams`),
  so the 32 town pages + 24 guide pages are real, crawlable, pre-rendered
  HTML — not client-side rendered.
