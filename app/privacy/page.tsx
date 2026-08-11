import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import { SITE } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "How Office Broker collects, uses, and protects the personal data you submit through our enquiry and contact forms.",
  path: "/privacy",
});

const SECTIONS = [
  {
    heading: "1. Who We Are",
    body: `Office Broker ("we", "us", "our") is an office space brokerage operating in Abu Dhabi, United Arab Emirates, registered at ${SITE.address}. This policy explains how we handle personal data submitted through this website (the "Site").`,
  },
  {
    heading: "2. Enquiry and Quote Forms",
    body: "When you submit a contact or quote form on this Site, you provide us with your name, email address, phone number, and any message or details you include, together with the page or context the enquiry was submitted from. This information is sent to our team by email and used solely to respond to your enquiry, provide quotes, and follow up about office space that may suit your needs. We do not sell your personal data to third parties. We may share the minimum necessary details with a landlord or business centre operator where doing so is needed to progress your specific enquiry (for example, to arrange a viewing).",
  },
  {
    heading: "3. reCAPTCHA",
    body: "Our forms are protected by Google reCAPTCHA to prevent automated spam submissions. Your use of reCAPTCHA is subject to Google's own Privacy Policy and Terms of Service.",
  },
  {
    heading: "4. Cookies",
    body: "This Site may use essential cookies and similar technologies required for the Site to function correctly. We do not currently use the Site for third-party advertising or cross-site tracking cookies. If this changes, this policy will be updated accordingly.",
  },
  {
    heading: "5. Your Data Rights",
    body: `You may ask us to access, correct, or delete the personal data we hold about you, or ask us to stop using it for future contact, at any time by emailing ${SITE.email} or calling ${SITE.phone}. We will respond to reasonable requests within a reasonable timeframe.`,
  },
  {
    heading: "6. Changes to This Policy",
    body: "We may update this page from time to time to reflect changes to our services or legal requirements. Continued use of the Site after an update constitutes acceptance of the revised policy.",
  },
  {
    heading: "7. Contact Us",
    body: `Questions about our privacy practices can be sent to ${SITE.email} or ${SITE.phone}. For the rest of our terms of use, see our Terms & Conditions.`,
  },
];

export default function PrivacyPage() {
  return (
    <section className="py-16 bg-white">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]} />
        <h1 className="mt-4 text-4xl font-bold text-slate-900">Privacy Policy</h1>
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
