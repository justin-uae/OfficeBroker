// Lightweight service list for client components (header menu, mobile nav, enquiry form).
// Kept separate from data/services.ts so the browser bundle doesn't carry every service page's
// full copy. data/services.ts takes slug/name/summary from here, so the two can't drift apart.

export const SERVICE_NAV = [
  {
    slug: "office-space-rental-abu-dhabi",
    name: "Office Space Rental",
    summary: "Compare 1–20+ person offices across Abu Dhabi's business centres, with one advisor handling the search.",
  },
  {
    slug: "serviced-offices-abu-dhabi",
    name: "Serviced Private Offices",
    summary: "Furnished, lockable private offices with internet, cleaning and utilities in one yearly price.",
  },
  {
    slug: "coworking-space-abu-dhabi",
    name: "Coworking Space",
    summary: "Shared and dedicated desks from 350 AED a month, with meeting rooms and 24-hour access.",
  },
  {
    slug: "virtual-office-abu-dhabi",
    name: "Virtual Office",
    summary: "A professional Abu Dhabi business address, mail handling and meeting rooms on demand.",
  },
  {
    slug: "meeting-rooms-abu-dhabi",
    name: "Meeting Rooms",
    summary: "Small to large meeting and conference rooms, booked by the hour or the day.",
  },
  {
    slug: "office-space-for-business-setup-abu-dhabi",
    name: "Office for Business Setup",
    summary: "The right office package and Tawtheeq contract for your trade licence, visas and bank account.",
  },
] as const;

export type ServiceSlug = (typeof SERVICE_NAV)[number]["slug"];

export function serviceNav(slug: ServiceSlug) {
  const nav = SERVICE_NAV.find((s) => s.slug === slug);
  if (!nav) throw new Error(`Unknown service slug: ${slug}`);
  return { slug: nav.slug, name: nav.name, summary: nav.summary };
}

/** Labels for the enquiry form's "Interested in" dropdown. */
export const ENQUIRY_INTERESTS = [...SERVICE_NAV.map((s) => s.name), "Not sure yet"];
