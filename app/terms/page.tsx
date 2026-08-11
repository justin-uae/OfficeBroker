import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import { SITE } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Terms & Conditions",
  description:
    "Office Broker's terms and conditions of use, covering our role as a broker, pricing information, and liability when you use this website.",
  path: "/terms",
});

const SECTIONS = [
  {
    heading: "1. Who We Are",
    body: `Office Broker ("we", "us", "our") is an office space brokerage operating in Abu Dhabi, United Arab Emirates, registered at ${SITE.address}. We help businesses find and rent office space, virtual offices, co-working desks, and meeting rooms across Abu Dhabi by connecting them with landlords and business centre operators. By using this website (the "Site") or submitting an enquiry to us, you agree to the terms below.`,
  },
  {
    heading: "2. Our Role as a Broker",
    body: "Office Broker acts as an intermediary between prospective tenants and the landlords, business centres, and building operators that own or manage the office space listed or described on this Site. We are not the landlord or the operator of any building we introduce you to. Any lease, licence, or service agreement you enter into is between you and the relevant landlord or operator, and is subject to that party's own terms, availability, and approval process (including Tawtheeq registration where applicable).",
  },
  {
    heading: "3. Pricing Information",
    body: "Prices, packages, and availability shown on this Site (including on the Pricing page and any town or guide page) are indicative and provided for general guidance only. Rates are not fixed, may change without notice, and depend on the specific building, term length, and package agreed with the landlord or operator. Always confirm final pricing and terms directly with us or the relevant provider before making a decision.",
  },
  {
    heading: "4. Accuracy of Content",
    body: "We make reasonable efforts to keep the information on this Site accurate and up to date, but we do not guarantee that every detail (including building names, amenities, or town descriptions) is complete, current, or error-free. Content is provided for informational purposes and should not be relied upon as a substitute for direct confirmation with our team.",
  },
  {
    heading: "5. Third-Party Links",
    body: "This Site may link to third-party websites, including social media, Google Maps, and WhatsApp. We are not responsible for the content, accuracy, or privacy practices of those third-party sites.",
  },
  {
    heading: "6. Intellectual Property",
    body: "The text, layout, and branding of this Site belong to Office Broker unless otherwise stated. You may not copy or republish substantial parts of this Site for commercial purposes without our permission.",
  },
  {
    heading: "7. Limitation of Liability",
    body: "Office Broker is not liable for any indirect or consequential loss arising from your use of this Site or reliance on information published on it, including pricing or availability that has since changed. Nothing in these terms limits liability that cannot be excluded under UAE law.",
  },
  {
    heading: "8. Governing Law",
    body: "These terms are governed by the laws of the Emirate of Abu Dhabi and the United Arab Emirates, and any dispute will be subject to the exclusive jurisdiction of the courts of Abu Dhabi.",
  },
  {
    heading: "9. Changes to These Terms",
    body: "We may update this page from time to time to reflect changes to our services or legal requirements. Continued use of the Site after an update constitutes acceptance of the revised terms.",
  },
  {
    heading: "10. Contact Us",
    body: `Questions about these terms can be sent to ${SITE.email} or ${SITE.phone}. For how we handle your personal data, see our Privacy Policy.`,
  },
];

export default function TermsPage() {
  return (
    <section className="py-16 bg-white">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Terms & Conditions" }]} />
        <h1 className="mt-4 text-4xl font-bold text-slate-900">Terms &amp; Conditions</h1>
        <p className="mt-4 text-sm text-slate-500">Last updated: 13 July 2026</p>

        <div className="mt-8 prose-content">
          {SECTIONS.map((s) => (
            <div key={s.heading} className="mb-8">
              <h2 className="text-xl font-bold text-slate-900 mb-2">{s.heading}</h2>
              <p>{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
