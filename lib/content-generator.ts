import { Town } from "@/data/towns";
import { PRICING_PACKAGES } from "@/data/site";

// District pages are written per district in data/towns.ts. This file only builds the few pieces
// that are deliberately shared: the title/description pattern and the two general FAQs every
// district page answers (price and move-in), worded around that district's own office type.

const [coworking, privateOffice] = PRICING_PACKAGES;

// Short form of a district name for titles: "ICAD (Industrial City of Abu Dhabi)" -> "ICAD".
const shortName = (t: Town) => t.name.replace(/\s*\(.*\)$/, "");

// Search results show ~60-65 characters including the " | Office Broker" suffix (16 chars), so
// fall back to shorter phrasings for long district names.
export function townMetaTitle(t: Town) {
  const options = [
    `Office Space for Rent in ${t.name}, Abu Dhabi`,
    `Office Space for Rent in ${shortName(t)}, Abu Dhabi`,
    `Office Space in ${shortName(t)}, Abu Dhabi`,
    `Office Space in ${shortName(t)}`,
  ];
  return options.find((o) => o.length <= 49) ?? options[options.length - 1];
}

export function townMetaDescription(t: Town) {
  const name = shortName(t);
  const two = t.goodFor.slice(0, 2).map((g) => g.toLowerCase()).join(" and ");
  const one = t.goodFor[0].toLowerCase();
  // Keep within the ~160 characters search engines show, trimming detail until it fits.
  const options = [
    `Office space in ${name}, Abu Dhabi for ${two}. Serviced offices from ${privateOffice.price} AED/year, coworking from ${coworking.price} AED/month.`,
    `Office space in ${name}, Abu Dhabi for ${two}. Serviced offices from ${privateOffice.price} AED/year.`,
    `Office space in ${name}, Abu Dhabi for ${one}. Serviced offices from ${privateOffice.price} AED/year.`,
  ];
  return options.find((o) => o.length <= 160) ?? options[options.length - 1];
}

export function townGeneralFaqs(t: Town) {
  return [
    {
      q: `How much does office space cost in ${t.name}?`,
      a: `As a guide, coworking desks start from ${coworking.price} AED per month and a furnished four-person private office from ${privateOffice.price} AED per year. Prices for ${t.officeType} in ${t.name} depend on the building, size and contract length, so ask us for a quote.`,
    },
    {
      q: `How quickly can I move into an office in ${t.name}?`,
      a: `Furnished serviced offices and coworking desks can usually be occupied within days of signing, with the Tawtheeq contract arranged as part of the process. Larger or custom spaces take longer.`,
    },
  ];
}
