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

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Office Locations", href: "/office-locations" },
  { label: "Towns", href: "/offices" },
  { label: "Guides", href: "/guides" },
  { label: "Office Pricing", href: "/pricing" },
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

export const SERVICES = [
  {
    name: "Office Space Rental Abu Dhabi",
    blurb: "Choose from 1-20 person offices across Abu Dhabi's best business centres.",
  },
  {
    name: "Co Working Space Abu Dhabi",
    blurb: "The best valued co working space and shared desk solutions in the city.",
  },
  {
    name: "Meeting Rooms Rental Abu Dhabi",
    blurb: "Small to large sized meeting rooms for rent, available by the hour or day.",
  },
  {
    name: "Virtual Office Abu Dhabi",
    blurb: "Great packages for a virtual office address, mail handling, and licensing.",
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

// The 8 named buildings as listed on /office-locations. `area` links each
// building to its nearest entry in data/towns.ts for cross-linking and to
// borrow that area's (already-written) landmark list rather than inventing
// new building-specific facts we can't verify.
export const FEATURED_BUILDINGS = [
  {
    slug: "shining-tower-khalidiyah",
    name: "Shining Tower – Khalidiyah",
    blurb: "Grade A office space in the centre of Abu Dhabi with excellent amenities.",
    area: "khalidiyah",
    description:
      "Shining Tower sits in Khalidiyah, a well-established commercial district on the western side of Abu Dhabi Island. The building offers Grade A office space suited to consultancies, trading firms, and professional services that want a central address a short drive from the Corniche and Hamdan Street.",
    amenities: STANDARD_AMENITIES,
    relatedGuides: ["how-to-rent-office-space-in-abu-dhabi", "best-areas-for-office-space-abu-dhabi"],
  },
  {
    slug: "golden-tulip-hamdan-street",
    name: "Golden Tulip - Hamdan Street",
    blurb: "New business centre office spaces in a 4* luxury hotel with top quality amenities.",
    area: "hamdan-street",
    description:
      "Golden Tulip is a hotel-linked business centre on Hamdan Street, one of Abu Dhabi's busiest and most central commercial corridors. It suits trading companies and professional services that want a walkable, well-connected location close to Electra Street and Najda Street.",
    amenities: STANDARD_AMENITIES,
    relatedGuides: ["coworking-vs-private-office-abu-dhabi", "office-space-amenities-explained"],
  },
  {
    slug: "etihad-towers-corniche",
    name: "Etihad Towers – Corniche",
    blurb: "Grade A office space available in the most iconic towers in Abu Dhabi.",
    area: "corniche",
    description:
      "Etihad Towers occupies one of Abu Dhabi's most recognisable addresses on the Corniche waterfront, alongside five-star hotels and government buildings. It's a strong fit for multinational corporations and financial institutions that want a prestigious setting for client meetings.",
    amenities: STANDARD_AMENITIES,
    relatedGuides: ["best-areas-for-office-space-abu-dhabi", "office-space-for-consultancies-abu-dhabi"],
  },
  {
    slug: "al-sila-tower-al-maryah-island",
    name: "Al Sila Tower – Al Maryah Island",
    blurb: "Great office location to be setup in Abu Dhabi Global Market headquarters.",
    area: "al-maryah-island",
    description:
      "Al Sila Tower is based on Al Maryah Island, Abu Dhabi's purpose-built financial free zone and home to the Abu Dhabi Global Market (ADGM). It's popular with fintech companies, asset managers, and regulated financial institutions operating under ADGM's common-law framework.",
    amenities: STANDARD_AMENITIES,
    relatedGuides: ["office-space-near-adgm", "free-zone-vs-mainland-office-abu-dhabi"],
  },
  {
    slug: "world-trade-centre-central",
    name: "World Trade Centre – Central",
    blurb: "Grade A office space with all amenities available at very low cost.",
    area: "al-markaziyah",
    description:
      "World Trade Centre sits in Al Markaziyah, the literal centre of Abu Dhabi city and home to many government departments and long-standing commercial towers. It suits banks, consultancies, and businesses that need to be close to ministries and municipal offices.",
    amenities: STANDARD_AMENITIES,
    relatedGuides: ["average-cost-of-office-space-abu-dhabi", "office-space-for-sme-abu-dhabi"],
  },
  {
    slug: "addax-tower-reem-island",
    name: "Addax Tower - Reem Island",
    blurb: "Great serviced office space in the financial district of Reem Island Abu Dhabi.",
    area: "al-reem-island",
    description:
      "Addax Tower is one of the newer commercial buildings on Al Reem Island, a fast-growing mixed-use development just off Abu Dhabi Island. It attracts startups and corporates drawn to newer building stock and competitive rents compared to the older parts of the island.",
    amenities: STANDARD_AMENITIES,
    relatedGuides: ["office-space-for-tech-startups-abu-dhabi", "abu-dhabi-office-market-overview"],
  },
  {
    slug: "al-wahda-tower-al-muroor",
    name: "Al Wahda Tower – Al Muroor",
    blurb: "A large business centre with small to large offices at very good rates.",
    area: "al-muroor",
    description:
      "Al Wahda Tower is a large business centre on Al Muroor Road, mixing residential and commercial buildings across the district. It's a good option for established SMEs and trading businesses that want large floor plates at better value than a Corniche address.",
    amenities: STANDARD_AMENITIES,
    relatedGuides: ["fully-furnished-vs-unfurnished-office-abu-dhabi", "office-space-for-trading-companies-abu-dhabi"],
  },
  {
    slug: "prestige-tower-reem-island",
    name: "Prestige Tower – Reem Island",
    blurb: "Reem Island's leading serviced office tower with access to all amenities.",
    area: "al-reem-island",
    description:
      "Prestige Tower is a serviced office building on Al Reem Island, close to Addax Tower and the island's expanding commercial district. It offers flexible packages for businesses that want modern building stock a short bridge crossing from Al Maryah Island.",
    amenities: STANDARD_AMENITIES,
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
