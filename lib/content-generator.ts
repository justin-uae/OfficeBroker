import { Town } from "@/data/towns";
import { SITE, FEATURED_BUILDINGS } from "@/data/site";

// Several phrasings of the same core keyword groups, rotated by a
// deterministic hash of the town slug so each page reads differently
// while still targeting: "office space [town]", "office rental [town]",
// "rent office [town]", "serviced office [town]", "office for rent [town]".

function hashIndex(slug: string, mod: number) {
  let h = 0;
  for (let i = 0; i < slug.length; i++) h = (h * 31 + slug.charCodeAt(i)) % 9973;
  return h % mod;
}

const OPENERS = [
  (t: Town) =>
    `Looking for office space in ${t.name}? Office Broker helps businesses find and rent office space across ${t.name}, one of Abu Dhabi's notable commercial areas, with serviced offices, coworking desks, and private suites available on flexible terms.`,
  (t: Town) =>
    `${t.name} is one of the most searched-for locations when businesses begin looking to rent office space in Abu Dhabi. Office Broker works directly with landlords and business centres in ${t.name} to match companies with the right office rental at the right price.`,
  (t: Town) =>
    `If your business needs office space for rent in ${t.name}, Office Broker can help. We connect companies of every size with serviced offices, virtual offices, and private suites throughout ${t.name} and the surrounding parts of Abu Dhabi.`,
];

const DESC_TEMPLATES = [
  (t: Town) =>
    `${t.name} is ${t.summary}. Companies that rent office space here typically include ${t.businessProfile}.`,
  (t: Town) =>
    `As ${t.summary}, ${t.name} has become a popular choice for companies searching for office rental in Abu Dhabi. The local business community is largely made up of ${t.businessProfile}.`,
];

const TRANSPORT_TEMPLATES = [
  (t: Town) =>
    `In terms of accessibility, ${t.name} is ${t.transport}, which makes commuting straightforward for staff and convenient for visiting clients.`,
  (t: Town) =>
    `Getting to and from ${t.name} is rarely an issue: the area is ${t.transport}, an important factor for any business choosing where to rent office space.`,
];

const LANDMARK_TEMPLATES = [
  (t: Town) =>
    `Notable landmarks near our ${t.name} office space include ${t.landmarks.join(", ")}, giving the area a strong sense of identity and making it easy to direct clients and couriers to your new office.`,
  (t: Town) =>
    `Businesses based in ${t.name} benefit from being close to ${t.landmarks.join(", ")} — useful reference points whether you are hosting client meetings or simply explaining your office location to new visitors.`,
];

const WHY_RENT_TEMPLATES = [
  (t: Town) =>
    `Why rent office space in ${t.name} through Office Broker? We are Abu Dhabi's leading online office space provider, and we work with multiple business centres in and around ${t.name} so you can compare office rental options side by side rather than negotiating with a single landlord. Whether you need a single hot desk, a private office for a growing team, or a virtual office address, we will shortlist ${t.officeType} that matches your budget and headcount.`,
  (t: Town) =>
    `Office Broker has built relationships with landlords offering ${t.officeType} in ${t.name}, which means we can show you genuinely competitive office rental options rather than a single listing. From coworking desks to fully furnished private offices, we tailor our search to your team size, budget, and the kind of working environment your business needs.`,
];

const AMENITIES_PARAGRAPH = (t: Town) =>
  `Most of the business centres we work with in ${t.name} include fibre internet, meeting and conference rooms, daily cleaning, tea and coffee service, an office boy, 24-hour access with card entry, CCTV security, and on-site parking permits — all included in the office rental price, with no separate utility bills to budget for.`;

const PRICING_PARAGRAPH = (t: Town) =>
  `Pricing for office space in ${t.name} varies by building and package. As a guide, our coworking and shared desk packages start from 350 AED per month, while a fully furnished four-person private office on a Tawtheeq contract starts from 22,999 AED per year. Because our prices are not fixed, we recommend speaking to our team directly for a quote tailored to ${t.name}.`;

const NEARBY_TEMPLATES = [
  (t: Town) =>
    `If ${t.name} doesn't end up being the right fit, we also have office space available nearby in ${t.nearbyTowns.join(", ")}, so you can compare locations without starting your search from scratch.`,
  (t: Town) =>
    `Office Broker also lists office rental options in the neighbouring areas of ${t.nearbyTowns.join(", ")}, in case a slightly different part of Abu Dhabi suits your business better.`,
];

const CLOSING_TEMPLATES = [
  (t: Town) =>
    `Ready to find your next office in ${t.name}? Contact Office Broker today on ${SITE.phone} or email ${SITE.email}, and one of our advisors will arrange viewings and put together a shortlist of office space in ${t.name} that fits your requirements and budget.`,
  (t: Town) =>
    `Get in touch with Office Broker to start your search for office space in ${t.name}. Call us on ${SITE.phone} or email ${SITE.email} and our team will guide you through the available office rental options at no cost to your business.`,
];

const FAQS = (t: Town) => [
  {
    q: `How much does it cost to rent office space in ${t.name}?`,
    a: `Coworking and shared desks in ${t.name} start from around 350 AED per month, while private offices typically start from 22,999 AED per year, depending on size, building, and length of contract. Office Broker can provide a tailored quote once we understand your team size and requirements.`,
  },
  {
    q: `What types of office space are available in ${t.name}?`,
    a: `In ${t.name} you can typically choose between coworking desks, dedicated desks, private offices for 1-20 people, meeting and conference rooms, and virtual office packages, depending on the building.`,
  },
  {
    q: `Is parking available at office buildings in ${t.name}?`,
    a: `Most of the business centres we work with in ${t.name} include parking permits as part of the office rental package, along with 24-hour access and CCTV security.`,
  },
  {
    q: `How quickly can I move into an office in ${t.name}?`,
    a: `Many of our fully furnished offices and coworking spaces in ${t.name} can be ready within a few days, since they are already fitted out and the Tawtheeq contract process is handled as part of the service.`,
  },
];

export function generateTownContent(t: Town) {
  const i = hashIndex(t.slug, 2);
  const i3 = hashIndex(t.slug + "x", 3);

  const paragraphs = [
    OPENERS[i](t),
    DESC_TEMPLATES[i](t),
    LANDMARK_TEMPLATES[i](t),
    TRANSPORT_TEMPLATES[i](t),
    WHY_RENT_TEMPLATES[i](t),
    AMENITIES_PARAGRAPH(t),
    PRICING_PARAGRAPH(t),
    NEARBY_TEMPLATES[i](t),
    CLOSING_TEMPLATES[i3 % 2](t),
  ];

  return {
    paragraphs,
    faqs: FAQS(t),
  };
}

export function townMetaTitle(t: Town) {
  return `Office Space for Rent in ${t.name}, Abu Dhabi`;
}

export function townMetaDescription(t: Town) {
  return `Rent office space in ${t.name}, Abu Dhabi. Coworking from 350 AED/month, private offices from 22,999 AED/year. Compare serviced offices in ${t.name} with Office Broker.`;
}

export const FEATURED_BUILDINGS_LIST = FEATURED_BUILDINGS;
