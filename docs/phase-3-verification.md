# Phase 3 – What we need from Office Broker

The website now has space for real details, photos, reviews and team profiles. Each item below
stays hidden on the site until it's filled in, so nothing made up is ever shown. Send the answers
to the web team. They go into the files named in brackets.

---

## 1. Building details (8 buildings) → `data/site.ts`, `verified` block

For each building, please confirm:

| Detail | Example |
|---|---|
| Date you checked | 15 Jan 2027 |
| Full street address | Al Khalidiyah St, Tower name, Floor X |
| Office sizes available | 1–2 person, 4 person, 6–10 person |
| Availability right now | Available now / Limited availability / Waiting list |
| Are all 7 standard amenities really available here? | Yes / No, which ones are missing |
| 3–6 real photos of the building and offices | Your own photos, not stock images |

Buildings:
- [ ] Shining Tower – Khalidiyah
- [ ] Golden Tulip – Hamdan Street: is it still a hotel business centre? Is the hotel still a 4-star Golden Tulip?
- [ ] Etihad Towers – Corniche: which tower are the offices in?
- [ ] Al Sila Tower – Al Maryah Island (ADGM Square)
- [ ] World Trade Centre – Central: which tower are the offices in?
- [ ] Addax Tower – Reem Island (City of Lights)
- [ ] Al Wahda Tower – Al Muroor: confirm the building name and location next to Al Wahda Mall
- [ ] Prestige Tower – Reem Island: exact location on the island

Until a building's amenities are confirmed, its page says "Typical amenities".

## 2. Prices → `data/site.ts`, `PRICING_PACKAGES`

- [ ] Coworking from **350 AED/month**: still correct?
- [ ] Private office (4 people) from **22,999 AED/year**: still correct?
- [ ] Virtual office starting price (currently shown as "On request")
- [ ] Meeting room hourly and daily starting price (currently "On request")
- [ ] Does a coworking package come with a Tawtheeq contract or an address that can be used for a licence? (currently "Ask us" in the pricing table)

## 3. District facts for a local to check → `data/towns.ts`

The 33 district pages were rewritten and the obvious errors were fixed. Please have someone who
knows Abu Dhabi well check these points in particular:

- [ ] **Capital District**: its location (mainland, near MBZ City), the "planned government district" description, and Zayed University as a landmark
- [ ] **Al Reem Island**: that ADGM's jurisdiction has covered Reem since 2023 (it appears on the Reem, Addax Tower and ADGM guide pages)
- [ ] **ICAD**: that it's run as part of the KEZAD group
- [ ] **Yas Island**: that twofour54 has a presence there
- [ ] **Shakhbout City**: that it was formerly called Khalifa City B
- [ ] **Al Manhal, Al Karamah, Al Rawdah**: landmarks and descriptions
- [ ] **Every district**: images in `public/images/towns/` need to be real photos of that district. Some images in the original upload were AI-generated or edited ("image-gen", "envato-labs-image-edit"), so replace any that don't show the real place.

## 4. Licensing content → guides and district pages

These sections were corrected but should be checked by a licensed business setup adviser:

- [ ] Free zone vs mainland guide: ADDED, 100% foreign ownership on the mainland since 2021, and the list of free zones (ADGM, Masdar City, KEZAD, twofour54)
- [ ] ADGM guide: ADGM Registration Authority, FSRA, English common law, Reem jurisdiction
- [ ] Law firms guide: legal practices licensed by the Abu Dhabi Judicial Department (ADJD) on the mainland
- [ ] Start-ups guide: Hub71 in ADGM

## 5. Testimonials → `data/trust.ts`, `TESTIMONIALS`

For each one: the client's own words, their name, role and company, the date, and where it came
from (a Google review link, an email or direct feedback). **Only include it with the client's
written permission** (`consent: true`). If possible, link each testimonial to the district,
building or service it relates to, so it appears on that page.

Copying real Google reviews (with the link) is the quickest way to start.

## 6. Case studies → `data/trust.ts`, `CASE_STUDIES`

Real clients you've helped. The client can be anonymous ("A fintech start-up"), but the facts must be true:
- Area / building, service, team size
- The challenge, what you did, the result (for example: "moved in within 5 days", "cut rent by 30%")
- Client permission

## 7. Adviser profiles → `data/trust.ts`, `ADVISORS`

For each adviser who agrees to appear:
- Name, job title, a 2–3 sentence bio, languages spoken
- The areas they specialise in
- A professional headshot, saved as `public/images/team/<name>.jpg`
- LinkedIn URL (optional)
- Which guides they've reviewed (they'll be credited as "Reviewed by" on those guides)
