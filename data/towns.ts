// The 33 district pages (/offices/<slug>/).
//
// Every district has its own hand-written copy (intro, whyHere, considerations, faqs) rather than
// keyword templates, so no two pages read alike. Facts are kept to well-established geography;
// anything a local should double-check is listed in docs/phase-3-verification.md. Prices are
// never stated here — pages read them from PRICING_PACKAGES in data/site.ts.

export interface TownFaq {
  q: string;
  a: string;
}

export interface Town {
  slug: string;
  name: string;
  region: "Abu Dhabi Island" | "Mainland & Suburbs" | "Off-Island & New Communities";
  /** One-line description, used in cards and as the page's lead sentence. */
  summary: string;
  landmarks: string[];
  businessProfile: string;
  transport: string;
  officeType: string;
  /** Slugs of neighbouring districts (must exist in TOWNS). */
  nearby: string[];
  /** Opening paragraph, unique to the district. */
  intro: string;
  /** Why businesses base themselves here. */
  whyHere: string;
  /** Honest trade-offs and what to check when renting here. */
  considerations: string;
  /** Short "good fit for" bullets. */
  goodFor: string[];
  /** Licensing context, only where the district has a specific regime (free zone, industrial zone). */
  licensing?: string;
  /** District-specific questions; general pricing/move-in questions are added by the page. */
  faqs: TownFaq[];
}

export const TOWNS: Town[] = [
  {
    slug: "khalidiyah",
    name: "Khalidiyah",
    region: "Abu Dhabi Island",
    summary:
      "an established district on the western side of Abu Dhabi Island, mixing residential towers, retail streets and mid-rise office buildings",
    landmarks: ["Khalidiyah Mall", "Khalidiyah Park", "Corniche (western end)"],
    businessProfile:
      "consultancies, trading firms and professional services that want a central but calmer setting than downtown",
    transport: "well served by city buses and a short drive from the Corniche, Hamdan Street and Al Bateen",
    officeType: "Grade A and mid-tier office space",
    nearby: ["al-bateen", "al-manhal", "corniche"],
    intro:
      "Khalidiyah gives you a central Abu Dhabi address without the congestion of the downtown grid. The district sits between the Corniche and Al Bateen, so clients can reach you easily, and the streets are lined with established commercial buildings alongside cafés, banks and Khalidiyah Mall.",
    whyHere:
      "Consultancies and professional firms like Khalidiyah because it reads as a serious, central address while rents are usually more moderate than on the Corniche itself. Staff have plenty of lunch and errand options within walking distance, and the residential towers around it mean many employees can live close by.",
    considerations:
      "Street parking is busy at peak times, so confirm how many parking permits come with the office. Building ages vary a lot across the district — ask about lifts, air-conditioning and internet redundancy when you view, not just the office itself.",
    goodFor: ["Consultancies and advisory firms", "Trading company head offices", "Teams that want a central, quieter base"],
    faqs: [
      {
        q: "Is Khalidiyah a good area for a client-facing office?",
        a: "Yes. It's central, well known to taxi drivers and visitors, and close to the Corniche, so it works well for firms that host clients regularly.",
      },
      {
        q: "How does Khalidiyah compare with the Corniche for office space?",
        a: "The Corniche offers the most prestigious tower addresses at a premium. Khalidiyah is a short drive away and usually better value, with a wider mix of building types.",
      },
    ],
  },
  {
    slug: "corniche",
    name: "Corniche",
    region: "Abu Dhabi Island",
    summary:
      "Abu Dhabi's waterfront boulevard along the north-west edge of the island, lined with landmark towers, five-star hotels and government buildings",
    landmarks: ["Etihad Towers", "Corniche Beach", "Emirates Palace Mandarin Oriental"],
    businessProfile:
      "multinationals, financial institutions and premium brands that want a prestigious address for client meetings",
    transport: "served by Corniche Road, with quick access to Khalidiyah, Al Markaziyah and the western end of the island",
    officeType: "Grade A office space in landmark towers",
    nearby: ["khalidiyah", "al-markaziyah", "tourist-club-area"],
    intro:
      "A Corniche address is about as recognisable as it gets in Abu Dhabi. The waterfront is lined with some of the city's best-known towers, including Etihad Towers, and the district's hotels and restaurants make it a natural place to host clients and visiting executives.",
    whyHere:
      "Companies choose the Corniche for image: a sea-view office in a landmark tower signals stability to clients and partners. It's also close to many government entities and banks in the city centre, which suits firms that deal with them regularly.",
    considerations:
      "Expect to pay a premium for the address and the views, so be clear about whether the prestige is worth it for your business. Check visitor parking arrangements, as client parking can matter more here than the office price.",
    goodFor: ["Regional headquarters", "Financial and professional firms", "Businesses that host senior clients"],
    faqs: [
      {
        q: "Is office space on the Corniche expensive?",
        a: "It is one of the most expensive areas in the city because of its landmark towers and sea views. Serviced offices can make a Corniche address more affordable than a full-floor lease.",
      },
      {
        q: "Which towers on the Corniche have serviced offices?",
        a: "Availability changes often. Tell us your team size and budget and we'll check current serviced office options in Corniche towers, including Etihad Towers.",
      },
    ],
  },
  {
    slug: "al-maryah-island",
    name: "Al Maryah Island",
    region: "Off-Island & New Communities",
    summary:
      "Abu Dhabi's financial district and home of Abu Dhabi Global Market (ADGM), with premium office towers, The Galleria and Cleveland Clinic Abu Dhabi",
    landmarks: ["ADGM Square", "The Galleria Al Maryah Island", "Cleveland Clinic Abu Dhabi"],
    businessProfile:
      "banks, asset managers, fintech companies and law firms operating within ADGM's financial centre",
    transport: "linked by bridges to downtown Abu Dhabi and Al Reem Island, close to Sheikh Khalifa Bin Zayed Street",
    officeType: "premium financial-district office space",
    nearby: ["al-reem-island", "tourist-club-area", "al-markaziyah"],
    intro:
      "Al Maryah Island is Abu Dhabi's financial centre. It's where Abu Dhabi Global Market (ADGM) is based, and its towers house banks, investment firms, law firms and a growing fintech community, with The Galleria mall and several hotels on the same island.",
    whyHere:
      "For financial services and fintech companies, being in ADGM is often the reason to be here at all: ADGM is an international financial centre with its own regulator, its own courts and English common law applied directly. Being physically close to the regulator, banks and advisers is a practical advantage for regulated firms.",
    considerations:
      "Rents on Al Maryah are among the highest in Abu Dhabi. If your business is licensed by ADGM, make sure the office you choose meets ADGM's requirements for your licence type before you sign — not every business centre is set up for this.",
    goodFor: ["ADGM-licensed financial firms", "Fintech and investment companies", "Law and advisory firms serving them"],
    licensing:
      "ADGM is a financial free zone with its own Registration Authority and Financial Services Regulatory Authority (FSRA). Companies licensed by ADGM generally need an office or registered address within ADGM's jurisdiction, which covers Al Maryah Island and, since 2023, Al Reem Island. Confirm the specific requirement for your licence with ADGM or your setup advisor.",
    faqs: [
      {
        q: "Do I need an office on Al Maryah Island for an ADGM licence?",
        a: "ADGM-licensed companies generally need an address within ADGM's jurisdiction, which includes Al Maryah Island and Al Reem Island. Requirements vary by licence type, so confirm yours before signing.",
      },
      {
        q: "Can I get a serviced office in ADGM?",
        a: "Yes, several business centres operate on Al Maryah Island, including in the ADGM Square towers. We can check current availability for your team size.",
      },
    ],
  },
  {
    slug: "al-reem-island",
    name: "Al Reem Island",
    region: "Off-Island & New Communities",
    summary:
      "a large mixed-use island next to Al Maryah Island, with high-rise residential and commercial towers, Reem Mall and a growing office district",
    landmarks: ["Addax Tower (City of Lights)", "Reem Mall", "Sun & Sky Towers"],
    businessProfile:
      "start-ups, SMEs, fintech firms and corporates attracted by newer buildings and good value compared with Al Maryah Island",
    transport: "connected by bridges to Al Maryah Island and downtown Abu Dhabi, with access to Sheikh Khalifa Bin Zayed Street",
    officeType: "serviced office space in newer towers",
    nearby: ["al-maryah-island", "tourist-club-area", "al-markaziyah"],
    intro:
      "Al Reem Island has grown into one of Abu Dhabi's busiest live-work districts. Its towers are generally newer than much of the main island's office stock, it's a short bridge from Al Maryah Island, and many staff already live on the island.",
    whyHere:
      "Businesses choose Reem for modern buildings at prices that are usually below Al Maryah Island next door. Since 2023 Al Reem Island has also been part of ADGM's jurisdiction, which has made it a practical option for ADGM-licensed firms that want a lower-cost base.",
    considerations:
      "Traffic on and off the island can build up at peak times, so check routes for your team. If you're relying on ADGM licensing, confirm that the specific building and office are accepted for your licence type.",
    goodFor: ["Start-ups and growing SMEs", "ADGM firms wanting better value", "Teams who live on the island"],
    licensing:
      "Al Reem Island falls within ADGM's jurisdiction (extended to the island in 2023), so some ADGM-licensed companies can base themselves here. Mainland-licensed companies also operate on Reem. Check which regime your office supports before you sign.",
    faqs: [
      {
        q: "Is Al Reem Island part of ADGM?",
        a: "Yes, ADGM's jurisdiction was extended to Al Reem Island in 2023. Whether a particular office qualifies for your ADGM licence depends on the building and licence type, so check before signing.",
      },
      {
        q: "Is Al Reem Island cheaper than Al Maryah Island for offices?",
        a: "Generally yes. Reem offers newer buildings at lower rents than Al Maryah, while still being a short bridge away.",
      },
    ],
  },
  {
    slug: "hamdan-street",
    name: "Hamdan Street",
    region: "Abu Dhabi Island",
    summary:
      "one of the city centre's main commercial streets, lined with offices, hotels, banks and shops",
    landmarks: ["Hamdan Centre", "World Trade Center Abu Dhabi (nearby)", "Golden Tulip business centre"],
    businessProfile:
      "trading companies, retail head offices and service businesses that want a busy, central street address",
    transport: "central, with bus routes along its length and easy access to Electra Street, Najda Street and the Corniche",
    officeType: "business centre office space in established towers",
    nearby: ["electra-street", "najda-street", "al-markaziyah"],
    intro:
      "Hamdan Street runs through the heart of downtown Abu Dhabi. It's one of the city's longest-established commercial addresses, with a mix of office towers, hotel-linked business centres, banks and shops, and everything a team needs within a few minutes' walk.",
    whyHere:
      "It's central, well known and usually much better value than the Corniche, a few blocks away. Trading and service businesses like the steady footfall and the fact that almost everyone in Abu Dhabi knows where Hamdan Street is.",
    considerations:
      "Many buildings are older, so viewing matters: check lifts, washrooms and air-conditioning as well as the office. Downtown parking is tight, so confirm permits and nearby paid parking for visitors.",
    goodFor: ["Trading and distribution companies", "Service businesses with walk-in clients", "Cost-conscious teams wanting a central address"],
    faqs: [
      {
        q: "Is Hamdan Street a good location for a small business office?",
        a: "Yes. It's central, easy for clients to find and generally more affordable than the Corniche, which makes it popular with SMEs and trading firms.",
      },
      {
        q: "Are there serviced offices on Hamdan Street?",
        a: "Yes, including business centres linked to hotels such as the Golden Tulip. We can compare current options along the street.",
      },
    ],
  },
  {
    slug: "al-muroor",
    name: "Al Muroor",
    region: "Abu Dhabi Island",
    summary:
      "a central-island district along Muroor Road, mixing residential blocks with commercial towers and business centres",
    landmarks: ["Al Wahda Mall", "Al Wahda Tower", "Muroor Road"],
    businessProfile:
      "established SMEs and trading businesses that want larger offices at better value than the Corniche",
    transport: "Muroor Road gives fast north–south access across the island towards the mainland bridges",
    officeType: "large business centre office space",
    nearby: ["al-nahyan", "al-rawdah", "madinat-zayed"],
    intro:
      "Al Muroor sits in the middle of Abu Dhabi Island around Muroor Road and Al Wahda Mall. It's a practical, well-connected district where businesses can get larger offices for their money while staying on the island.",
    whyHere:
      "The main draw is value and access: Muroor Road connects quickly to both downtown and the bridges to the mainland, and the district's business centres often have bigger offices than you'll find at the same price further north.",
    considerations:
      "It's more functional than prestigious, so it suits teams who host few clients or don't need a landmark address. Check how close the building is to Muroor Road if staff commute from the mainland.",
    goodFor: ["Growing SMEs needing more space", "Trading and contracting companies", "Teams commuting from the mainland"],
    faqs: [
      {
        q: "Why choose Al Muroor over downtown Abu Dhabi?",
        a: "You usually get more office space for the same budget, with quick road access to both downtown and the mainland.",
      },
      {
        q: "Is there office space near Al Wahda Mall?",
        a: "Yes, there are business centres around Al Wahda Mall, including Al Wahda Tower. We can check current availability.",
      },
    ],
  },
  {
    slug: "tourist-club-area",
    name: "Tourist Club Area (Al Zahiyah)",
    region: "Abu Dhabi Island",
    summary:
      "a busy district at the north-east end of Abu Dhabi Island, also called Al Zahiyah, with hotels, Abu Dhabi Mall and mid-rise offices",
    landmarks: ["Abu Dhabi Mall", "Le Méridien Abu Dhabi", "Bridges to Al Maryah Island"],
    businessProfile:
      "trading, travel and service companies, plus support teams for firms on Al Maryah Island",
    transport: "right next to the bridges to Al Maryah and Al Reem Islands, and close to Mina Zayed",
    officeType: "competitively priced office space",
    nearby: ["al-maryah-island", "al-reem-island", "mina-zayed"],
    intro:
      "The Tourist Club Area, officially Al Zahiyah, is one of Abu Dhabi's older commercial districts at the island's north-east tip. It sits directly across the water from Al Maryah Island, so you're minutes from the financial district while paying downtown prices.",
    whyHere:
      "Firms like the combination of value and location: the area has plenty of established office buildings, hotels for visiting clients and Abu Dhabi Mall for everyday needs, all within a short drive of Al Maryah and Al Reem.",
    considerations:
      "Building quality is mixed, so view before committing. It's a dense area, so check parking for both staff and visitors.",
    goodFor: ["Back-office teams supporting Al Maryah firms", "Trading and travel companies", "SMEs wanting a central, affordable base"],
    faqs: [
      {
        q: "Is the Tourist Club Area the same as Al Zahiyah?",
        a: "Yes. Al Zahiyah is the official name; most people still call it the Tourist Club Area.",
      },
      {
        q: "Is it close to ADGM?",
        a: "Yes, it's directly across the water from Al Maryah Island, a short drive over the bridge.",
      },
    ],
  },
  {
    slug: "al-markaziyah",
    name: "Al Markaziyah",
    region: "Abu Dhabi Island",
    summary:
      "the downtown core of Abu Dhabi, home to World Trade Center Abu Dhabi, banks and long-standing commercial towers",
    landmarks: ["World Trade Center Abu Dhabi", "Central Souk", "Burj Mohammed Bin Rashid"],
    businessProfile:
      "banks, government-facing consultancies and legal firms that need a central address",
    transport: "at the centre of the downtown grid, with quick access to Hamdan Street, the Corniche and Khalidiyah",
    officeType: "Grade A and mid-tier office space",
    nearby: ["hamdan-street", "corniche", "najda-street"],
    intro:
      "Al Markaziyah — literally \"the central area\" — is downtown Abu Dhabi. It's where you'll find World Trade Center Abu Dhabi and the Central Souk, along with many banks and the city's older commercial towers.",
    whyHere:
      "Being in the middle of everything is the point: banks, government offices, courts and clients are all close by, which matters for firms whose work involves frequent in-person visits.",
    considerations:
      "Downtown traffic and parking are the trade-offs. Prices range widely between newer towers such as those at World Trade Center and older buildings a few streets away, so compare a few before deciding.",
    goodFor: ["Firms that visit banks and government offices often", "Legal and advisory practices", "Businesses that want a central, recognisable address"],
    faqs: [
      {
        q: "Are there offices at World Trade Center Abu Dhabi?",
        a: "Yes, World Trade Center Abu Dhabi includes office towers alongside the mall and Central Souk. See our World Trade Centre location page or ask us for current availability.",
      },
      {
        q: "Is Al Markaziyah good for government-facing businesses?",
        a: "Yes. Its central position makes it convenient for firms that regularly visit government entities, banks and courts in the city.",
      },
    ],
  },
  {
    slug: "al-bateen",
    name: "Al Bateen",
    region: "Abu Dhabi Island",
    summary:
      "an upscale, low-rise district on the south-western side of Abu Dhabi Island, known for villas, marinas and a quieter pace",
    landmarks: ["Al Bateen Marina", "Al Bateen Beach", "Al Bateen Wharf"],
    businessProfile:
      "boutique advisory firms, family offices and businesses that want a discreet setting",
    transport: "a short drive from Khalidiyah, Al Manhal and the Corniche",
    officeType: "boutique and private office space",
    nearby: ["khalidiyah", "al-manhal", "corniche"],
    intro:
      "Al Bateen is one of Abu Dhabi Island's most exclusive residential areas, with villas, waterfront dining and Al Bateen Marina. Office space here is limited and low-rise, which is exactly why some firms choose it.",
    whyHere:
      "Family offices, boutique advisers and owner-led businesses value Al Bateen for its privacy and calm. It's a prestigious address that doesn't feel like a busy commercial district.",
    considerations:
      "Commercial stock is limited, so choice is narrower and availability changes quickly. If you need a larger team space or many meeting rooms, nearby Khalidiyah or the Corniche will offer more.",
    goodFor: ["Family offices", "Boutique advisory firms", "Small teams wanting a discreet address"],
    faqs: [
      {
        q: "Is there much office space in Al Bateen?",
        a: "Less than in commercial districts — it's mainly residential. Options do come up, and Khalidiyah next door has more choice.",
      },
      {
        q: "Who usually rents offices in Al Bateen?",
        a: "Mostly small, owner-led firms such as family offices and boutique advisers who prefer a quiet, upmarket setting.",
      },
    ],
  },
  {
    slug: "al-mushrif",
    name: "Al Mushrif",
    region: "Abu Dhabi Island",
    summary:
      "a green, established residential district in the centre-south of the island, with embassies and pockets of commercial space",
    landmarks: ["Mushrif Central Park", "Mushrif Mall", "Zayed Sports City (nearby)"],
    businessProfile:
      "small local firms, NGOs and consultancies looking for lower rents than downtown",
    transport: "close to Muroor Road and the main routes towards the mainland bridges",
    officeType: "affordable office space",
    nearby: ["al-muroor", "al-karama", "al-nahyan"],
    intro:
      "Al Mushrif is a leafy, mostly residential district known for Mushrif Central Park and its villas and embassies. Its commercial buildings are smaller and quieter than the city centre's, with a neighbourhood feel.",
    whyHere:
      "It suits small teams that want a pleasant, central location on the island without downtown prices. Its position towards the south of the island also makes it convenient for staff who commute from the mainland.",
    considerations:
      "Office choice is limited compared with Muroor or downtown, and it's not a destination business address. Check that the building's licence permits your type of business, as some properties are residential-led.",
    goodFor: ["Small consultancies", "Non-profits and associations", "Teams living nearby"],
    faqs: [
      {
        q: "Is Al Mushrif good for a small office?",
        a: "Yes, if you want a quieter, central location on the island at a lower cost than downtown.",
      },
      {
        q: "Is Al Mushrif close to the mainland?",
        a: "It's in the southern half of the island, so the bridges to the mainland are a relatively short drive.",
      },
    ],
  },
  {
    slug: "al-nahyan",
    name: "Al Nahyan",
    region: "Abu Dhabi Island",
    summary:
      "a central-island district next to Al Wahda, mixing residential blocks with practical commercial buildings",
    landmarks: ["Al Nahyan Camp area", "Al Wahda Mall (nearby)", "Al Jazira Club"],
    businessProfile:
      "contracting and trading companies that want practical, well-priced space on the island",
    transport: "good road links via Muroor Road and Airport Road towards the mainland",
    officeType: "value-focused office space",
    nearby: ["al-muroor", "al-mushrif", "madinat-zayed"],
    intro:
      "Al Nahyan, often called Al Nahyan Camp, sits in the middle of Abu Dhabi Island beside Al Wahda. It's a down-to-earth district where many contracting and trading firms keep their island offices.",
    whyHere:
      "Rents are usually well below the city centre, and the main roads to the mainland are close, so it works for businesses whose staff move between the island and project sites or warehouses in Mussafah.",
    considerations:
      "It's practical rather than polished, so it fits teams that don't host many clients. Check building condition and parking carefully at viewings.",
    goodFor: ["Contracting companies", "Trading firms with mainland operations", "Budget-conscious teams on the island"],
    faqs: [
      {
        q: "Is Al Nahyan cheaper than downtown?",
        a: "Usually yes — it's one of the more affordable central-island districts.",
      },
      {
        q: "Is Al Nahyan convenient for Mussafah?",
        a: "Yes, it has good access to the main roads off the island towards Mussafah and the mainland.",
      },
    ],
  },
  {
    slug: "madinat-zayed",
    name: "Madinat Zayed",
    region: "Abu Dhabi Island",
    summary:
      "a central district known for the Madinat Zayed Shopping & Gold Centre and a dense mix of trading offices and small business centres",
    landmarks: ["Madinat Zayed Shopping & Gold Centre", "Al Wahda Mall (nearby)", "Abu Dhabi bus station area"],
    businessProfile:
      "gold and jewellery traders, general trading firms and SMEs that want a well-known commercial address",
    transport: "central and walkable, close to Hamdan Street, Najda Street and Muroor Road",
    officeType: "trading-focused office space",
    nearby: ["najda-street", "al-muroor", "hamdan-street"],
    intro:
      "Madinat Zayed is a busy commercial district in central Abu Dhabi, best known for its Shopping & Gold Centre. It's home to many trading companies and small business centres, and it's easy to reach from across the island.",
    whyHere:
      "Traders like being close to suppliers and customers in the area, and the district's central position and bus links make it accessible for staff and visitors alike.",
    considerations:
      "Offices here tend to be compact and buildings vary in age. It's a busy area, so think about parking and whether clients will be comfortable visiting.",
    goodFor: ["Gold and jewellery traders", "General trading companies", "Small teams wanting a central, accessible office"],
    faqs: [
      {
        q: "What kind of businesses are based in Madinat Zayed?",
        a: "Mainly trading companies — including gold and jewellery traders — along with small service businesses.",
      },
      {
        q: "Is Madinat Zayed easy to reach by public transport?",
        a: "Yes, it's central and close to several major bus routes.",
      },
    ],
  },
  {
    slug: "najda-street",
    name: "Najda Street",
    region: "Abu Dhabi Island",
    summary:
      "a busy downtown street running parallel to Hamdan Street, with banks, exchange houses and small to mid-sized office buildings",
    landmarks: ["Najda Street shops", "Hamdan Street (one block away)", "World Trade Center Abu Dhabi (nearby)"],
    businessProfile:
      "exchange houses, small trading firms and service businesses that want footfall and easy client access",
    transport: "central, within the downtown grid and close to Hamdan Street and Electra Street",
    officeType: "compact and budget-friendly office space",
    nearby: ["hamdan-street", "al-markaziyah", "madinat-zayed"],
    intro:
      "Najda Street sits right in the downtown grid, one block from Hamdan Street. It's lined with banks, exchange houses and smaller office buildings, and it's a practical address for businesses that want to be central without paying tower prices.",
    whyHere:
      "It's central, busy and affordable. For small teams that need clients or customers to drop in, the footfall and visibility are an advantage.",
    considerations:
      "Offices are usually compact, and many buildings are older. Parking downtown is limited, so check what's included.",
    goodFor: ["Small service businesses", "Exchange and finance-related firms", "Start-ups wanting a downtown address on a budget"],
    faqs: [
      {
        q: "Is Najda Street a good budget option downtown?",
        a: "Yes. It's one of the more affordable ways to have a central downtown address.",
      },
      {
        q: "How does Najda Street compare with Hamdan Street?",
        a: "They're a block apart. Hamdan Street has more large towers and business centres; Najda Street tends to have smaller, more affordable offices.",
      },
    ],
  },
  {
    slug: "electra-street",
    name: "Electra Street",
    region: "Abu Dhabi Island",
    summary:
      "a long-established downtown street known for electronics shops, showrooms and small business offices",
    landmarks: ["Electra Street shops", "Hamdan Street (nearby)", "World Trade Center Abu Dhabi (nearby)"],
    businessProfile:
      "distributors, retail-adjacent businesses and trading companies looking for affordable, visible offices",
    transport: "downtown, well connected to Hamdan Street and Muroor Road",
    officeType: "value office space",
    nearby: ["hamdan-street", "al-markaziyah", "madinat-zayed"],
    intro:
      "Electra Street — officially Zayed the Second Street — is one of downtown Abu Dhabi's best-known shopping streets, famous for electronics and showrooms. Above and around the shops are plenty of small offices.",
    whyHere:
      "Distributors and retail-linked businesses like being where their trade happens, and rents are generally modest for such a central location.",
    considerations:
      "It's a busy retail street, so expect noise and traffic. Look at the building entrance and shared areas, as these vary a lot between properties.",
    goodFor: ["Electronics and retail distributors", "Small trading companies", "Teams wanting a visible, central office"],
    faqs: [
      {
        q: "What is Electra Street's official name?",
        a: "Zayed the Second Street, though nearly everyone calls it Electra Street.",
      },
      {
        q: "Is Electra Street good for a showroom-linked office?",
        a: "Yes, it's a long-standing retail street, which suits businesses that want offices close to customers and showrooms.",
      },
    ],
  },
  {
    slug: "al-manhal",
    name: "Al Manhal",
    region: "Abu Dhabi Island",
    summary:
      "a central-west district between Khalidiyah and Al Karamah, mixing residential towers with commercial space",
    landmarks: ["Qasr Al Manhal (Al Manhal Palace)", "Khalidiyah (nearby)", "Al Karamah Street"],
    businessProfile:
      "professional services and SMEs that want a central island base at moderate rents",
    transport: "central, with good links to Khalidiyah, the Corniche and Muroor Road",
    officeType: "centrally located office space",
    nearby: ["khalidiyah", "al-bateen", "al-karama"],
    intro:
      "Al Manhal sits in the western half of Abu Dhabi Island, next to Khalidiyah and Al Karamah. It's a mixed residential and commercial district that gives you a central address with a more neighbourhood feel.",
    whyHere:
      "It's well placed between the Corniche and the middle of the island, and rents are usually more moderate than in Khalidiyah or downtown.",
    considerations:
      "Commercial buildings are spread out rather than clustered, so options are more scattered. Check the building's parking and the commute for your team.",
    goodFor: ["Professional service firms", "SMEs wanting a central location", "Teams living on the western side of the island"],
    faqs: [
      {
        q: "Where is Al Manhal?",
        a: "In the western half of Abu Dhabi Island, between Khalidiyah and Al Karamah.",
      },
      {
        q: "Is Al Manhal good value?",
        a: "Usually yes — it's central but typically more affordable than Khalidiyah or the Corniche.",
      },
    ],
  },
  {
    slug: "al-karama",
    name: "Al Karamah",
    region: "Abu Dhabi Island",
    summary:
      "a mainly residential district in the centre of the island, with small offices serving local businesses",
    landmarks: ["Al Karamah Street", "Al Manhal (nearby)", "Al Mushrif (nearby)"],
    businessProfile:
      "community-focused businesses, clinics and small consultancies",
    transport: "central, close to Muroor Road and the main east–west streets",
    officeType: "affordable office space",
    nearby: ["al-mushrif", "al-manhal", "al-muroor"],
    intro:
      "Al Karamah is a residential-leaning neighbourhood in the centre of Abu Dhabi Island, with smaller offices that serve local businesses and the surrounding community.",
    whyHere:
      "It suits small teams that want a central, low-key location close to where they or their clients live, at lower rents than the commercial districts.",
    considerations:
      "There are few large office buildings, so it's better for small teams than growing companies. Confirm that the property is licensed for commercial use.",
    goodFor: ["Clinics and community services", "Small consultancies", "Owner-run businesses"],
    faqs: [
      {
        q: "Is Al Karamah mainly residential?",
        a: "Yes, it's primarily residential, with a modest amount of office space for local businesses.",
      },
      {
        q: "Can a small company find an office in Al Karamah?",
        a: "Yes, small offices are available, though choice is narrower than in nearby commercial districts.",
      },
    ],
  },
  {
    slug: "al-rawdah",
    name: "Al Rawdah",
    region: "Abu Dhabi Island",
    summary:
      "a quiet residential district bordering Al Muroor, with a handful of commercial buildings for local SMEs",
    landmarks: ["Muroor Road", "Al Wahda Mall (nearby)", "Al Nahyan (nearby)"],
    businessProfile:
      "small trading firms and professional practices looking for lower-cost alternatives to the city centre",
    transport: "close to Muroor Road and the routes towards Mussafah and the mainland",
    officeType: "budget office space",
    nearby: ["al-muroor", "al-nahyan", "madinat-zayed"],
    intro:
      "Al Rawdah is a quiet residential area next to Al Muroor. It has a small number of commercial buildings, which makes it a lower-cost option for businesses that want to stay on the island.",
    whyHere:
      "Small firms choose it for affordability and easy access to Muroor Road, which connects quickly to downtown and the mainland.",
    considerations:
      "Options are limited, and it's not a business destination. It works best for teams that don't need to impress visiting clients.",
    goodFor: ["Small trading firms", "Professional practices on a budget", "Teams commuting from the mainland"],
    faqs: [
      {
        q: "Is Al Rawdah good for a low-cost office?",
        a: "Yes, it's one of the more affordable places to have an office on the island, though choice is limited.",
      },
      {
        q: "What's near Al Rawdah?",
        a: "Al Muroor, Al Nahyan and Al Wahda Mall are all close by.",
      },
    ],
  },
  {
    slug: "mina-zayed",
    name: "Mina Zayed",
    region: "Abu Dhabi Island",
    summary:
      "Abu Dhabi's original port district at the north-east of the island, now mixing markets, logistics and creative spaces",
    landmarks: ["Mina Zayed Port", "Al Mina Fish Market", "Warehouse421"],
    businessProfile:
      "shipping agents, logistics and trading companies, alongside creative and cultural businesses",
    transport: "at the north-east of the island near the Tourist Club Area, with road links to Saadiyat Island",
    officeType: "logistics and trading office space",
    nearby: ["tourist-club-area", "al-markaziyah", "saadiyat-island"],
    intro:
      "Mina Zayed is Abu Dhabi's historic port area. Most container traffic moved to Khalifa Port, but Mina Zayed still has its markets, cruise and port activity, and the Warehouse421 arts space has brought creative businesses into the area.",
    whyHere:
      "Shipping, logistics and trading firms that work with the port or the markets value being on the doorstep, and rents are usually lower than in the city centre next door.",
    considerations:
      "Parts of the area are being redeveloped, so check what's planned around any building you consider. It's an industrial-feeling district in places, which won't suit every client-facing business.",
    goodFor: ["Shipping and logistics agents", "Food and market traders", "Creative studios"],
    faqs: [
      {
        q: "Is Mina Zayed still a working port?",
        a: "Most container shipping moved to Khalifa Port, but Mina Zayed still has port, cruise and market activity.",
      },
      {
        q: "Who rents offices in Mina Zayed?",
        a: "Mainly logistics, shipping and trading companies, plus a growing number of creative businesses.",
      },
    ],
  },
  {
    slug: "mussafah",
    name: "Mussafah",
    region: "Mainland & Suburbs",
    summary:
      "Abu Dhabi's largest industrial and commercial area on the mainland, with warehouses, workshops and supporting offices",
    landmarks: ["Mussafah Industrial Area", "ICAD (next door)", "Mussafah Bridge"],
    businessProfile:
      "contracting, manufacturing, logistics and trading companies that need offices near their operations",
    transport: "linked to Abu Dhabi Island by Mussafah Bridge and to the mainland highway network",
    officeType: "practical, industrial-area office space",
    nearby: ["icad", "mohammed-bin-zayed-city", "shakhbout-city"],
    intro:
      "Mussafah is the industrial and commercial heart of mainland Abu Dhabi. Thousands of workshops, warehouses and contractors are based here, and many of them keep their offices on site or close by.",
    whyHere:
      "If your operations are in Mussafah, an office here cuts travel time and keeps management close to the work. Rents are also usually far lower than on the island.",
    considerations:
      "Mussafah is large, and traffic within it can be slow, so pick a location near your own site. It's a working industrial area, so it's less suited to businesses that host corporate clients.",
    goodFor: ["Contractors and engineering firms", "Logistics and warehousing companies", "Manufacturers and workshops"],
    faqs: [
      {
        q: "Is Mussafah cheaper than the island for offices?",
        a: "Generally yes — it's one of the more affordable office locations in Abu Dhabi.",
      },
      {
        q: "Are there serviced offices in Mussafah?",
        a: "Yes, there are business centres in Mussafah aimed at contracting and industrial companies. Ask us for current options.",
      },
    ],
  },
  {
    slug: "khalifa-city",
    name: "Khalifa City",
    region: "Mainland & Suburbs",
    summary:
      "a large, established residential community on the mainland near Abu Dhabi International Airport, with a busy commercial strip",
    landmarks: ["Abu Dhabi International Airport (nearby)", "Khalifa City commercial strip", "Al Raha Beach (nearby)"],
    businessProfile:
      "family-run SMEs, consultancies and aviation-linked businesses serving the mainland communities",
    transport: "close to the airport and the main highways between Abu Dhabi Island, Yas Island and Dubai",
    officeType: "suburban office space",
    nearby: ["al-raha-beach", "masdar-city", "yas-island"],
    intro:
      "Khalifa City is one of the mainland's largest family communities, minutes from Abu Dhabi International Airport. Its commercial strip has a growing number of offices serving the many residents and businesses on this side of the city.",
    whyHere:
      "Many people now live on the mainland, so a Khalifa City office can mean a much shorter commute for your team. It's also handy for businesses that travel often or work with clients near the airport, Yas Island or Masdar City.",
    considerations:
      "If your clients are mostly downtown, factor in the drive onto the island. Offices are generally smaller-scale than island towers.",
    goodFor: ["Teams living on the mainland", "Businesses that travel frequently", "Local service providers"],
    faqs: [
      {
        q: "How far is Khalifa City from the airport?",
        a: "It's very close — typically a short drive, which makes it convenient for travel-heavy businesses.",
      },
      {
        q: "Is Khalifa City good for a small company office?",
        a: "Yes, especially if your team lives on the mainland or your clients are nearby.",
      },
    ],
  },
  {
    slug: "al-raha-beach",
    name: "Al Raha Beach",
    region: "Mainland & Suburbs",
    summary:
      "a waterfront development on the mainland between the island and the airport, with residential towers and select office buildings",
    landmarks: ["Al Bandar", "Al Zeina", "Al Raha Beach waterfront"],
    businessProfile:
      "real estate, hospitality and corporate offices that want a waterfront address near the airport",
    transport: "directly off the main highway between the island and Dubai, close to Yas Island and the airport",
    officeType: "premium waterfront office space",
    nearby: ["khalifa-city", "yas-island", "masdar-city"],
    intro:
      "Al Raha Beach is a waterfront community on the mainland, with developments such as Al Bandar and Al Zeina. It offers a more premium setting than most mainland locations, close to both Yas Island and the airport.",
    whyHere:
      "Companies choose it for a good-looking waterfront address without the island's traffic, and for its easy access to the highway towards Dubai.",
    considerations:
      "Office stock is limited compared with the island, so availability can be tight. Check visitor parking and access arrangements in mixed-use buildings.",
    goodFor: ["Real estate and hospitality firms", "Companies working between Abu Dhabi and Dubai", "Teams living on the mainland"],
    faqs: [
      {
        q: "Is Al Raha Beach convenient for Dubai?",
        a: "Yes, it's right by the main highway towards Dubai, which suits companies working across both cities.",
      },
      {
        q: "Are offices at Al Raha Beach premium?",
        a: "It's one of the more upmarket mainland locations, with a waterfront setting.",
      },
    ],
  },
  {
    slug: "yas-island",
    name: "Yas Island",
    region: "Off-Island & New Communities",
    summary:
      "Abu Dhabi's leisure and entertainment island, home to Yas Marina Circuit, theme parks, Yas Mall and the Yas Bay waterfront",
    landmarks: ["Yas Marina Circuit", "Yas Mall", "Yas Bay"],
    businessProfile:
      "events, media, hospitality and entertainment companies, plus firms drawn to its mixed-use developments",
    transport: "directly off the main highway, close to Abu Dhabi International Airport",
    officeType: "modern office space in mixed-use developments",
    nearby: ["al-raha-beach", "saadiyat-island", "khalifa-city"],
    intro:
      "Yas Island is best known for Yas Marina Circuit, its theme parks and Yas Mall, but it has also become a place to work, with offices in its newer mixed-use areas such as Yas Bay. It's close to the airport and the highway to Dubai.",
    whyHere:
      "Events, media and hospitality companies like being close to the venues and partners they work with. Yas is also home to twofour54's media and entertainment community.",
    considerations:
      "Traffic around major events can be heavy, so check the event calendar against your working pattern. Office availability is more limited than in the city centre.",
    goodFor: ["Events and entertainment companies", "Media and creative businesses", "Hospitality and tourism firms"],
    licensing:
      "Media, gaming and entertainment businesses may be able to license through twofour54, Abu Dhabi's media free zone, which has a presence on Yas Island. Other companies on Yas typically hold mainland licences. Confirm with your setup advisor which applies to you.",
    faqs: [
      {
        q: "Can I have a media company office on Yas Island?",
        a: "Yes. Yas Island hosts twofour54's media and entertainment community, as well as mainland-licensed businesses. Check which licence fits your business.",
      },
      {
        q: "Is Yas Island close to the airport?",
        a: "Yes, it's a short drive from Abu Dhabi International Airport.",
      },
    ],
  },
  {
    slug: "saadiyat-island",
    name: "Saadiyat Island",
    region: "Off-Island & New Communities",
    summary:
      "Abu Dhabi's cultural island, home to Louvre Abu Dhabi, NYU Abu Dhabi and beach resorts, with a small, premium commercial footprint",
    landmarks: ["Louvre Abu Dhabi", "NYU Abu Dhabi", "Saadiyat Beach"],
    businessProfile:
      "cultural organisations, education-related bodies and high-end consultancies",
    transport: "connected by highway bridge to the north-east of Abu Dhabi Island and onwards to Yas Island",
    officeType: "premium boutique office space",
    nearby: ["mina-zayed", "tourist-club-area", "yas-island"],
    intro:
      "Saadiyat Island is Abu Dhabi's cultural district, home to Louvre Abu Dhabi, NYU Abu Dhabi and some of the city's best beaches. Office space is limited and mostly premium, attached to mixed-use and cultural developments.",
    whyHere:
      "Cultural, educational and creative organisations choose Saadiyat to be close to the institutions they work with, and it offers a distinctive, high-end setting.",
    considerations:
      "There are relatively few offices, so expect limited choice and premium pricing. It's a short drive from downtown, but not walking distance to the main business districts.",
    goodFor: ["Cultural and arts organisations", "Education-related businesses", "Boutique consultancies"],
    faqs: [
      {
        q: "Is there office space on Saadiyat Island?",
        a: "Some, mostly in mixed-use and cultural developments. Availability is limited, so tell us your requirements early.",
      },
      {
        q: "How far is Saadiyat from downtown Abu Dhabi?",
        a: "It's a short drive across the bridge from the north-east of the main island.",
      },
    ],
  },
  {
    slug: "al-reef",
    name: "Al Reef",
    region: "Mainland & Suburbs",
    summary:
      "a mid-market residential community on the mainland near the airport, with a local retail and office centre",
    landmarks: ["Al Reef Downtown", "Abu Dhabi International Airport (nearby)", "Al Reef Villas"],
    businessProfile:
      "family-run businesses, clinics and SMEs serving the local community",
    transport: "close to the airport and the main highways",
    officeType: "community-based office space",
    nearby: ["khalifa-city", "al-raha-beach", "masdar-city"],
    intro:
      "Al Reef is a popular mainland community near Abu Dhabi International Airport, with its own retail and office area in Al Reef Downtown. It serves the many families who live in the community and around it.",
    whyHere:
      "Local service businesses — clinics, tutors, maintenance firms — choose Al Reef to be close to their customers, and it's convenient for owners who live in the area.",
    considerations:
      "Office space is small-scale, so it suits local businesses rather than larger corporate teams. Check commercial licensing for the specific unit.",
    goodFor: ["Clinics and wellness businesses", "Local service providers", "Owner-run SMEs living nearby"],
    faqs: [
      {
        q: "Is Al Reef good for a local business office?",
        a: "Yes, it's well suited to businesses serving the surrounding residential community.",
      },
      {
        q: "Is Al Reef near the airport?",
        a: "Yes, it's one of the communities closest to Abu Dhabi International Airport.",
      },
    ],
  },
  {
    slug: "mohammed-bin-zayed-city",
    name: "Mohammed Bin Zayed City (MBZ City)",
    region: "Mainland & Suburbs",
    summary:
      "a large mainland residential district next to Mussafah, with commercial strips popular with SMEs and trading companies",
    landmarks: ["Mazyad Mall", "Mussafah (next door)", "MBZ City commercial streets"],
    businessProfile:
      "trading and contracting companies that want lower rents close to Mussafah",
    transport: "next to Mussafah, with good access to the mainland highways",
    officeType: "affordable mainland office space",
    nearby: ["mussafah", "shakhbout-city", "baniyas"],
    intro:
      "Mohammed Bin Zayed City, usually called MBZ City, is one of the biggest residential districts on the mainland. Its commercial streets and mixed-use buildings host plenty of small and mid-sized companies, many with operations in neighbouring Mussafah.",
    whyHere:
      "It offers a more comfortable office setting than Mussafah's industrial streets while staying next door to it, and many staff already live in MBZ.",
    considerations:
      "Traffic at the main junctions can be slow at peak times. Offices are mostly in smaller buildings, so plan for growth.",
    goodFor: ["Contractors with sites in Mussafah", "Trading companies", "Teams living on the mainland"],
    faqs: [
      {
        q: "Is MBZ City close to Mussafah?",
        a: "Yes, it's right next to Mussafah, which makes it popular with companies that operate there.",
      },
      {
        q: "Is MBZ City affordable for offices?",
        a: "Generally yes — it's one of the more affordable mainland options with a comfortable setting.",
      },
    ],
  },
  {
    slug: "shakhbout-city",
    name: "Shakhbout City",
    region: "Mainland & Suburbs",
    summary:
      "a newer mainland residential community near MBZ City and Mussafah, with an emerging local commercial centre",
    landmarks: ["Shakhbout City community centre", "MBZ City (nearby)", "Mussafah (nearby)"],
    businessProfile:
      "local service businesses, clinics and small offices",
    transport: "linked to MBZ City, Mussafah and Baniyas by the mainland road network",
    officeType: "neighbourhood office space",
    nearby: ["mohammed-bin-zayed-city", "mussafah", "baniyas"],
    intro:
      "Shakhbout City (formerly known as Khalifa City B) is a newer residential community on the mainland. As it has grown, so has demand for local offices serving its residents.",
    whyHere:
      "It suits businesses that serve the community directly, and owners who want an office close to home.",
    considerations:
      "The commercial centre is still developing, so choice is limited. It's not a destination for corporate client meetings.",
    goodFor: ["Clinics and community services", "Local trades and maintenance firms", "Small owner-run businesses"],
    faqs: [
      {
        q: "Is Shakhbout City the same as Khalifa City B?",
        a: "Yes, Shakhbout City was formerly known as Khalifa City B.",
      },
      {
        q: "Is there office space in Shakhbout City?",
        a: "There is a growing amount of small-scale commercial space serving the community.",
      },
    ],
  },
  {
    slug: "baniyas",
    name: "Baniyas",
    region: "Mainland & Suburbs",
    summary:
      "one of the largest and longest-established mainland communities east of the city, with a substantial local commercial centre",
    landmarks: ["Bawabat Al Sharq Mall", "Baniyas town centre", "Abu Dhabi–Al Ain Road"],
    businessProfile:
      "retail, trading and service businesses serving a large residential population",
    transport: "on the main routes towards Al Ain and back to the island",
    officeType: "value mainland office space",
    nearby: ["mohammed-bin-zayed-city", "al-shamkha", "al-wathba"],
    intro:
      "Baniyas is one of mainland Abu Dhabi's largest and oldest communities, with its own established town centre and Bawabat Al Sharq Mall. It has a steady local economy of shops, services and trading businesses.",
    whyHere:
      "Businesses serving the eastern mainland — and those with links to Al Ain — find Baniyas a convenient, affordable base.",
    considerations:
      "It's a long drive to the island's business districts, so it suits locally focused teams. Office buildings are generally modest in size.",
    goodFor: ["Retail and service businesses", "Trading firms serving the eastern mainland", "Companies with links to Al Ain"],
    faqs: [
      {
        q: "Is Baniyas convenient for Al Ain?",
        a: "Yes, it's on the main routes towards Al Ain.",
      },
      {
        q: "What sort of offices are in Baniyas?",
        a: "Mostly smaller offices in the town centre serving local businesses.",
      },
    ],
  },
  {
    slug: "al-shamkha",
    name: "Al Shamkha",
    region: "Mainland & Suburbs",
    summary:
      "a growing residential suburb on the eastern mainland, with an expanding base of local businesses",
    landmarks: ["Al Shamkha community retail", "Baniyas (nearby)", "Al Wathba (nearby)"],
    businessProfile:
      "community-focused SMEs and service providers",
    transport: "on the mainland road network towards Baniyas and central Abu Dhabi",
    officeType: "low-cost suburban office space",
    nearby: ["baniyas", "al-wathba", "khalifa-city"],
    intro:
      "Al Shamkha is a fast-growing suburb on the eastern mainland. Its residential growth has brought new local shops and offices to serve the community.",
    whyHere:
      "Rents are low and the area's population is growing, which suits businesses that serve local households.",
    considerations:
      "It's far from the island's business districts and choice is limited, so it suits locally focused businesses.",
    goodFor: ["Local service providers", "Clinics", "Home-grown small businesses"],
    faqs: [
      {
        q: "Is Al Shamkha good for a local business?",
        a: "Yes, for businesses serving the growing local community.",
      },
      {
        q: "Is office space in Al Shamkha cheap?",
        a: "It's among the lower-cost locations in Abu Dhabi, though choice is limited.",
      },
    ],
  },
  {
    slug: "al-wathba",
    name: "Al Wathba",
    region: "Mainland & Suburbs",
    summary:
      "a semi-rural area on the road to Al Ain, known for Al Wathba Wetland Reserve and a smaller industrial and commercial base",
    landmarks: ["Al Wathba Wetland Reserve", "Al Wathba Cycle Track", "Abu Dhabi–Al Ain Road"],
    businessProfile:
      "agricultural, industrial and logistics businesses that want larger plots and lower costs",
    transport: "along the Abu Dhabi–Al Ain road",
    officeType: "industrial-adjacent office space",
    nearby: ["baniyas", "al-shamkha", "mohammed-bin-zayed-city"],
    intro:
      "Al Wathba lies on the road between Abu Dhabi and Al Ain. It's known for the Al Wathba Wetland Reserve and its cycling track, and it has a smaller base of agricultural, industrial and logistics businesses.",
    whyHere:
      "Businesses that need land or are on the Abu Dhabi–Al Ain corridor can keep costs low here.",
    considerations:
      "It's remote from the city's commercial centres, and dedicated office space is limited. Most companies here have offices attached to their own sites.",
    goodFor: ["Agricultural businesses", "Logistics on the Al Ain corridor", "Industrial companies needing space"],
    faqs: [
      {
        q: "Is Al Wathba practical for a city-facing business?",
        a: "Not usually — it's best for businesses with operations in the area or along the Al Ain road.",
      },
      {
        q: "Are there serviced offices in Al Wathba?",
        a: "Options are limited. Nearby Baniyas or MBZ City offer more choice.",
      },
    ],
  },
  {
    slug: "masdar-city",
    name: "Masdar City",
    region: "Off-Island & New Communities",
    summary:
      "a sustainable urban development near the airport, home to Masdar City Free Zone, Khalifa University's Masdar campus and clean-tech companies",
    landmarks: ["Khalifa University (Masdar campus)", "Masdar City Free Zone", "Abu Dhabi International Airport (nearby)"],
    businessProfile:
      "renewable energy, clean-tech, technology start-ups and research organisations",
    transport: "next to the airport and Khalifa City, with direct highway access",
    officeType: "free zone office space",
    nearby: ["khalifa-city", "al-raha-beach", "yas-island"],
    intro:
      "Masdar City is a planned sustainable city next to Abu Dhabi International Airport. It's home to Masdar City Free Zone, Khalifa University's Masdar campus and a community of clean-energy, technology and research companies.",
    whyHere:
      "Technology and sustainability companies choose Masdar for its free zone licensing, its start-up programmes and being among similar businesses and researchers. It's also very close to the airport.",
    considerations:
      "If you're licensing through Masdar City Free Zone, you'll generally need an office or flexi-desk approved by the free zone. Mainland-licensed firms should check that a Masdar office works for their licence.",
    goodFor: ["Clean-tech and energy companies", "Technology start-ups", "Research and development teams"],
    licensing:
      "Masdar City Free Zone licenses companies in sectors including technology, sustainability and research, and offers its own office and flexi-desk options. Free zone companies generally need a free-zone-approved address. Confirm the current requirements with Masdar City Free Zone or your setup advisor.",
    faqs: [
      {
        q: "Do I need a Masdar City office for a Masdar City Free Zone licence?",
        a: "Free zone companies generally need an address approved by the free zone, such as an office or flexi-desk in Masdar City. Check the requirement for your licence type.",
      },
      {
        q: "Is Masdar City near the airport?",
        a: "Yes, it's right next to Abu Dhabi International Airport.",
      },
    ],
  },
  {
    slug: "al-maqtaa",
    name: "Al Maqtaa",
    region: "Mainland & Suburbs",
    summary:
      "the area around Maqta Bridge where Abu Dhabi Island meets the mainland, near the Sheikh Zayed Grand Mosque",
    landmarks: ["Maqta Bridge", "Al Maqta Fort", "Sheikh Zayed Grand Mosque (nearby)"],
    businessProfile:
      "hospitality, tourism and businesses that move between the island and the mainland",
    transport: "a key crossing between the island and the mainland via Maqta Bridge",
    officeType: "well-connected gateway office space",
    nearby: ["mussafah", "khalifa-city", "capital-district"],
    intro:
      "Al Maqtaa surrounds Maqta Bridge, one of the historic crossings between Abu Dhabi Island and the mainland, near the Sheikh Zayed Grand Mosque. Hotels and commercial buildings line the waterfront on both sides.",
    whyHere:
      "Its location between the island and the mainland makes it convenient for teams that split their time between both, and its hotels suit hospitality and tourism businesses.",
    considerations:
      "Office options are fewer than in the main districts, and access depends on which side of the bridge the building is. Check the daily route for your team.",
    goodFor: ["Hospitality and tourism businesses", "Teams working between island and mainland", "Companies near the Grand Mosque area"],
    faqs: [
      {
        q: "Where is Al Maqtaa?",
        a: "Around Maqta Bridge, where Abu Dhabi Island meets the mainland, near the Sheikh Zayed Grand Mosque.",
      },
      {
        q: "Is Al Maqtaa good for reaching both the island and mainland?",
        a: "Yes, its position at the bridge makes both sides easy to reach.",
      },
    ],
  },
  {
    slug: "capital-district",
    name: "Capital District",
    region: "Off-Island & New Communities",
    summary:
      "a planned government and institutional district on the mainland, designed to host federal entities, embassies and supporting businesses",
    landmarks: ["Zayed University (Abu Dhabi campus)", "MBZ City (nearby)", "Federal government buildings"],
    businessProfile:
      "government-facing consultancies, institutional offices and service providers",
    transport: "on the mainland near MBZ City and Khalifa City, with access to the main highways",
    officeType: "institutional-grade office space",
    nearby: ["mohammed-bin-zayed-city", "khalifa-city", "al-maqtaa"],
    intro:
      "Capital District is a planned district on the Abu Dhabi mainland, designed as a home for federal government entities, embassies and the businesses that work with them. Development has been gradual, with institutions such as Zayed University's Abu Dhabi campus already in place.",
    whyHere:
      "Firms that work closely with the government entities located here benefit from being nearby, and newer buildings offer modern office space.",
    considerations:
      "The district is still developing, so check which entities are actually operating nearby and what amenities exist around the building today, not just what's planned.",
    goodFor: ["Government-facing consultancies", "Institutional and education-related organisations", "Service providers to federal entities"],
    faqs: [
      {
        q: "What is Capital District in Abu Dhabi?",
        a: "A planned mainland district intended for federal government entities, embassies and related businesses, near MBZ City and Khalifa City.",
      },
      {
        q: "Is Capital District fully developed?",
        a: "Not yet — development has been gradual, so check what's operating near any building you consider.",
      },
    ],
  },
  {
    slug: "icad",
    name: "ICAD (Industrial City of Abu Dhabi)",
    region: "Mainland & Suburbs",
    summary:
      "a dedicated industrial zone next to Mussafah for manufacturing, processing and logistics, now part of the KEZAD group",
    landmarks: ["ICAD zones", "Mussafah (next door)", "Khalifa Port (by road)"],
    businessProfile:
      "manufacturers, processors and logistics companies that need offices next to their facilities",
    transport: "connected to Mussafah and the mainland highway network towards Khalifa Port",
    officeType: "industrial business park office space",
    nearby: ["mussafah", "mohammed-bin-zayed-city", "shakhbout-city"],
    intro:
      "The Industrial City of Abu Dhabi (ICAD) is a purpose-built industrial zone beside Mussafah, made up of several numbered zones for manufacturing, processing and logistics. It's operated as part of the KEZAD group.",
    whyHere:
      "Industrial companies based in ICAD keep management and administration on site or close by, avoiding a long commute between office and plant.",
    considerations:
      "It's an industrial zone, so it suits operational offices rather than client-facing ones. Licensing and leasing rules can differ from the standard mainland, so check with the zone operator.",
    goodFor: ["Manufacturers", "Processing and fabrication companies", "Logistics and warehousing operators"],
    licensing:
      "ICAD is managed within the KEZAD group, which has its own leasing and licensing arrangements for industrial and logistics companies. Confirm the current rules with KEZAD or your setup advisor before committing to an office.",
    faqs: [
      {
        q: "Who manages ICAD?",
        a: "ICAD is part of the KEZAD group, which runs several industrial and economic zones in Abu Dhabi.",
      },
      {
        q: "Can I rent a standalone office in ICAD?",
        a: "Most offices in ICAD are attached to industrial facilities. For standalone serviced offices nearby, Mussafah and MBZ City offer more choice.",
      },
    ],
  },
];

export function getTown(slug: string) {
  return TOWNS.find((t) => t.slug === slug);
}
