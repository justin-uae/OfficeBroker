// Real customer proof and real people — testimonials, case studies and advisor profiles.
//
// These lists are intentionally EMPTY. Every section that reads them (home, about, service,
// district and building pages, guide bylines) renders nothing until genuine entries are added,
// so the site never shows invented reviews or people.
//
// Before adding an entry:
//   - Testimonials: use the customer's own words, with their written permission to publish their
//     name/company (set `consent: true` only once you have it). Copying a Google review is fine if
//     you link to it in `sourceUrl`.
//   - Case studies: real engagements only. The client may be anonymised ("A fintech start-up"),
//     but the facts (area, team size, outcome) must be true.
//   - Advisors: real staff, with their agreement to appear. Add a photo under
//     public/images/team/<slug>.jpg and set `photo`.

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role?: string;
  company?: string;
  /** Town slug (data/towns.ts) — shows on that district page. */
  area?: string;
  /** Building slug (FEATURED_BUILDINGS) — shows on that building page. */
  building?: string;
  /** Service slug (data/services.ts) — shows on that service page. */
  service?: string;
  /** Month of the review, YYYY-MM. */
  date: string;
  source: "Google review" | "Direct feedback" | "Email";
  sourceUrl?: string;
  /** Written permission to publish this name/company. Entries without it are never shown. */
  consent: boolean;
}

export interface CaseStudy {
  slug: string;
  title: string;
  /** Client name, or an honest anonymised description. */
  client: string;
  area?: string;
  building?: string;
  service?: string;
  teamSize?: string;
  challenge: string;
  solution: string;
  outcome: string;
  /** YYYY-MM */
  date: string;
  consent: boolean;
}

export interface Advisor {
  slug: string;
  name: string;
  role: string;
  bio: string;
  /** Path under public/, e.g. /images/team/jane-doe.jpg */
  photo?: string;
  languages: string[];
  /** Town slugs this advisor specialises in. */
  areas: string[];
  linkedin?: string;
  /** Guides this advisor has reviewed for accuracy (guide slugs). */
  reviewedGuides?: string[];
}

export const TESTIMONIALS: Testimonial[] = [];
export const CASE_STUDIES: CaseStudy[] = [];
export const ADVISORS: Advisor[] = [];

export const publishedTestimonials = () => TESTIMONIALS.filter((t) => t.consent);
export const publishedCaseStudies = () => CASE_STUDIES.filter((c) => c.consent);
export const guideReviewer = (guideSlug: string) => ADVISORS.find((a) => a.reviewedGuides?.includes(guideSlug));
