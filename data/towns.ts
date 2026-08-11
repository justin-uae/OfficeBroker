export interface Town {
  slug: string;
  name: string;
  region: "Abu Dhabi Island" | "Mainland & Suburbs" | "Off-Island & New Communities";
  summary: string;
  landmarks: string[];
  businessProfile: string;
  transport: string;
  officeType: string;
  nearbyTowns: string[];
}

export const TOWNS: Town[] = [
  {
    slug: "khalidiyah",
    name: "Khalidiyah",
    region: "Abu Dhabi Island",
    summary:
      "a long-established residential and commercial district on the western side of Abu Dhabi Island, known for its mix of retail strips, embassies, and mid-rise office towers",
    landmarks: ["Khalidiyah Mall", "Bain Al Jessrain views", "Khalidiyah Park"],
    businessProfile:
      "consultancies, trading firms, and professional services that value a central but slightly quieter setting away from the busiest parts of downtown",
    transport: "well served by Abu Dhabi's bus network and a short drive from the Corniche and Hamdan Street",
    officeType: "Grade A office space",
    nearbyTowns: ["Al Bateen", "Al Manhal", "Corniche"],
  },
  {
    slug: "corniche",
    name: "Corniche",
    region: "Abu Dhabi Island",
    summary:
      "the prestigious waterfront stretch along the northern edge of Abu Dhabi Island, lined with five-star hotels, government buildings, and some of the most recognisable office towers in the emirate",
    landmarks: ["Etihad Towers", "Corniche Beach", "Emirates Palace"],
    businessProfile:
      "multinational corporations, financial institutions, and luxury brands that want a prestigious Corniche address for client meetings",
    transport: "served by the Corniche road network with direct access to Khalidiyah and Al Markaziyah",
    officeType: "Grade A office space in iconic towers",
    nearbyTowns: ["Khalidiyah", "Al Markaziyah", "Al Bateen"],
  },
  {
    slug: "al-maryah-island",
    name: "Al Maryah Island",
    region: "Abu Dhabi Island",
    summary:
      "Abu Dhabi's purpose-built financial free zone, home to the Abu Dhabi Global Market (ADGM) and a cluster of premium office towers, retail, and hospitality",
    landmarks: ["ADGM Headquarters", "The Galleria Mall", "Cleveland Clinic Abu Dhabi"],
    businessProfile:
      "fintech companies, asset managers, law firms, and regulated financial institutions operating under ADGM's common-law framework",
    transport: "linked to Al Reem Island and the mainland via bridges, with easy access to Sheikh Zayed Bridge",
    officeType: "premium financial-district office space",
    nearbyTowns: ["Al Reem Island", "Tourist Club Area", "Al Markaziyah"],
  },
  {
    slug: "al-reem-island",
    name: "Al Reem Island",
    region: "Abu Dhabi Island",
    summary:
      "a fast-growing mixed-use island development just off Abu Dhabi Island, combining residential towers, retail, and an expanding commercial district",
    landmarks: ["Addax Tower", "Reem Mall", "Sun & Sky Towers"],
    businessProfile:
      "startups, SMEs, and corporates attracted by newer building stock and competitive rents compared to the older parts of the island",
    transport: "connected by bridge to Al Maryah Island and the mainland, a short drive from the airport road",
    officeType: "serviced office space in newly built towers",
    nearbyTowns: ["Al Maryah Island", "Tourist Club Area", "Al Khalidiyah"],
  },
  {
    slug: "hamdan-street",
    name: "Hamdan Street",
    region: "Abu Dhabi Island",
    summary:
      "one of the busiest and most central commercial corridors in Abu Dhabi, running through the heart of the city and packed with retail, hotels, and office buildings",
    landmarks: ["Hamdan Centre", "World Trade Centre Mall", "Golden Tulip Hotel"],
    businessProfile:
      "trading companies, retail head offices, and professional services drawn to one of the most walkable and well-connected commercial streets on the island",
    transport: "central location with bus routes running its full length and easy access to Electra Street and Najda Street",
    officeType: "business centre office space in 4-star hotel-linked towers",
    nearbyTowns: ["Electra Street", "Najda Street", "Al Markaziyah"],
  },
  {
    slug: "al-muroor",
    name: "Al Muroor",
    region: "Abu Dhabi Island",
    summary:
      "a major arterial district running along Al Muroor Road, mixing residential blocks with commercial buildings and large business centre towers",
    landmarks: ["Al Wahda Mall", "Al Wahda Tower", "Abu Dhabi Sports Club"],
    businessProfile:
      "established SMEs and trading businesses that benefit from large floor plates and good value office space relative to the Corniche",
    transport: "Al Muroor Road provides fast access across the island and onto Sheikh Zayed Bridge towards the mainland",
    officeType: "large business centre office space",
    nearbyTowns: ["Al Nahyan", "Al Rawdah", "Madinat Zayed"],
  },
  {
    slug: "tourist-club-area",
    name: "Tourist Club Area (Al Zahiyah)",
    region: "Abu Dhabi Island",
    summary:
      "a busy eastern district of Abu Dhabi Island also known as Al Zahiyah, historically one of the city's main trading and hospitality hubs",
    landmarks: ["Abu Dhabi National Exhibition Centre (ADNEC) access", "Sheraton Corniche", "Fish Souk"],
    businessProfile:
      "import-export companies, logistics-adjacent businesses, and trading firms that value proximity to the port and exhibition venues",
    transport: "close to ADNEC and Mina Zayed, with quick access to Al Reem Island via bridge",
    officeType: "competitively priced office space",
    nearbyTowns: ["Al Reem Island", "Mina Zayed", "Al Markaziyah"],
  },
  {
    slug: "al-markaziyah",
    name: "Al Markaziyah",
    region: "Abu Dhabi Island",
    summary:
      "the literal centre of Abu Dhabi city, home to many government departments, banks, and long-standing commercial towers",
    landmarks: ["Abu Dhabi Municipality", "Central Market area", "Sheikh Khalifa Park"],
    businessProfile:
      "banks, government-facing consultancies, and legal firms that need to be close to ministries and municipal offices",
    transport: "extremely central with quick access to Hamdan Street, the Corniche, and Khalidiyah",
    officeType: "Grade A and mid-tier office space",
    nearbyTowns: ["Hamdan Street", "Corniche", "Najda Street"],
  },
  {
    slug: "al-bateen",
    name: "Al Bateen",
    region: "Abu Dhabi Island",
    summary:
      "an upscale, low-rise district on the western tip of Abu Dhabi Island known for waterfront villas, diplomatic missions, and a more relaxed business setting",
    landmarks: ["Al Bateen Marina", "Al Bateen Executive Airport", "NYU Abu Dhabi proximity"],
    businessProfile:
      "boutique advisory firms, family offices, and businesses that prefer a quieter, more private working environment close to the water",
    transport: "a short drive from Khalidiyah and the Corniche, with marina and airport access nearby",
    officeType: "boutique and private office space",
    nearbyTowns: ["Khalidiyah", "Al Manhal", "Corniche"],
  },
  {
    slug: "al-mushrif",
    name: "Al Mushrif",
    region: "Abu Dhabi Island",
    summary:
      "a green, established residential district with pockets of commercial activity, popular with embassies and family-run businesses",
    landmarks: ["Mushrif Central Park", "Zayed Sports City proximity", "Khalifa Park"],
    businessProfile:
      "smaller local enterprises, NGOs, and consultancies that benefit from lower commercial rents than the city centre",
    transport: "connected to Al Muroor Road and within easy reach of Zayed Sports City and the airport road",
    officeType: "affordable office space",
    nearbyTowns: ["Al Muroor", "Al Nahyan", "Al Manhal"],
  },
  {
    slug: "al-nahyan",
    name: "Al Nahyan",
    region: "Abu Dhabi Island",
    summary:
      "a mixed residential and light-industrial district close to the centre of the island, with a steady base of trading and contracting companies",
    landmarks: ["Al Nahyan Camp area", "Al Wahda Mall proximity", "Mafraq direction"],
    businessProfile:
      "contracting firms, trading companies, and logistics-light businesses that need practical, well-priced office space",
    transport: "good road links via Al Muroor Road towards the mainland and Mussafah",
    officeType: "value-focused office space",
    nearbyTowns: ["Al Muroor", "Al Mushrif", "Madinat Zayed"],
  },
  {
    slug: "madinat-zayed",
    name: "Madinat Zayed",
    region: "Abu Dhabi Island",
    summary:
      "a central commercial district known for its gold souk and dense concentration of trading offices and small business centres",
    landmarks: ["Madinat Zayed Gold Souk", "Al Wahda Mall", "Liwa Street"],
    businessProfile:
      "jewellery and gold trading companies, general trading firms, and SMEs that want a well-known commercial address",
    transport: "central and walkable, close to Hamdan Street and Najda Street",
    officeType: "trading-focused office space",
    nearbyTowns: ["Najda Street", "Al Muroor", "Hamdan Street"],
  },
  {
    slug: "najda-street",
    name: "Najda Street",
    region: "Abu Dhabi Island",
    summary:
      "a busy commercial street parallel to Hamdan Street, lined with banks, exchange houses, and small to mid-sized office buildings",
    landmarks: ["Najda Street souks", "Liwa Centre", "Central Market area"],
    businessProfile:
      "exchange houses, small trading firms, and service businesses that want high footfall and easy client access",
    transport: "centrally located with quick access across the downtown grid",
    officeType: "compact and budget-friendly office space",
    nearbyTowns: ["Hamdan Street", "Al Markaziyah", "Madinat Zayed"],
  },
  {
    slug: "electra-street",
    name: "Electra Street",
    region: "Abu Dhabi Island",
    summary:
      "a long-standing commercial corridor known for electronics retail, car showrooms, and a wide range of small business offices",
    landmarks: ["Electra Street retail strip", "World Trade Centre proximity", "Al Wahda direction"],
    businessProfile:
      "retail-adjacent businesses, distributors, and trading companies looking for affordable, high-visibility office space",
    transport: "well connected to Hamdan Street and Al Muroor Road",
    officeType: "value office space",
    nearbyTowns: ["Hamdan Street", "Al Muroor", "Madinat Zayed"],
  },
  {
    slug: "al-manhal",
    name: "Al Manhal",
    region: "Abu Dhabi Island",
    summary:
      "a central, well-connected district close to Sheikh Zayed Bridge, mixing residential towers with growing commercial space",
    landmarks: ["Al Manhal Palace area", "Sheikh Zayed Bridge access", "Khalidiyah proximity"],
    businessProfile:
      "professional services and SMEs that want a central base with quick access to the mainland",
    transport: "direct access onto Sheikh Zayed Bridge towards Khalifa City and the mainland",
    officeType: "centrally located office space",
    nearbyTowns: ["Khalidiyah", "Al Bateen", "Al Mushrif"],
  },
  {
    slug: "al-karama",
    name: "Al Karamah",
    region: "Abu Dhabi Island",
    summary:
      "a residential-leaning district with a growing number of small offices serving the local community and nearby businesses",
    landmarks: ["Al Karamah Park", "Officers Club proximity", "Al Mushrif direction"],
    businessProfile:
      "community-focused businesses, clinics, and small consultancies",
    transport: "linked to Al Muroor Road and central Abu Dhabi",
    officeType: "affordable office space",
    nearbyTowns: ["Al Mushrif", "Al Muroor", "Al Manhal"],
  },
  {
    slug: "al-rawdah",
    name: "Al Rawdah",
    region: "Abu Dhabi Island",
    summary:
      "a quiet residential district bordering Al Muroor, with select commercial buildings catering to local SMEs",
    landmarks: ["Al Rawdah Park", "Al Wahda Mall proximity", "Al Muroor Road"],
    businessProfile:
      "small trading firms and professional practices seeking lower-cost alternatives to the city centre",
    transport: "good access to Al Muroor Road and onward to Mussafah and the mainland",
    officeType: "budget office space",
    nearbyTowns: ["Al Muroor", "Al Nahyan", "Madinat Zayed"],
  },
  {
    slug: "mina-zayed",
    name: "Mina Zayed",
    region: "Abu Dhabi Island",
    summary:
      "Abu Dhabi's original port district, now undergoing redevelopment with cultural and creative-industry projects alongside its trading heritage",
    landmarks: ["Abu Dhabi Port (old)", "Fish, Vegetable & Fruit Market", "Mina Zayed art district"],
    businessProfile:
      "logistics, shipping agencies, and trading companies, alongside a growing number of creative and cultural enterprises",
    transport: "close to ADNEC and the Tourist Club Area, with direct port access",
    officeType: "logistics and trading office space",
    nearbyTowns: ["Tourist Club Area", "Al Markaziyah", "Al Reem Island"],
  },
  {
    slug: "mussafah",
    name: "Mussafah",
    region: "Mainland & Suburbs",
    summary:
      "Abu Dhabi's largest industrial and light-manufacturing zone on the mainland, with an enormous concentration of warehouses, workshops, and supporting offices",
    landmarks: ["Mussafah Industrial Area", "ICAD (Industrial City of Abu Dhabi)", "Mussafah Bridge"],
    businessProfile:
      "contracting, manufacturing, logistics, and trading companies that need office space close to their warehouses and workshops",
    transport: "directly linked to Abu Dhabi Island via Mussafah Bridge and to the wider mainland road network",
    officeType: "practical, industrial-zone office space",
    nearbyTowns: ["Khalifa City", "Al Maqtaa", "Shakhbout City"],
  },
  {
    slug: "khalifa-city",
    name: "Khalifa City",
    region: "Mainland & Suburbs",
    summary:
      "a large, well-established residential community on the mainland close to Abu Dhabi International Airport, with a fast-growing commercial strip",
    landmarks: ["Abu Dhabi International Airport proximity", "Khalifa City retail strip", "Al Raha Beach nearby"],
    businessProfile:
      "logistics and aviation-adjacent businesses, family-run SMEs, and consultancies serving the surrounding residential population",
    transport: "minutes from Abu Dhabi International Airport and well connected to the E11 and E10 highways",
    officeType: "suburban office space",
    nearbyTowns: ["Al Raha Beach", "Mussafah", "Al Shamkha"],
  },
  {
    slug: "al-raha-beach",
    name: "Al Raha Beach",
    region: "Mainland & Suburbs",
    summary:
      "a premium waterfront community on the mainland between the airport and the island, known for high-end residential towers and select office buildings",
    landmarks: ["Al Raha Beach promenade", "Eastern Mangroves direction", "Yas Island proximity"],
    businessProfile:
      "real estate, hospitality, and corporate offices that want a premium address between the airport and the city centre",
    transport: "direct access to the E11 highway, close to both the airport and Yas Island",
    officeType: "premium waterfront office space",
    nearbyTowns: ["Khalifa City", "Yas Island", "Al Bateen"],
  },
  {
    slug: "yas-island",
    name: "Yas Island",
    region: "Off-Island & New Communities",
    summary:
      "a major leisure, entertainment, and growing business hub on the mainland, home to Yas Marina Circuit, theme parks, and an expanding office and retail district",
    landmarks: ["Yas Marina Circuit", "Yas Mall", "Yas Bay"],
    businessProfile:
      "events, hospitality, media, and entertainment companies, along with corporates drawn to the area's growing mixed-use developments",
    transport: "direct access from the E11 highway, close to Abu Dhabi International Airport",
    officeType: "modern office space in mixed-use developments",
    nearbyTowns: ["Al Raha Beach", "Saadiyat Island", "Khalifa City"],
  },
  {
    slug: "saadiyat-island",
    name: "Saadiyat Island",
    region: "Off-Island & New Communities",
    summary:
      "a cultural and lifestyle destination just off Abu Dhabi Island, home to major museums, beach resorts, and a small but premium commercial footprint",
    landmarks: ["Louvre Abu Dhabi", "Saadiyat Beach", "NYU Abu Dhabi"],
    businessProfile:
      "cultural institutions, education-related organisations, and high-end consultancies",
    transport: "connected by bridge to Abu Dhabi Island, close to Al Bateen and the Corniche",
    officeType: "premium boutique office space",
    nearbyTowns: ["Al Bateen", "Yas Island", "Corniche"],
  },
  {
    slug: "al-reef",
    name: "Al Reef",
    region: "Mainland & Suburbs",
    summary:
      "a popular mid-market residential community on the mainland near the airport, with a growing retail and office strip serving residents and surrounding businesses",
    landmarks: ["Al Reef Downtown", "Abu Dhabi International Airport proximity", "Khalifa City direction"],
    businessProfile:
      "family-run businesses, clinics, and SMEs serving the local residential population",
    transport: "close to the airport and the E10/E11 highway network",
    officeType: "community-based office space",
    nearbyTowns: ["Khalifa City", "Mohammed Bin Zayed City", "Al Shamkha"],
  },
  {
    slug: "mohammed-bin-zayed-city",
    name: "Mohammed Bin Zayed City (MBZ City)",
    region: "Mainland & Suburbs",
    summary:
      "a large residential district on the mainland, increasingly home to SMEs and trading companies looking for affordable office space outside the island",
    landmarks: ["MBZ City retail strip", "Mussafah proximity", "Bawabat Al Sharq Mall"],
    businessProfile:
      "trading and contracting companies that want lower rents while remaining close to Mussafah's industrial base",
    transport: "good access to Mussafah and the wider mainland highway network",
    officeType: "affordable mainland office space",
    nearbyTowns: ["Mussafah", "Shakhbout City", "Al Shamkha"],
  },
  {
    slug: "shakhbout-city",
    name: "Shakhbout City",
    region: "Mainland & Suburbs",
    summary:
      "a newer mainland residential community with an emerging local commercial centre catering to its growing population",
    landmarks: ["Shakhbout City community centre", "Baniyas proximity", "Mussafah direction"],
    businessProfile:
      "local service businesses, clinics, and small offices supporting the surrounding community",
    transport: "linked to Baniyas and Mussafah via the mainland road network",
    officeType: "neighbourhood office space",
    nearbyTowns: ["Baniyas", "Mussafah", "Mohammed Bin Zayed City"],
  },
  {
    slug: "baniyas",
    name: "Baniyas",
    region: "Mainland & Suburbs",
    summary:
      "one of the largest and longest-established mainland communities east of Abu Dhabi Island, with a substantial local commercial centre",
    landmarks: ["Baniyas town centre", "Baniyas East and West", "Al Wathba direction"],
    businessProfile:
      "retail, trading, and service businesses serving one of the mainland's largest residential populations",
    transport: "connected via the E20 and E22 highways towards both the island and Al Ain road",
    officeType: "value mainland office space",
    nearbyTowns: ["Shakhbout City", "Al Wathba", "Mohammed Bin Zayed City"],
  },
  {
    slug: "al-shamkha",
    name: "Al Shamkha",
    region: "Mainland & Suburbs",
    summary:
      "a growing residential suburb on the outskirts of Abu Dhabi mainland, with an expanding base of local businesses",
    landmarks: ["Al Shamkha community retail", "Baniyas proximity", "Al Wathba direction"],
    businessProfile:
      "community-focused SMEs and service providers",
    transport: "accessible via the E20 highway towards Baniyas and central Abu Dhabi",
    officeType: "low-cost suburban office space",
    nearbyTowns: ["Baniyas", "Al Wathba", "Mohammed Bin Zayed City"],
  },
  {
    slug: "al-wathba",
    name: "Al Wathba",
    region: "Mainland & Suburbs",
    summary:
      "a semi-rural mainland area on the way to Al Ain, known for the Al Wathba Wetland Reserve and a smaller, more industrial commercial base",
    landmarks: ["Al Wathba Wetland Reserve", "Al Wathba Cycle Track", "Al Ain road"],
    businessProfile:
      "agricultural, industrial, and logistics businesses that benefit from larger plots and lower commercial costs",
    transport: "positioned along the Abu Dhabi–Al Ain highway",
    officeType: "industrial-adjacent office space",
    nearbyTowns: ["Baniyas", "Al Shamkha", "Mussafah"],
  },
  {
    slug: "masdar-city",
    name: "Masdar City",
    region: "Off-Island & New Communities",
    summary:
      "a purpose-built sustainable urban development near the airport, home to clean-tech, research, and innovation-focused companies",
    landmarks: ["Masdar Institute", "Free zone business park", "Abu Dhabi International Airport proximity"],
    businessProfile:
      "renewable energy firms, technology startups, and research institutions operating within Masdar City Free Zone",
    transport: "close to Abu Dhabi International Airport with direct highway access",
    officeType: "free zone office space",
    nearbyTowns: ["Khalifa City", "Al Raha Beach", "Mussafah"],
  },
  {
    slug: "al-maqtaa",
    name: "Al Maqtaa",
    region: "Mainland & Suburbs",
    summary:
      "a transitional district connecting Abu Dhabi Island to the mainland, known for the Maqta Bridge and a mix of hospitality and commercial properties",
    landmarks: ["Maqta Bridge", "Sheikh Zayed Grand Mosque proximity", "Qasr Al Watan"],
    businessProfile:
      "hospitality, tourism, and government-adjacent businesses benefitting from proximity to the Grand Mosque and Presidential Palace",
    transport: "a key gateway between the island and the mainland via Maqta Bridge",
    officeType: "well-connected gateway office space",
    nearbyTowns: ["Mussafah", "Khalifa City", "Al Bateen"],
  },
  {
    slug: "capital-district",
    name: "Capital District (Bain Al Jessrain)",
    region: "Off-Island & New Communities",
    summary:
      "a planned government and institutional district near the Sheikh Zayed Grand Mosque, designed to host federal authorities and supporting businesses",
    landmarks: ["Sheikh Zayed Grand Mosque", "Qasr Al Watan", "Federal government buildings"],
    businessProfile:
      "government-facing consultancies, legal firms, and institutional offices",
    transport: "close to Maqta Bridge with direct access to both the island and mainland highways",
    officeType: "institutional-grade office space",
    nearbyTowns: ["Al Maqtaa", "Khalifa City", "Mussafah"],
  },
  {
    slug: "icad",
    name: "ICAD (Industrial City of Abu Dhabi)",
    region: "Mainland & Suburbs",
    summary:
      "a dedicated industrial zone adjoining Mussafah, purpose-built for manufacturing, processing, and logistics companies",
    landmarks: ["ICAD I, II and III zones", "Mussafah Industrial Area", "Khalifa Port direction"],
    businessProfile:
      "manufacturers, processors, and logistics companies that need office space adjoining their production facilities",
    transport: "directly connected to Mussafah and the wider mainland highway network towards Khalifa Port",
    officeType: "industrial business park office space",
    nearbyTowns: ["Mussafah", "Mohammed Bin Zayed City", "Al Wathba"],
  },
];
