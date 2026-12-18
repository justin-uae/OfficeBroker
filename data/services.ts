import { serviceNav } from "@/data/service-nav";

// The six primary commercial service pages (/services/<slug>/).
// slug, name and summary live in data/service-nav.ts (shared with client components).
//
// Content rule: only state facts the site already states elsewhere (data/site.ts pricing and
// amenities, data/guides.ts). Where no price has been published (virtual offices, meeting rooms)
// the page says "price on request" instead of inventing one. When the business confirms real
// figures, add them here and every page, table and JSON-LD block that reads this file updates.

export interface ServiceFaq {
  q: string;
  a: string;
}

export interface Service {
  slug: string;
  /** Short label used in navigation, footer, form dropdown and cross-links. */
  name: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  /** schema.org Service.serviceType */
  serviceType: string;
  /** One-line summary for cards and link lists. */
  summary: string;
  intro: string[];
  /** Links this service to a package in PRICING_PACKAGES, if it has a published price. */
  packageId?: "coworking" | "private-office";
  /** Shown where there is no published package price. */
  priceNote: string;
  includes: string[];
  idealFor: string[];
  sections: { heading: string; body: string }[];
  faqs: ServiceFaq[];
  relatedGuides: string[];
  /** Town slugs from data/towns.ts to feature on this page. */
  featuredTowns: string[];
  /** Building slugs from FEATURED_BUILDINGS to feature on this page. */
  featuredBuildings: string[];
}

export const SERVICES_PAGES: Service[] = [
  {
    ...serviceNav("office-space-rental-abu-dhabi"),
    h1: "Office Space for Rent in Abu Dhabi",
    metaTitle: "Office Space Rental in Abu Dhabi",
    metaDescription:
      "Rent office space in Abu Dhabi for teams of 1–20+. Compare serviced offices, coworking and virtual offices across 33 areas, with packages from 350 AED/month.",
    serviceType: "Office space rental brokerage",
    intro: [
      "Office Broker helps businesses find and rent office space in Abu Dhabi without spending weeks calling landlords one by one. Tell us your headcount, preferred area and budget, and we shortlist offices from the business centres we work with across the city — from Corniche towers and Al Maryah Island to Mussafah and Khalifa City.",
      "Most of the offices we arrange are serviced: rent, internet, cleaning, reception and utilities are bundled into one price, and the space comes furnished so you can move in within days of signing rather than months.",
    ],
    packageId: "private-office",
    priceNote: "Coworking from 350 AED/month; private offices from 22,999 AED/year. Final prices depend on building, size and term.",
    includes: [
      "Shortlist of offices matched to your headcount, area and budget",
      "Side-by-side comparison of buildings and packages",
      "Viewings arranged with each business centre",
      "Help with the Tawtheeq tenancy contract",
      "Fully furnished offices with no separate utility bills",
      "Fibre internet, meeting rooms and 24-hour card access in most buildings",
    ],
    idealFor: [
      "Companies opening their first Abu Dhabi office",
      "Growing teams moving out of coworking",
      "Businesses relocating to a better area or a lower rent",
      "Regional and international firms setting up a local base",
    ],
    sections: [
      {
        heading: "How renting an office through Office Broker works",
        body: "We start with four questions: how many people need desks, which part of Abu Dhabi suits your clients and staff, what amenities you can't do without, and what you want to spend. From there we shortlist buildings, arrange viewings, and help you compare what each quoted price actually includes — many headline rates leave out utilities, cleaning or parking, so we put them side by side on the same basis.",
      },
      {
        heading: "Choosing the right area",
        body: "Abu Dhabi office rents and building types vary widely by district. The Corniche, Al Maryah Island and Al Reem Island offer Grade A towers close to government and financial institutions; Hamdan Street, Al Markaziyah and Electra Street are central and well connected; Mussafah, ICAD and Khalifa City suit businesses that need larger space or are close to industrial and residential areas. We can help you compare two or three areas before you commit.",
      },
      {
        heading: "Serviced, coworking or virtual?",
        body: "If you need a lockable, private base for a team, a serviced private office is usually the best fit. If you're a freelancer or a team of one to three, a coworking desk is often cheaper. If you mainly need an address for licensing and somewhere to meet clients occasionally, a virtual office can be enough. We'll tell you honestly which one suits you — you don't need to decide before calling.",
      },
    ],
    faqs: [
      {
        q: "How much does office space cost in Abu Dhabi?",
        a: "As a guide, coworking desks start from 350 AED per month and a fully furnished four-person private office on a Tawtheeq contract starts from 22,999 AED per year. Prices vary by building, area, size and contract length, so ask us for a quote for your exact requirements.",
      },
      {
        q: "How quickly can I move in?",
        a: "Furnished serviced offices and coworking desks can usually be occupied within days of signing. Larger or custom fit-outs take longer.",
      },
      {
        q: "Which areas of Abu Dhabi do you cover?",
        a: "We cover 33 areas across Abu Dhabi Island, the mainland and the newer island communities — including the Corniche, Al Maryah Island, Al Reem Island, Hamdan Street, Khalifa City, Mussafah, Yas Island and Masdar City.",
      },
      {
        q: "Can I get a Tawtheeq contract?",
        a: "Yes. Private offices in the business centres we work with are offered on Tawtheeq-registered contracts, which you'll typically need for trade licence renewals, corporate bank accounts and employee visas.",
      },
    ],
    relatedGuides: [
      "how-to-rent-office-space-in-abu-dhabi",
      "average-cost-of-office-space-abu-dhabi",
      "best-areas-for-office-space-abu-dhabi",
      "questions-to-ask-before-renting-office-abu-dhabi",
    ],
    featuredTowns: ["corniche", "al-maryah-island", "al-reem-island", "hamdan-street", "khalifa-city", "mussafah"],
    featuredBuildings: ["etihad-towers-corniche", "al-sila-tower-al-maryah-island", "world-trade-centre-central"],
  },
  {
    ...serviceNav("serviced-offices-abu-dhabi"),
    h1: "Serviced Private Offices in Abu Dhabi",
    metaTitle: "Serviced Offices in Abu Dhabi from 22,999 AED",
    metaDescription:
      "Furnished serviced private offices in Abu Dhabi on Tawtheeq contracts. Four-person offices from 22,999 AED/year, internet, cleaning and utilities included.",
    serviceType: "Serviced office rental",
    intro: [
      "A serviced private office gives your team its own lockable, furnished room inside a managed business centre, with everything a traditional lease would make you arrange separately already included: fibre internet, utilities, daily cleaning, reception, tea and coffee, and meeting rooms.",
      "Four-person private offices start from 22,999 AED per year on a Tawtheeq-registered contract, which you'll need for trade licence renewals, visas and bank accounts. Larger offices for growing teams are available in many of the buildings we work with.",
    ],
    packageId: "private-office",
    priceNote: "From 22,999 AED/year for a four-person office. Larger offices priced on request.",
    includes: [
      "Fully furnished private office",
      "Tawtheeq-registered tenancy contract",
      "Fibre internet and no separate utility bills",
      "Daily cleaning, tea & coffee and office boy service",
      "Shared meeting and conference rooms",
      "24-hour access with card entry and CCTV security",
      "Reception areas for receiving clients",
      "Parking permits",
    ],
    idealFor: [
      "Teams of 2–20 that need a private, fixed base",
      "Businesses that handle confidential client work",
      "Companies that need a Tawtheeq contract for licensing and visas",
      "Teams graduating from coworking desks",
    ],
    sections: [
      {
        heading: "Serviced office vs a traditional lease",
        body: "A traditional commercial lease usually means arranging utilities, furniture, cleaning and reception yourself, often with a long commitment and fit-out costs up front. A serviced office bundles those into a single price on more flexible terms — which is why most SMEs in Abu Dhabi now choose serviced arrangements unless they're a very large occupier committing for many years.",
      },
      {
        heading: "When a private office beats coworking",
        body: "On a per-person basis coworking is usually cheaper for one to three people. Once you have around four or more staff who need a desk every day, a private office tends to become the more cost-effective option, and you gain privacy, a brandable space and somewhere to hold confidential conversations.",
      },
      {
        heading: "Choosing a building",
        body: "Serviced offices are available in Grade A towers on the Corniche and Al Maryah Island, newer buildings on Al Reem Island, and value-focused business centres in areas like Al Muroor and Hamdan Street. If client meetings matter, look for buildings with several reception areas and a range of meeting room sizes — we'll point these out when we shortlist.",
      },
    ],
    faqs: [
      {
        q: "What is included in a serviced office in Abu Dhabi?",
        a: "Our private office packages include furniture, fibre internet, utilities, daily cleaning, tea and coffee, an office boy, meeting room access, 24-hour card access, CCTV security, reception areas and parking permits. Exact inclusions can vary by building, so we confirm them for every office we shortlist.",
      },
      {
        q: "How much is a serviced office in Abu Dhabi?",
        a: "A four-person private office starts from 22,999 AED per year. Larger offices and premium towers cost more; ask us for a quote for your team size.",
      },
      {
        q: "Is a serviced office contract registered with Tawtheeq?",
        a: "Yes — private offices are offered on Tawtheeq-registered contracts, and the business centre operator usually handles the registration for you.",
      },
      {
        q: "Can I upgrade to a larger office later?",
        a: "Usually, yes. Most business centres let you move to a larger office in the same building or network as your team grows.",
      },
    ],
    relatedGuides: [
      "serviced-vs-traditional-office-abu-dhabi",
      "fully-furnished-vs-unfurnished-office-abu-dhabi",
      "tawtheeq-contract-guide",
      "coworking-vs-private-office-abu-dhabi",
    ],
    featuredTowns: ["corniche", "al-reem-island", "al-muroor", "khalidiyah", "al-markaziyah", "tourist-club-area"],
    featuredBuildings: ["shining-tower-khalidiyah", "addax-tower-reem-island", "prestige-tower-reem-island", "al-wahda-tower-al-muroor"],
  },
  {
    ...serviceNav("coworking-space-abu-dhabi"),
    h1: "Coworking Space in Abu Dhabi",
    metaTitle: "Coworking Space Abu Dhabi from 350 AED/Month",
    metaDescription:
      "Coworking and dedicated desks in Abu Dhabi from 350 AED per month, with fibre internet, meeting rooms, 24-hour access and no utility bills. Compare locations.",
    serviceType: "Coworking space membership",
    intro: [
      "Coworking is the lowest-cost way to get a professional desk in Abu Dhabi. Instead of renting a whole office, you rent a desk in a shared, managed workspace — and still get fibre internet, meeting rooms, reception, cleaning and 24-hour access.",
      "Coworking packages start from 350 AED per month, with no utility bills on top. It's a good fit for freelancers, small teams and companies testing a new location before committing to a private office.",
    ],
    packageId: "coworking",
    priceNote: "From 350 AED/month. Dedicated-desk and multi-desk pricing on request.",
    includes: [
      "Shared office or dedicated desk",
      "Fibre internet",
      "Meeting and conference room access",
      "No utility bills",
      "Daily cleaning, tea & coffee",
      "24-hour access with card entry",
      "Reception areas and CCTV security",
      "Parking permits",
    ],
    idealFor: [
      "Freelancers and consultants",
      "Teams of one to three people",
      "Start-ups keeping early costs low",
      "Companies testing a new area before taking a private office",
    ],
    sections: [
      {
        heading: "Shared desk or dedicated desk?",
        body: "A shared (hot) desk means you sit wherever there's space each day — the cheapest option and fine if you're often out meeting clients. A dedicated desk is yours alone, so you can leave a monitor and files in place. Tell us how often you'll be in and we'll suggest the right one.",
      },
      {
        heading: "Coworking vs a private office",
        body: "Coworking costs scale per person, so it's usually the cheaper option for very small teams. Once you have about four people who need a desk every day, a private office often works out better value — and gives you privacy for calls and client work. Many of the buildings we work with let you move from coworking to a private office without changing provider.",
      },
      {
        heading: "Meeting rooms are included",
        body: "Coworking memberships typically include a number of meeting room hours each month, so you can host clients in a proper room rather than a café. Heavy use beyond your included hours, or booking the largest conference rooms, may cost extra depending on the building.",
      },
    ],
    faqs: [
      {
        q: "How much does coworking space cost in Abu Dhabi?",
        a: "Our coworking packages start from 350 AED per month, including internet, meeting rooms, cleaning and utilities. Dedicated desks and multi-desk packages are priced on request.",
      },
      {
        q: "Can I use a coworking membership for my trade licence?",
        a: "Some licence types accept a flexi-desk or coworking address and some don't. Tell us your licence type and we'll confirm whether a specific package meets the requirement before you sign.",
      },
      {
        q: "Is there 24-hour access?",
        a: "Yes, the coworking packages we offer include 24-hour access with card entry.",
      },
      {
        q: "Can I upgrade to a private office later?",
        a: "Usually, yes — most business centres let you move from a coworking desk to a private office in the same building as your team grows.",
      },
    ],
    relatedGuides: [
      "coworking-vs-private-office-abu-dhabi",
      "office-space-for-startups-abu-dhabi",
      "office-space-for-tech-startups-abu-dhabi",
      "meeting-rooms-abu-dhabi-guide",
    ],
    featuredTowns: ["al-reem-island", "hamdan-street", "al-markaziyah", "khalifa-city", "masdar-city", "yas-island"],
    featuredBuildings: ["golden-tulip-hamdan-street", "prestige-tower-reem-island", "world-trade-centre-central"],
  },
  {
    ...serviceNav("virtual-office-abu-dhabi"),
    h1: "Virtual Office in Abu Dhabi",
    metaTitle: "Virtual Office in Abu Dhabi: Address & Mail",
    metaDescription:
      "Get a virtual office in Abu Dhabi: a professional business address, mail handling and meeting rooms when you need them. Ask Office Broker for current packages.",
    serviceType: "Virtual office",
    intro: [
      "A virtual office gives your business a professional Abu Dhabi address without paying for a desk you won't use every day. Mail is received and handled for you, and you can book meeting rooms when you need to meet clients in person.",
      "Virtual offices are popular with remote-first companies, consultants, and businesses that need an Abu Dhabi address for licensing or banking but don't need daily desk space in the city. Packages and prices vary by building, so we quote them on request.",
    ],
    priceNote: "Price on request — packages vary by building and by what your licence requires.",
    includes: [
      "Registered business address in Abu Dhabi",
      "Mail and courier handling",
      "Meeting rooms available when you need them",
      "Option to upgrade to a desk or private office later",
    ],
    idealFor: [
      "Remote-first and home-based businesses",
      "Consultants and freelancers",
      "Overseas companies that need a local address",
      "New businesses keeping costs low during setup",
    ],
    sections: [
      {
        heading: "What a virtual office is (and isn't)",
        body: "A virtual office provides an address, mail handling and access to meeting space — not a desk or a private room. If you need to work from the building most days, a coworking desk or private office is the better choice.",
      },
      {
        heading: "Virtual offices and licensing",
        body: "Many free zones and some mainland licence categories accept a virtual office address, but the rules differ by authority and activity. Before you sign anything, tell us your licence type and we'll check that the package you're considering will actually be accepted — it's the most common mistake we see.",
      },
      {
        heading: "A low-risk way to start",
        body: "Most providers let you upgrade from a virtual office to a coworking desk or private office later without changing your registered address, so you can start small and grow into the same building.",
      },
    ],
    faqs: [
      {
        q: "How much is a virtual office in Abu Dhabi?",
        a: "Virtual office packages vary by building and by what's included, so we quote them on request. Contact us with your requirements and licence type for current options.",
      },
      {
        q: "Can I use a virtual office address for my trade licence?",
        a: "Often, yes — many free zones and some mainland licence categories accept one, but requirements vary. We confirm this for your specific licence before you sign.",
      },
      {
        q: "Can I meet clients at my virtual office?",
        a: "Yes. Virtual office packages give you access to meeting rooms in the building when you need them.",
      },
      {
        q: "Can I upgrade later?",
        a: "Usually, yes. You can typically move to a coworking desk or private office in the same building without changing your address.",
      },
    ],
    relatedGuides: [
      "virtual-office-abu-dhabi-explained",
      "company-formation-and-office-space-abu-dhabi",
      "free-zone-vs-mainland-office-abu-dhabi",
    ],
    featuredTowns: ["al-maryah-island", "corniche", "al-reem-island", "hamdan-street", "khalidiyah", "masdar-city"],
    featuredBuildings: ["al-sila-tower-al-maryah-island", "etihad-towers-corniche", "shining-tower-khalidiyah"],
  },
  {
    ...serviceNav("meeting-rooms-abu-dhabi"),
    h1: "Meeting Rooms for Rent in Abu Dhabi",
    metaTitle: "Meeting Room Hire in Abu Dhabi: Hourly or Daily",
    metaDescription:
      "Rent meeting and conference rooms in Abu Dhabi by the hour or day, from small client rooms to large boardrooms. Ask Office Broker for availability and rates.",
    serviceType: "Meeting room rental",
    intro: [
      "Need a professional room for a client meeting, interview or workshop? Office Broker can arrange small to large meeting rooms and conference rooms in business centres across Abu Dhabi, available by the hour or by the day.",
      "Rates depend on the room size, building and how long you need it, so we confirm availability and price for your date. If you take an office or coworking package with us, meeting room hours are usually included.",
    ],
    priceNote: "Hourly and daily rates on request — they depend on room size, building and date.",
    includes: [
      "Rooms for small meetings through to large conferences",
      "Booking by the hour or by the day",
      "Reception to greet your guests",
      "Internet access",
      "Tea & coffee service in most buildings",
    ],
    idealFor: [
      "Client meetings and presentations",
      "Interviews and recruitment days",
      "Training sessions and workshops",
      "Remote teams meeting in person",
    ],
    sections: [
      {
        heading: "Choosing the right room",
        body: "Tell us how many people are attending, what equipment you need, and whether you're hosting clients. For client-facing meetings, we prioritise buildings with proper reception areas and a range of room sizes, so your guests are greeted professionally.",
      },
      {
        heading: "Included with office and coworking packages",
        body: "If you rent an office or coworking desk through Office Broker, your package typically includes a number of meeting room hours each month. Heavy use beyond that, or booking the largest conference rooms for events, may cost extra depending on the building.",
      },
      {
        heading: "Booking",
        body: "Send us your date, time, headcount and preferred area. We'll check availability with the business centres we work with and come back with options.",
      },
    ],
    faqs: [
      {
        q: "How much does it cost to rent a meeting room in Abu Dhabi?",
        a: "It depends on the room size, building and duration. Send us your date and headcount and we'll quote current rates.",
      },
      {
        q: "Can I book a meeting room by the hour?",
        a: "Yes, rooms are available by the hour or by the day.",
      },
      {
        q: "Are meeting rooms included with an office?",
        a: "Our office and coworking packages typically include meeting room access, with extra charges only for heavy use or the largest conference rooms.",
      },
    ],
    relatedGuides: ["meeting-rooms-abu-dhabi-guide", "office-space-amenities-explained", "global-access-pass-explained"],
    featuredTowns: ["corniche", "al-maryah-island", "hamdan-street", "al-reem-island", "khalidiyah", "al-markaziyah"],
    featuredBuildings: ["etihad-towers-corniche", "golden-tulip-hamdan-street", "prestige-tower-reem-island"],
  },
  {
    ...serviceNav("office-space-for-business-setup-abu-dhabi"),
    h1: "Office Space for Business Setup in Abu Dhabi",
    metaTitle: "Office Space for Business Setup in Abu Dhabi",
    metaDescription:
      "Get the office address your Abu Dhabi trade licence needs — flexi-desk, virtual or private office — with a Tawtheeq contract. Office Broker helps you choose.",
    serviceType: "Office space for company formation",
    intro: [
      "Most trade licence applications in Abu Dhabi need a registered office address before the licence can be issued, which makes choosing an office one of the first practical steps in setting up a company. Choose the wrong package and the application can stall.",
      "Office Broker helps founders pick an office package that meets their licence category's requirements — from a flexi-desk or virtual office to keep early costs low, to a private office on a Tawtheeq contract for visas and banking — and works alongside company formation specialists where needed.",
    ],
    packageId: "private-office",
    priceNote: "Coworking/flexi-desk from 350 AED/month; private offices from 22,999 AED/year. Virtual offices on request.",
    includes: [
      "Advice on which office type your licence category accepts",
      "Flexi-desk, virtual office and private office options",
      "Tawtheeq-registered tenancy contracts",
      "Coordination with your business setup advisor",
      "A path to upgrade once trading begins",
    ],
    idealFor: [
      "Founders forming a new Abu Dhabi company",
      "Overseas companies opening a UAE branch",
      "Businesses moving between free zone and mainland",
      "Companies renewing a licence that need a compliant address",
    ],
    sections: [
      {
        heading: "Why the office comes first",
        body: "Licensing authorities generally want to see a registered office address, and later the Tawtheeq tenancy contract, before issuing or renewing a licence. A Tawtheeq contract is also typically needed for employee visas and opening a corporate bank account, so it's worth choosing an office that supports all three from the start.",
      },
      {
        heading: "Free zone or mainland",
        body: "Free zones such as ADGM on Al Maryah Island and mainland licences have different rules about which office types they accept. We don't issue licences ourselves — your business setup advisor does — but we make sure the office package you choose matches what your chosen authority requires, so you don't pay twice.",
      },
      {
        heading: "Start small, then upgrade",
        body: "Many founders start with a flexi-desk or virtual office to satisfy licensing while costs are low, then move to a private office once they start hiring. Choosing a provider with both options means you can upgrade without changing your registered address.",
      },
    ],
    faqs: [
      {
        q: "Do I need an office to get a trade licence in Abu Dhabi?",
        a: "Most licence applications require a registered office address, and the type of office accepted depends on your licence category and authority. Tell us yours and we'll confirm which packages qualify.",
      },
      {
        q: "What is a Tawtheeq contract and do I need one?",
        a: "Tawtheeq is Abu Dhabi Municipality's tenancy registration system. A registered Tawtheeq contract is typically needed for licence renewals, employee visas and corporate bank accounts.",
      },
      {
        q: "Do you handle company formation?",
        a: "We focus on the office. We work alongside company formation specialists and can introduce you to one, but the licence itself is issued through your setup advisor and the relevant authority.",
      },
      {
        q: "What is the cheapest office that works for a licence?",
        a: "For many licence types a flexi-desk or virtual office is the lowest-cost option that's accepted, but not for all. We'll check against your specific licence before you sign.",
      },
    ],
    relatedGuides: [
      "company-formation-and-office-space-abu-dhabi",
      "tawtheeq-contract-guide",
      "free-zone-vs-mainland-office-abu-dhabi",
      "office-space-near-adgm",
    ],
    featuredTowns: ["al-maryah-island", "masdar-city", "al-markaziyah", "hamdan-street", "mussafah", "icad"],
    featuredBuildings: ["al-sila-tower-al-maryah-island", "world-trade-centre-central", "al-wahda-tower-al-muroor"],
  },
];

export function getService(slug: string) {
  return SERVICES_PAGES.find((s) => s.slug === slug);
}

/** Service pages that cite a given guide — the inverse of Service.relatedGuides, for guide pages. */
export function servicesForGuide(guideSlug: string) {
  return SERVICES_PAGES.filter((s) => s.relatedGuides.includes(guideSlug));
}

export { ENQUIRY_INTERESTS } from "@/data/service-nav";
