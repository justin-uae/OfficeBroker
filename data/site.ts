// All values below are taken directly from www.officebroker.ae
// Update here if the source site changes — every page reads from this file.

export const SITE = {
  name: "Office Broker",
  url: "https://www.officebroker.ae",
  tagline: "THE BEST OFFICE SPACES IN ABU DHABI",
  subTagline: "Professional, Creative, Flexible, Scalable Workplaces",
  description:
    "Office Broker is Abu Dhabi's leading online office space provider helping you find the best office spaces, co-working spaces and virtual offices.",
  phone: "+971 58 502 0978",
  phoneHref: "tel:+971585020978",
  whatsapp: "https://api.whatsapp.com/send?phone=971585020978",
  email: "info@officebroker.ae",
  address: "6 Fatima Bint Mubarak St - Zone 1E8 - Abu Dhabi",
  googleMapsUrl: "https://goo.gl/maps/WFQzCs27GTpUW2Mz6",
  social: {
    facebook: "https://www.facebook.com/OfficebrokerAUH",
    twitter: "https://twitter.com/broker_office",
    linkedin: "https://ae.linkedin.com/in/office-broker",
    instagram: "https://www.instagram.com/officebrokeruae/",
  },
};

// PHP mailer endpoint (see public/send-enquiry.php) — deployed alongside this
// app on PHP-capable hosting. Update if the handler moves.
export const FORM_ENDPOINT = "/send-enquiry.php";

// Total Business Centres CRM's public lead-capture endpoint — enquiries are forwarded here in
// addition to send-enquiry.php (see ContactForm.tsx), not instead of it. Overridable at build
// time via NEXT_PUBLIC_CRM_API_URL since this is a static export (env vars are baked in at
// build time, so set it wherever `next build` actually runs if that isn't this machine).
export const CRM_API_URL =
  process.env.NEXT_PUBLIC_CRM_API_URL || "https://www.crm.totalproperty.ae/api/public/web-form-leads";

// From the officebroker.ae reCAPTCHA v2 (checkbox) site — replace with the
// real site key. The matching secret key lives in public/send-enquiry.php.
export const RECAPTCHA_SITE_KEY = "6Lf7nE4tAAAAAFCmsOExtSiwNnHTq9U7NJ3CMHur";

// Primary navigation. "Services" renders as a dropdown of data/services.ts in the header and
// mobile menu; the home page is reached via the logo.
export const NAV_LINKS = [
  { label: "Services", href: "/services" },
  { label: "Office Locations", href: "/office-locations" },
  { label: "Areas", href: "/offices" },
  { label: "Pricing", href: "/pricing" },
  { label: "Guides", href: "/guides" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
];

export const PRICING_PACKAGES = [
  {
    id: "coworking",
    name: "Coworking",
    price: "350",
    period: "AED / MONTHLY",
    // UN/CEFACT unit code for structured data (lib/schema.ts): MON = month, ANN = year.
    unitCode: "MON",
    serviceType: "Coworking space",
    features: [
      "Shared Office",
      "Dedicated Desk",
      "Fibre Internet",
      "Meeting Room",
      "Conference Room",
      "No Utility Bills",
      "Daily Clean",
      "Tea & Coffee",
      "Office Boy",
      "24 Hour Access",
      "Access Card Entry",
      "3 Reception Areas",
      "CCTV Security",
      "Parking Permits",
    ],
  },
  {
    id: "private-office",
    name: "Private Office",
    price: "22,999",
    period: "AED / YEARLY",
    unitCode: "ANN",
    serviceType: "Serviced private office",
    features: [
      "4 Person Office",
      "Fully Furnished",
      "Fibre Internet",
      "Meeting Room",
      "Tawtheeq Contract",
      "No Utility Bills",
      "Daily Clean",
      "Tea & Coffee",
      "Office Boy",
      "24 Hour Access",
      "Access Card Entry",
      "3 Reception Areas",
      "CCTV Security",
      "Parking Permits",
    ],
  },
];

export const AMENITIES = [
  {
    name: "Virtual Offices",
    blurb:
      "Take advantage of our office space solutions by taking our virtual offices in multiple locations.",
  },
  {
    name: "24/7 Office Access",
    blurb:
      "Have access to your office 24 hours a day 7 days a week for companies that operate all day every day.",
  },
  {
    name: "Conference Rooms",
    blurb:
      "Book our large conference room facilities or smaller meeting rooms at zero cost to your business.",
  },
  {
    name: "Global Access",
    blurb:
      "Get our global pass to have access to over 50 worldwide locations you can use on your business travels.",
  },
  {
    name: "Discounted Products",
    blurb:
      "We have discounts for many business services including company formations, branding etc.",
  },
  {
    name: "B2B Opportunities",
    blurb:
      "We want our clients to succeed so we will help you by networking your business across our platform.",
  },
];

// Standard amenity set included across most of the business centres Office
// Broker works with — reused here rather than inventing per-building specifics.
const STANDARD_AMENITIES = [
  "Fibre Internet",
  "Meeting & Conference Rooms",
  "Daily Cleaning",
  "Tea & Coffee Service",
  "24-Hour Access with Card Entry",
  "CCTV Security",
  "Parking Permits",
];

// The 8 named buildings as listed on /office-locations. `area` links each building to its
// district in data/towns.ts.
//
// Written fields (overview, access, goodFor, faqs) only state well-known facts about each
// building. The `verified` block is for details only the business can confirm — address, office
// sizes, availability, confirmed amenities and real photos. Each renders only once filled in, and
// amenities are labelled "typical" until `verified.amenities` is true. See
// docs/phase-3-verification.md for what to collect.
export interface Building {
  slug: string;
  name: string;
  blurb: string;
  area: string;
  description: string;
  overview: string;
  access: string;
  goodFor: string[];
  amenities: string[];
  faqs: { q: string; a: string }[];
  relatedGuides: string[];
  verified?: {
    /** ISO date the details below were last confirmed with the building, e.g. "2027-01-15". */
    checkedOn: string;
    address?: string;
    /** e.g. ["1–2 person", "4 person", "6–10 person"] */
    officeSizes?: string[];
    availability?: "Available now" | "Limited availability" | "Waiting list";
    /** true once the amenity list has been confirmed for this specific building. */
    amenities?: boolean;
    /** Real photos of the building/offices, paths under public/. */
    photos?: { src: string; alt: string }[];
  };
}

export const FEATURED_BUILDINGS: Building[] = [
  {
    slug: "shining-tower-khalidiyah",
    name: "Shining Tower – Khalidiyah",
    blurb: "Grade A office space in the centre of Abu Dhabi with excellent amenities.",
    area: "khalidiyah",
    description:
      "Shining Tower sits in Khalidiyah, a well-established commercial district on the western side of Abu Dhabi Island. The building offers Grade A office space suited to consultancies, trading firms, and professional services that want a central address a short drive from the Corniche and Hamdan Street.",
    overview:
      "For firms that want a central, established address without paying Corniche prices, Khalidiyah is one of the most balanced choices on the island, and Shining Tower gives you a serviced office there. Furnished private offices and coworking desks are available, so a small team can move in quickly and grow within the building.",
    access:
      "Khalidiyah is a short drive from the Corniche, Hamdan Street and Al Bateen, and is well served by city buses. Ask us about parking permits for your team and visitor parking nearby.",
    goodFor: ["Consultancies and advisory firms", "Trading company offices", "Small teams wanting a central address"],
    amenities: STANDARD_AMENITIES,
    faqs: [
      {
        q: "What office sizes are available at Shining Tower?",
        a: "Serviced offices range from coworking desks to private offices for small teams. Tell us your headcount and we'll confirm what's available now.",
      },
      {
        q: "Is Shining Tower close to the Corniche?",
        a: "Yes, Khalidiyah is a short drive from the Corniche.",
      },
    ],
    relatedGuides: ["how-to-rent-office-space-in-abu-dhabi", "best-areas-for-office-space-abu-dhabi"],
  },
  {
    slug: "golden-tulip-hamdan-street",
    name: "Golden Tulip - Hamdan Street",
    blurb: "New business centre office spaces in a 4* luxury hotel with top quality amenities.",
    area: "hamdan-street",
    description:
      "Golden Tulip is a hotel-linked business centre on Hamdan Street, one of Abu Dhabi's busiest and most central commercial corridors. It suits trading companies and professional services that want a walkable, well-connected location close to Electra Street and Najda Street.",
    overview:
      "A business centre inside a hotel gives you things a standard office building doesn't: hotel restaurants for client lunches, accommodation for visiting colleagues and a hospitality-style reception. On Hamdan Street, it also puts you in the middle of downtown Abu Dhabi.",
    access:
      "Hamdan Street is central, with bus routes along its length and Electra Street and Najda Street a block away. Downtown parking is tight, so confirm permits and visitor parking with us.",
    goodFor: ["Trading companies", "Firms hosting visiting clients", "Teams wanting hotel facilities on site"],
    amenities: STANDARD_AMENITIES,
    faqs: [
      {
        q: "Can visiting clients stay at the hotel?",
        a: "The business centre is linked to the hotel, so visitors can book rooms directly with the hotel. Ask the hotel about corporate rates.",
      },
      {
        q: "Is Golden Tulip suitable for a small team?",
        a: "Yes, private offices for small teams and coworking desks are typically available. We'll confirm current options.",
      },
    ],
    relatedGuides: ["coworking-vs-private-office-abu-dhabi", "office-space-amenities-explained"],
  },
  {
    slug: "etihad-towers-corniche",
    name: "Etihad Towers – Corniche",
    blurb: "Grade A office space available in the most iconic towers in Abu Dhabi.",
    area: "corniche",
    description:
      "Etihad Towers occupies one of Abu Dhabi's most recognisable addresses on the Corniche waterfront, alongside five-star hotels and government buildings. It's a strong fit for multinational corporations and financial institutions that want a prestigious setting for client meetings.",
    overview:
      "Etihad Towers is a five-tower complex at the western end of the Corniche, opposite Emirates Palace. It combines offices, residences, the Conrad Abu Dhabi hotel, a luxury shopping avenue and the Observation Deck at 300, which makes it one of the most recognisable business addresses in the UAE.",
    access:
      "The towers are on Corniche Road at its western end, near Emirates Palace and the Ras Al Akhdar area. Underground parking serves the complex — ask us what's included with your office.",
    goodFor: ["Regional headquarters", "Financial and professional firms", "Companies hosting senior clients"],
    amenities: STANDARD_AMENITIES,
    faqs: [
      {
        q: "Can a small company get an office at Etihad Towers?",
        a: "Serviced offices can make Etihad Towers accessible to smaller teams without leasing a full floor. Ask us for current options and pricing.",
      },
      {
        q: "What else is in the Etihad Towers complex?",
        a: "Residences, the Conrad Abu Dhabi hotel, restaurants, a shopping avenue and the Observation Deck at 300.",
      },
    ],
    relatedGuides: ["best-areas-for-office-space-abu-dhabi", "office-space-for-consultancies-abu-dhabi"],
  },
  {
    slug: "al-sila-tower-al-maryah-island",
    name: "Al Sila Tower – Al Maryah Island",
    blurb: "Great office location to be setup in Abu Dhabi Global Market headquarters.",
    area: "al-maryah-island",
    description:
      "Al Sila Tower is one of the ADGM Square towers on Al Maryah Island, at the centre of Abu Dhabi Global Market (ADGM). It's popular with fintech companies, asset managers, and regulated financial institutions operating within ADGM's financial centre.",
    overview:
      "Al Sila Tower is one of the four towers of ADGM Square, the centre of Abu Dhabi Global Market on Al Maryah Island. For financial services firms, it puts you alongside the regulator, banks, law firms and investors, with The Galleria mall and hotels a short walk away.",
    access:
      "Al Maryah Island is connected by bridges to downtown Abu Dhabi and Al Reem Island. ADGM Square has parking for tenants and visitors — confirm allocations with us.",
    goodFor: ["ADGM-licensed financial firms", "Fintech and investment companies", "Law and advisory firms"],
    amenities: STANDARD_AMENITIES,
    faqs: [
      {
        q: "Does an office in Al Sila Tower work for an ADGM licence?",
        a: "Al Sila Tower is within ADGM's jurisdiction. Whether a specific office meets your licence requirements depends on your licence type, so confirm with ADGM or your setup advisor before signing.",
      },
      {
        q: "What is ADGM Square?",
        a: "The four-tower complex at the heart of Abu Dhabi Global Market on Al Maryah Island, which includes Al Sila Tower.",
      },
    ],
    relatedGuides: ["office-space-near-adgm", "free-zone-vs-mainland-office-abu-dhabi"],
  },
  {
    slug: "world-trade-centre-central",
    name: "World Trade Centre – Central",
    blurb: "Grade A office space with all amenities available at very low cost.",
    area: "al-markaziyah",
    description:
      "World Trade Center Abu Dhabi sits in Al Markaziyah, the centre of Abu Dhabi city, close to many government entities and long-standing commercial towers. It suits banks, consultancies, and businesses that need a central, well-known address.",
    overview:
      "World Trade Center Abu Dhabi is a mixed-use development in the city centre. Alongside its office towers, it includes the World Trade Center Mall, the Central Souk and Burj Mohammed Bin Rashid, so shops, restaurants and services are all on site.",
    access:
      "It's in Al Markaziyah, between Hamdan Street and Khalifa Street, at the centre of the downtown grid. The development has its own car parks — ask us how permits work for your office.",
    goodFor: ["Banks and finance firms", "Government-facing consultancies", "Teams wanting everything on site"],
    amenities: STANDARD_AMENITIES,
    faqs: [
      {
        q: "What's included in the World Trade Center Abu Dhabi development?",
        a: "Office towers, the World Trade Center Mall, the Central Souk and Burj Mohammed Bin Rashid.",
      },
      {
        q: "Is World Trade Center Abu Dhabi central?",
        a: "Yes, it's in Al Markaziyah, the downtown core, close to Hamdan Street and the Corniche.",
      },
    ],
    relatedGuides: ["average-cost-of-office-space-abu-dhabi", "office-space-for-sme-abu-dhabi"],
  },
  {
    slug: "addax-tower-reem-island",
    name: "Addax Tower - Reem Island",
    blurb: "Great serviced office space in the financial district of Reem Island Abu Dhabi.",
    area: "al-reem-island",
    description:
      "Addax Tower is one of the landmark towers of City of Lights on Al Reem Island, a fast-growing mixed-use district a short bridge from Al Maryah Island. It attracts start-ups and corporates drawn to newer buildings and competitive rents compared with the older parts of the island.",
    overview:
      "Addax Tower is one of Al Reem Island's tallest buildings, in the City of Lights development. Its serviced offices give you a modern tower address close to Al Maryah Island, generally at lower rents than the financial district next door.",
    access:
      "City of Lights is on the Al Maryah side of Al Reem Island, a short drive across the bridge to ADGM. Ask us about parking for your team.",
    goodFor: ["Start-ups and scale-ups", "Firms wanting to be near ADGM for less", "Teams living on Al Reem Island"],
    amenities: STANDARD_AMENITIES,
    faqs: [
      {
        q: "Is Addax Tower close to ADGM?",
        a: "Yes, it's a short drive across the bridge from Al Maryah Island.",
      },
      {
        q: "Is Al Reem Island part of ADGM?",
        a: "ADGM's jurisdiction was extended to Al Reem Island in 2023. Whether a specific office meets your licence requirements depends on your licence type, so confirm before signing.",
      },
    ],
    relatedGuides: ["office-space-for-tech-startups-abu-dhabi", "abu-dhabi-office-market-overview"],
  },
  {
    slug: "al-wahda-tower-al-muroor",
    name: "Al Wahda Tower – Al Muroor",
    blurb: "A large business centre with small to large offices at very good rates.",
    area: "al-muroor",
    description:
      "Al Wahda Tower is a large business centre in the Al Wahda area on Muroor Road, in a district that mixes residential and commercial buildings. It's a good option for established SMEs and trading businesses that want more space at better value than a Corniche address.",
    overview:
      "This is a value-led choice in the middle of the island. A large business centre means a wide range of office sizes, which suits companies that expect to grow, and Al Wahda Mall next door covers everyday needs.",
    access:
      "Muroor Road gives fast access north to downtown and south to the bridges to the mainland. Ask us about parking permits.",
    goodFor: ["Growing SMEs", "Trading and contracting firms", "Teams commuting from the mainland"],
    amenities: STANDARD_AMENITIES,
    faqs: [
      {
        q: "What size offices does Al Wahda Tower offer?",
        a: "It's a large business centre with offices from small to large. Tell us your headcount and we'll check current availability.",
      },
      {
        q: "Is Al Wahda Tower near Al Wahda Mall?",
        a: "Yes, it's in the Al Wahda area beside the mall.",
      },
    ],
    relatedGuides: ["fully-furnished-vs-unfurnished-office-abu-dhabi", "office-space-for-trading-companies-abu-dhabi"],
  },
  {
    slug: "prestige-tower-reem-island",
    name: "Prestige Tower – Reem Island",
    blurb: "Reem Island's leading serviced office tower with access to all amenities.",
    area: "al-reem-island",
    description:
      "Prestige Tower is a serviced office building on Al Reem Island, close to the island's expanding commercial district. It offers flexible packages for businesses that want modern building stock a short bridge crossing from Al Maryah Island.",
    overview:
      "Prestige Tower focuses on serviced offices, so it's set up for companies that want to move in quickly on flexible terms. It's a practical Al Reem Island base for teams that want modern buildings close to Al Maryah Island.",
    access:
      "Al Reem Island is connected by bridges to Al Maryah Island and downtown Abu Dhabi. Ask us about parking and access arrangements.",
    goodFor: ["Teams wanting flexible serviced terms", "Start-ups", "Firms working with ADGM companies"],
    amenities: STANDARD_AMENITIES,
    faqs: [
      {
        q: "Does Prestige Tower offer flexible terms?",
        a: "It's a serviced office building, so packages are designed to be flexible. We'll confirm current terms for your team size.",
      },
      {
        q: "Where on Al Reem Island is Prestige Tower?",
        a: "Ask us for the exact location and directions when we arrange your viewing.",
      },
    ],
    relatedGuides: ["meeting-rooms-abu-dhabi-guide", "global-access-pass-explained"],
  },
];

export const ABOUT_CONTENT = {
  heading: "Professional, Creative, Flexible, Scalable Workspaces In Abu Dhabi",
  body: "Our aim is to allow you to find the perfect Office Rental Abu Dhabi solution for your business. Whether you want to rent office Abu Dhabi space on a flexible monthly term or a fully furnished private suite, we have offices available in all corners of Abu Dhabi to help you choose the right office. We have helped hundreds of businesses search and find the best office space solution for their business. We have also helped companies in Abu Dhabi reduce office space costs by over 50%.",
  points: [
    {
      title: "Trusted by Businesses",
      text: "We are your trusted office space search partner.",
    },
    {
      title: "Workspace Solutions",
      text: "Unmatched solutions for any sized business.",
    },
  ],
  buildingBenefits: [
    { title: "Parking Area", text: "Ample parking spaces for staff and guests." },
    { title: "Restaurants", text: "Onsite food outlets for staff and guests." },
    { title: "Supermarket", text: "Within a few minutes walk." },
  ],
};
