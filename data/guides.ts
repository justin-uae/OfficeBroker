export interface GuideSection {
  heading: string;
  body: string;
}

export interface Guide {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  sections: GuideSection[];
}

export const GUIDES: Guide[] = [
  {
    slug: "how-to-rent-office-space-in-abu-dhabi",
    title: "How to Rent Office Space in Abu Dhabi: A Step-by-Step Guide",
    excerpt:
      "A practical walkthrough of the whole process, from shortlisting buildings to signing a Tawtheeq contract.",
    category: "Getting Started",
    sections: [
      {
        heading: "1. Define your requirements",
        body: "Before contacting any landlord, work out your headcount, desired location, must-have amenities, and budget range. Office Broker's advisors usually start every search with these four questions, since they narrow down which business centres are worth viewing.",
      },
      {
        heading: "2. Compare locations and building types",
        body: "Abu Dhabi office rental spans everything from Corniche-facing Grade A towers to value-focused buildings in Mussafah and Madinat Zayed. Rents, included amenities, and contract terms vary significantly between areas, so it pays to compare two or three locations before committing.",
      },
      {
        heading: "3. View shortlisted offices",
        body: "Arrange viewings for your shortlist. Check internet reliability, meeting room availability, parking, and whether utility bills and cleaning are included in the headline price — many quoted rates exclude these.",
      },
      {
        heading: "4. Sign the Tawtheeq contract",
        body: "Most office rentals in Abu Dhabi require a Tawtheeq contract, the municipality's tenancy registration system, which is also typically needed for trade licence renewals. Office Broker handles this paperwork on your behalf as part of the booking process.",
      },
      {
        heading: "5. Move in",
        body: "Furnished offices and coworking desks can usually be occupied within days of signing, while larger fit-outs may take longer. Confirm your move-in date and access card arrangements before your first day.",
      },
    ],
  },
  {
    slug: "coworking-vs-private-office-abu-dhabi",
    title: "Coworking vs Private Office: Which Is Right for Your Abu Dhabi Business?",
    excerpt:
      "Comparing the two most popular ways to rent office space in Abu Dhabi, and who each option suits best.",
    category: "Office Types",
    sections: [
      {
        heading: "What coworking offers",
        body: "Coworking and dedicated desk packages in Abu Dhabi typically start from around 350 AED per month. They suit freelancers, very small teams, and businesses that want to test a location before committing to a longer lease.",
      },
      {
        heading: "What a private office offers",
        body: "A private office gives your team a dedicated, lockable space — commonly priced from around 22,999 AED per year for a four-person office on a Tawtheeq contract. This suits businesses that need confidentiality, a fixed team base, or a registered address for licensing purposes.",
      },
      {
        heading: "Cost comparison",
        body: "On a per-desk basis, coworking is usually cheaper for very small teams, but private offices become more cost-effective once you have four or more staff who need daily desk space, since shared coworking costs scale linearly per person.",
      },
      {
        heading: "Making the decision",
        body: "If your priority is flexibility and low commitment, start with coworking. If you need a stable, brandable, private base for client meetings and a growing team, a private office is the better long-term choice.",
      },
    ],
  },
  {
    slug: "virtual-office-abu-dhabi-explained",
    title: "Virtual Offices in Abu Dhabi Explained",
    excerpt: "What a virtual office actually includes, who uses them, and whether one is enough for your trade licence.",
    category: "Office Types",
    sections: [
      { heading: "What's included", body: "A virtual office typically provides a registered business address, mail handling, and access to meeting rooms on an as-needed basis, without a dedicated desk or office." },
      { heading: "Who uses virtual offices", body: "They are popular with remote-first companies, consultants, and businesses that need an Abu Dhabi address for licensing or banking purposes but don't need daily desk space in the city." },
      { heading: "Licensing considerations", body: "Many free zones and mainland licence categories accept a virtual office address, but requirements vary, so it's worth confirming with your business setup advisor or Office Broker before signing." },
      { heading: "Upgrading later", body: "Most providers allow you to upgrade from a virtual office to a coworking desk or private office later without changing your registered address, which makes it a low-risk way to start." },
    ],
  },
  {
    slug: "average-cost-of-office-space-abu-dhabi",
    title: "What Does Office Space Cost in Abu Dhabi? A Price Guide",
    excerpt: "Typical price ranges for coworking, private offices, and virtual offices across Abu Dhabi.",
    category: "Pricing",
    sections: [
      { heading: "Coworking and shared desks", body: "Shared office and dedicated desk packages generally start from around 350 AED per month, including fibre internet, meeting room access, daily cleaning, and 24-hour entry." },
      { heading: "Private offices", body: "A furnished private office for four people, on a Tawtheeq contract, commonly starts from around 22,999 AED per year, with larger offices priced upward from there depending on size and building grade." },
      { heading: "What affects the price", body: "Location (Corniche and Al Maryah Island command a premium over Mussafah or Madinat Zayed), building grade, included amenities, and contract length all move the price. Since rates are not fixed, getting a tailored quote is the only way to know exact pricing for your shortlist." },
      { heading: "Hidden costs to check", body: "Always ask whether utility bills, parking, and cleaning are included — at Office Broker these are bundled into the headline price, but this is not standard across every provider in the market." },
    ],
  },
  {
    slug: "best-areas-for-office-space-abu-dhabi",
    title: "Best Areas to Rent Office Space in Abu Dhabi",
    excerpt: "A comparison of the island's main business districts and the mainland's emerging commercial hubs.",
    category: "Locations",
    sections: [
      { heading: "Premium island addresses", body: "The Corniche, Al Maryah Island, and Al Reem Island offer the most prestigious addresses in Abu Dhabi, with Grade A towers and proximity to financial institutions and government departments." },
      { heading: "Central value options", body: "Hamdan Street, Al Markaziyah, Najda Street, and Madinat Zayed offer central locations at lower price points than the Corniche, popular with trading firms and SMEs." },
      { heading: "Mainland and suburban options", body: "Khalifa City, Mussafah, and Mohammed Bin Zayed City offer significantly lower rents, particularly suited to contracting, logistics, and industrial-adjacent businesses." },
      { heading: "New and special-purpose districts", body: "Yas Island and Masdar City cater to specific industries — entertainment and media on Yas, and clean-tech and innovation companies within Masdar City Free Zone." },
    ],
  },
  {
    slug: "tawtheeq-contract-guide",
    title: "Tawtheeq Contracts: What Abu Dhabi Tenants Need to Know",
    excerpt: "An explainer on the municipality's tenancy registration system and why it matters for office tenants.",
    category: "Legal & Compliance",
    sections: [
      { heading: "What Tawtheeq is", body: "Tawtheeq is Abu Dhabi Municipality's system for registering tenancy contracts, designed to formalise the landlord-tenant relationship for both residential and commercial leases." },
      { heading: "Why it matters for offices", body: "A registered Tawtheeq contract is typically required when renewing a trade licence, opening a corporate bank account, or applying for employee visas, making it an essential document rather than a formality." },
      { heading: "What's needed to register", body: "Registration generally requires the trade licence, passport copies of signatories, and the tenancy contract itself. Business centre operators experienced in serviced offices, like those Office Broker works with, usually manage this process for tenants." },
      { heading: "Common pitfalls", body: "Delays often occur when documents are incomplete or when a building isn't properly registered to issue Tawtheeq contracts at all — always confirm this before signing with any landlord." },
    ],
  },
  {
    slug: "free-zone-vs-mainland-office-abu-dhabi",
    title: "Free Zone vs Mainland Office Space in Abu Dhabi",
    excerpt: "Understanding the practical differences for businesses choosing where to base their office.",
    category: "Legal & Compliance",
    sections: [
      { heading: "Mainland offices", body: "A mainland licence, registered through the Department of Economic Development, allows you to trade directly across the UAE without restriction and generally requires a Tawtheeq-registered office address." },
      { heading: "Free zone offices", body: "Free zones such as Abu Dhabi Global Market on Al Maryah Island or Masdar City Free Zone offer 100% foreign ownership and streamlined setup, but typically restrict direct trading on the UAE mainland without a local distributor or additional licensing." },
      { heading: "Office requirements differ", body: "Free zones often have their own approved business centres and flexi-desk packages, while mainland tenancies generally need a standard Tawtheeq-registered commercial address." },
      { heading: "Which to choose", body: "If your business will trade primarily within the UAE mainland, a mainland office is usually simpler. If you're a financial services, fintech, or international business, ADGM or another free zone may offer more relevant licensing and regulatory benefits." },
    ],
  },
  {
    slug: "office-space-for-startups-abu-dhabi",
    title: "Office Space for Startups in Abu Dhabi",
    excerpt: "Affordable, flexible options for early-stage companies that need to control costs.",
    category: "Industry Guides",
    sections: [
      { heading: "Start with coworking", body: "Most startups begin with a coworking desk or small dedicated desk package, which keeps fixed costs low and avoids long lease commitments while the business finds its footing." },
      { heading: "Use a virtual office to launch faster", body: "If you need a registered address before you need daily desk space, a virtual office can get your trade licence and bank account moving while you decide on a physical base." },
      { heading: "Plan for growth", body: "Choose a business centre that also offers private offices, so you can move from a shared desk to a private space within the same building as your team grows, without relocating entirely." },
      { heading: "Negotiate short initial terms", body: "Many providers will offer shorter initial contracts for early-stage companies — it's always worth asking, since fixed pricing is rarely truly fixed." },
    ],
  },
  {
    slug: "office-space-for-sme-abu-dhabi",
    title: "Office Space for SMEs in Abu Dhabi",
    excerpt: "What small and medium businesses should prioritise when choosing an office.",
    category: "Industry Guides",
    sections: [
      { heading: "Balancing cost and image", body: "SMEs typically need an office that looks professional to clients without the overhead of a flagship Corniche address. Areas like Hamdan Street, Al Markaziyah, and Khalidiyah often strike this balance well." },
      { heading: "Right-sizing the space", body: "A private office for four to ten people is the most common SME package, usually bundled with meeting room access so you're not paying for conference space you rarely use." },
      { heading: "Included services matter", body: "Daily cleaning, an office boy, tea and coffee, and no separate utility bills meaningfully reduce the admin burden on a small team without dedicated facilities staff." },
      { heading: "Plan for renewals", body: "Annual Tawtheeq-registered contracts are standard; build your renewal date into your business calendar so you can renegotiate or compare alternatives before auto-renewal." },
    ],
  },
  {
    slug: "office-space-for-trading-companies-abu-dhabi",
    title: "Office Space for Trading Companies in Abu Dhabi",
    excerpt: "Why location near souks and ports matters for import-export businesses.",
    category: "Industry Guides",
    sections: [
      { heading: "Why location matters", body: "Trading companies often benefit from being close to Madinat Zayed, Najda Street, or the Tourist Club Area, historically the city's main commercial and souk districts." },
      { heading: "Proximity to the port", body: "Businesses with shipping or import-export operations frequently choose Mina Zayed or Mussafah for easier coordination with port and logistics partners." },
      { heading: "Office size considerations", body: "Trading firms often need modest office space for administration and sales staff, paired with separate warehouse or storage facilities elsewhere — a private office package usually covers the administrative side efficiently." },
      { heading: "Licensing note", body: "General trading licences typically require a mainland Tawtheeq-registered office, so confirm this with your business setup advisor before signing a free zone package." },
    ],
  },
  {
    slug: "office-space-near-abu-dhabi-airport",
    title: "Office Space Near Abu Dhabi International Airport",
    excerpt: "The best areas to base your business if frequent travel or logistics access matters.",
    category: "Locations",
    sections: [
      { heading: "Khalifa City", body: "Minutes from the terminal, Khalifa City offers a fast-growing commercial strip well suited to aviation, logistics, and travel-related businesses." },
      { heading: "Al Raha Beach", body: "A short drive further out, Al Raha Beach combines airport proximity with a premium waterfront setting, attractive to corporates and hospitality businesses alike." },
      { heading: "Masdar City", body: "Also close to the airport, Masdar City Free Zone suits technology and clean-energy companies that want both convenient travel access and free zone licensing." },
      { heading: "Yas Island", body: "A little further along the E11, Yas Island combines airport proximity with Abu Dhabi's main entertainment and events district, useful for media and hospitality businesses." },
    ],
  },
  {
    slug: "office-space-near-adgm",
    title: "Office Space Near Abu Dhabi Global Market (ADGM)",
    excerpt: "Where to base your business if you're licensed through ADGM on Al Maryah Island.",
    category: "Locations",
    sections: [
      { heading: "On Al Maryah Island itself", body: "ADGM-licensed financial firms typically prefer office space directly on Al Maryah Island, including Al Sila Tower, for ease of regulatory proximity and a prestigious client-facing address." },
      { heading: "Nearby Al Reem Island", body: "Al Reem Island, connected by bridge, offers a more cost-effective alternative for back-office or support functions while remaining a short commute from ADGM's headquarters." },
      { heading: "Tourist Club Area", body: "Just across the water, the Tourist Club Area provides another lower-cost option within easy reach of Al Maryah Island." },
      { heading: "What to check", body: "Confirm with your chosen business centre whether they have experience supporting ADGM-licensed entities, since some compliance and registered-address requirements differ from standard mainland tenancies." },
    ],
  },
  {
    slug: "fully-furnished-vs-unfurnished-office-abu-dhabi",
    title: "Fully Furnished vs Unfurnished Office Space in Abu Dhabi",
    excerpt: "Which option saves more time and money depending on your situation.",
    category: "Office Types",
    sections: [
      { heading: "Fully furnished offices", body: "Furnished private offices come with desks, chairs, and basic fit-out already in place, letting a new tenant move in within days — the standard approach for most serviced office packages in Abu Dhabi." },
      { heading: "Unfurnished or shell offices", body: "Unfurnished space gives you full control over layout and branding but requires upfront capital and weeks of fit-out time before you can move in." },
      { heading: "Cost comparison", body: "Furnished offices typically have a higher monthly or annual rate but no upfront capital expenditure, while unfurnished space can be cheaper long-term for very large, long-committed teams willing to invest in their own fit-out." },
      { heading: "Our recommendation", body: "For most businesses under 20 staff, a furnished serviced office remains the faster, lower-risk choice — which is why the majority of Office Broker's listings fall into this category." },
    ],
  },
  {
    slug: "meeting-rooms-abu-dhabi-guide",
    title: "Booking Meeting and Conference Rooms in Abu Dhabi",
    excerpt: "How meeting room access typically works as part of an office rental package.",
    category: "Amenities",
    sections: [
      { heading: "What's usually included", body: "Most office rental packages in Abu Dhabi, including coworking memberships, include a number of meeting room hours per month at no extra charge, with larger conference rooms available for bigger events." },
      { heading: "Booking process", body: "Business centres typically use a simple booking system, often via reception or an app, to reserve meeting rooms in advance and avoid scheduling clashes." },
      { heading: "When you might pay extra", body: "Heavy or frequent use beyond your package's included hours, or booking the largest conference rooms for client events, may incur an additional cost depending on the building." },
      { heading: "Choosing a building with the right rooms", body: "If client-facing meetings are central to your business, prioritise buildings with multiple reception areas and a range of room sizes — several of the towers Office Broker works with offer three separate reception areas for exactly this reason." },
    ],
  },
  {
    slug: "moving-office-checklist-abu-dhabi",
    title: "Office Relocation Checklist for Abu Dhabi Businesses",
    excerpt: "A practical checklist to keep your move on schedule.",
    category: "Getting Started",
    sections: [
      { heading: "8 weeks before", body: "Confirm your new office, sign the Tawtheeq contract, and notify your current landlord of your move-out date according to your existing lease terms." },
      { heading: "4 weeks before", body: "Update your trade licence address, notify your bank, and inform key suppliers and clients of the upcoming change." },
      { heading: "2 weeks before", body: "Arrange IT and internet setup at the new office, book a moving company, and confirm access cards and parking permits for the new building." },
      { heading: "Move week", body: "Update your Google Business listing, website, and email signatures with the new address, and do a final walkthrough of the old office to confirm nothing is left behind." },
    ],
  },
  {
    slug: "office-space-amenities-explained",
    title: "Office Space Amenities in Abu Dhabi: What's Usually Included",
    excerpt: "A breakdown of the amenities bundled into most serviced office packages.",
    category: "Amenities",
    sections: [
      { heading: "Connectivity and utilities", body: "Fibre internet and utility bills are typically included in the headline rental price for serviced offices, removing one of the most variable costs of running an office independently." },
      { heading: "Hospitality services", body: "Daily cleaning, tea and coffee, and an office boy service are standard across most business centres, reducing the need for in-house facilities staff." },
      { heading: "Security and access", body: "24-hour access with card entry and CCTV security are now standard expectations for serviced office buildings across Abu Dhabi." },
      { heading: "Extras worth asking about", body: "Parking permits, global access passes to partner locations worldwide, and discounts on related business services such as company formation are offered by some providers — always worth asking about during your search." },
    ],
  },
  {
    slug: "global-access-pass-explained",
    title: "What Is a Global Office Access Pass?",
    excerpt: "How global coworking passes work for businesses that travel frequently.",
    category: "Amenities",
    sections: [
      { heading: "The concept", body: "A global access pass lets members of a serviced office network use partner locations in other cities and countries, useful for businesses with international travel or multiple offices." },
      { heading: "Typical coverage", body: "Passes can provide access to dozens of partner locations worldwide, letting travelling staff find a desk or meeting room without booking a separate day pass each time." },
      { heading: "Who benefits most", body: "Sales teams, consultants, and founders who travel regularly get the most value from a global pass, since it effectively extends your office membership beyond Abu Dhabi." },
      { heading: "Checking availability", body: "Not every package includes global access by default — confirm with your provider whether it's bundled or available as an add-on." },
    ],
  },
  {
    slug: "company-formation-and-office-space-abu-dhabi",
    title: "Company Formation and Office Space: What Comes First?",
    excerpt: "How securing office space fits into the broader business setup process in Abu Dhabi.",
    category: "Legal & Compliance",
    sections: [
      { heading: "Why you need an address early", body: "Most trade licence applications in Abu Dhabi require a registered office address before the licence can be issued, making office space one of the first practical decisions in company formation." },
      { heading: "Flexi-desk and virtual options", body: "Many entrepreneurs use a flexi-desk or virtual office package specifically to satisfy this licensing requirement while keeping initial costs low." },
      { heading: "Coordinating with your business setup advisor", body: "Office Broker frequently works alongside company formation specialists to ensure the office package chosen meets the specific licence category's requirements." },
      { heading: "Upgrading post-licence", body: "Once trading begins and headcount grows, it's straightforward to upgrade from a virtual or flexi-desk package to a full private office within the same provider's network." },
    ],
  },
  {
    slug: "negotiating-office-rent-abu-dhabi",
    title: "How to Negotiate Office Rent in Abu Dhabi",
    excerpt: "Practical tips for getting a better deal on serviced office space.",
    category: "Pricing",
    sections: [
      { heading: "Prices are rarely fixed", body: "Listed rates for office space are usually a starting point rather than a final price — landlords and business centres typically have room to negotiate, especially on longer contracts." },
      { heading: "Leverage longer commitments", body: "Committing to a 12-month or longer Tawtheeq contract, rather than a rolling monthly arrangement, often unlocks a meaningfully lower rate." },
      { heading: "Compare multiple buildings", body: "Having two or three comparable offers from different buildings gives you genuine leverage in negotiations — this is one of the core reasons businesses use a broker rather than approaching a single landlord directly." },
      { heading: "Ask what's negotiable beyond price", body: "If the headline rate can't move, ask about included parking permits, extra meeting room hours, or a free month at the start of the contract instead." },
    ],
  },
  {
    slug: "serviced-vs-traditional-office-abu-dhabi",
    title: "Serviced Office vs Traditional Lease: Key Differences",
    excerpt: "Understanding the trade-offs between a managed serviced office and a conventional commercial lease.",
    category: "Office Types",
    sections: [
      { heading: "Serviced offices", body: "Serviced offices bundle rent, utilities, cleaning, internet, and reception services into a single price, with shorter, more flexible contract terms than a traditional lease." },
      { heading: "Traditional leases", body: "A traditional commercial lease usually requires you to set up utilities, furnish the space, and arrange cleaning and reception separately, but can offer lower per-square-foot costs for very large, long-term occupiers." },
      { heading: "Flexibility vs control", body: "Serviced offices favour businesses that value speed and flexibility; traditional leases favour businesses that want full control over fit-out and are committing to a location for many years." },
      { heading: "Which is more common in Abu Dhabi", body: "Given the relatively high upfront cost and complexity of traditional commercial fit-outs, most SMEs and many larger businesses in Abu Dhabi now choose serviced office arrangements." },
    ],
  },
  {
    slug: "office-space-for-law-firms-abu-dhabi",
    title: "Office Space for Law Firms in Abu Dhabi",
    excerpt: "Location and amenity priorities for legal practices.",
    category: "Industry Guides",
    sections: [
      { heading: "Why location matters most", body: "Law firms typically prioritise proximity to courts, government departments, and ADGM, making Al Markaziyah, the Corniche, and Al Maryah Island popular choices." },
      { heading: "Confidentiality requirements", body: "Private, lockable offices rather than open coworking desks are generally preferred by legal practices given client confidentiality obligations." },
      { heading: "Meeting room needs", body: "Frequent client meetings make access to professional, well-equipped meeting rooms an important factor when choosing a business centre." },
      { heading: "Registered address considerations", body: "Law firms should confirm that their chosen office package satisfies both Department of Economic Development and relevant bar or regulatory body address requirements." },
    ],
  },
  {
    slug: "office-space-for-consultancies-abu-dhabi",
    title: "Office Space for Consultancies in Abu Dhabi",
    excerpt: "What to prioritise as an advisory or professional services business.",
    category: "Industry Guides",
    sections: [
      { heading: "Image and address", body: "A central, recognisable address like Khalidiyah, Hamdan Street, or Al Markaziyah can lend credibility when meeting prospective clients, without the cost premium of a Corniche tower." },
      { heading: "Lean team sizes", body: "Consultancies often operate with small core teams supplemented by contractors, making a private office for two to six people, with coworking overflow, a common setup." },
      { heading: "Meeting room access", body: "Since consultancy work is relationship-driven, regular access to professional meeting rooms is typically more important than a large private floor area." },
      { heading: "Flexibility for project-based growth", body: "Many consultancies prefer shorter or more flexible contract terms to scale desk numbers up or down around individual project cycles." },
    ],
  },
  {
    slug: "office-space-for-tech-startups-abu-dhabi",
    title: "Office Space for Tech Startups and Innovation Companies",
    excerpt: "Where Abu Dhabi's growing tech and innovation sector tends to base itself.",
    category: "Industry Guides",
    sections: [
      { heading: "Masdar City Free Zone", body: "Purpose-built for clean-tech, energy, and innovation companies, Masdar City offers free zone licensing alongside a community of similar businesses and research institutions." },
      { heading: "Al Reem Island and Al Maryah Island", body: "Newer building stock and proximity to ADGM's fintech-friendly regulatory environment make these islands popular with software and fintech startups." },
      { heading: "Coworking as a starting point", body: "Many early-stage tech teams start in coworking spaces to stay lean, moving to a private office once they raise funding or grow headcount significantly." },
      { heading: "Infrastructure requirements", body: "Reliable fibre internet is non-negotiable for most tech businesses — confirm connection speed and redundancy with any building before committing." },
    ],
  },
  {
    slug: "abu-dhabi-office-market-overview",
    title: "Abu Dhabi Office Market: An Overview",
    excerpt: "A general snapshot of how the office rental market in Abu Dhabi is structured today.",
    category: "Market Insights",
    sections: [
      { heading: "A market split by island and mainland", body: "Abu Dhabi's office market broadly splits between premium Abu Dhabi Island addresses (Corniche, Al Maryah Island, Al Reem Island) and more affordable mainland and suburban options (Mussafah, Khalifa City, Mohammed Bin Zayed City)." },
      { heading: "Growth of serviced and flexible offices", body: "Serviced offices and coworking have grown steadily as more SMEs and startups prioritise flexibility and bundled costs over traditional long-term leases." },
      { heading: "Free zones expanding their footprint", body: "ADGM on Al Maryah Island and Masdar City Free Zone continue to attract financial services and innovation-focused companies respectively, each with their own approved office providers." },
      { heading: "What this means for tenants", body: "With more locations and providers to choose from than ever, businesses benefit from comparing multiple options rather than accepting the first quote — exactly the role Office Broker plays for our clients." },
    ],
  },
  {
    slug: "questions-to-ask-before-renting-office-abu-dhabi",
    title: "10 Questions to Ask Before Renting Office Space in Abu Dhabi",
    excerpt: "A checklist to run through with any landlord or business centre before signing.",
    category: "Getting Started",
    sections: [
      { heading: "Contract and cost questions", body: "Is the price fixed for the full contract term? Are utilities, cleaning, and internet included? Is a Tawtheeq contract included in the service, and who handles the registration paperwork?" },
      { heading: "Access and security questions", body: "Is access available 24/7? Is the building secured with CCTV and card entry? How many parking permits are included, and are visitor spaces available?" },
      { heading: "Flexibility questions", body: "Can I upgrade to a larger office within the same building as my team grows? What is the notice period if I need to leave early?" },
      { heading: "Amenity questions", body: "How many meeting room hours are included per month? Is there a global access pass to other locations? Are there discounts available on related services like company formation?" },
    ],
  },
];
