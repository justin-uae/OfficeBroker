import Link from "next/link";
import { SITE } from "@/data/site";
import { SERVICES_PAGES } from "@/data/services";
import { TOWNS } from "@/data/towns";

// The areas with the most commercial office stock; linked from every page's footer.
const FOOTER_AREAS = [
  "corniche",
  "al-maryah-island",
  "al-reem-island",
  "hamdan-street",
  "khalidiyah",
  "al-markaziyah",
  "khalifa-city",
  "mussafah",
];

const COMPANY_LINKS = [
  { label: "Office Locations", href: "/office-locations" },
  { label: "All Areas", href: "/offices" },
  { label: "Pricing", href: "/pricing" },
  { label: "Guides", href: "/guides" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
];

const headingClass = "text-sm font-semibold text-white uppercase tracking-wide";
const linkClass = "text-brand-200 hover:text-white";

export default function Footer() {
  const areas = FOOTER_AREAS.map((slug) => TOWNS.find((t) => t.slug === slug)).filter(
    (t): t is (typeof TOWNS)[number] => Boolean(t),
  );

  return (
    <footer className="bg-brand-950 text-brand-100" data-track-location="footer">
      <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <span className="text-2xl font-bold text-white">
              Office<span className="text-accent-500">Broker</span>
            </span>
            <p className="mt-4 max-w-sm text-sm text-brand-200 leading-relaxed">{SITE.description}</p>
            <ul className="mt-6 space-y-2 text-sm text-brand-200">
              <li>{SITE.address}</li>
              <li>
                <a href={SITE.phoneHref} className="hover:text-white">
                  {SITE.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${SITE.email}`} className="hover:text-white">
                  {SITE.email}
                </a>
              </li>
              <li>
                <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                  Chat on WhatsApp
                </a>
              </li>
              <li>
                <a href={SITE.googleMapsUrl} className="hover:text-white" target="_blank" rel="noopener noreferrer">
                  View location on Google Maps
                </a>
              </li>
            </ul>
            <div className="mt-5 flex gap-4 text-sm">
              <a href={SITE.social.facebook} className="inline-block py-1 hover:text-white" rel="noopener noreferrer">Facebook</a>
              <a href={SITE.social.twitter} className="inline-block py-1 hover:text-white" rel="noopener noreferrer">Twitter</a>
              <a href={SITE.social.linkedin} className="inline-block py-1 hover:text-white" rel="noopener noreferrer">LinkedIn</a>
              <a href={SITE.social.instagram} className="inline-block py-1 hover:text-white" rel="noopener noreferrer">Instagram</a>
            </div>
          </div>

          <div>
            <h2 className={headingClass}>Services</h2>
            <ul className="mt-4 space-y-2 text-sm">
              {SERVICES_PAGES.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className={linkClass}>
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className={headingClass}>Popular Areas</h2>
            <ul className="mt-4 space-y-2 text-sm">
              {areas.map((t) => (
                <li key={t.slug}>
                  <Link href={`/offices/${t.slug}`} className={linkClass}>
                    Offices in {t.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className={headingClass}>Company</h2>
            <ul className="mt-4 space-y-2 text-sm">
              {COMPANY_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={linkClass}>
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/privacy" className={linkClass}>Privacy Policy</Link>
              </li>
              <li>
                <Link href="/terms" className={linkClass}>Terms &amp; Conditions</Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-brand-800 pt-6 text-xs text-brand-300">
          © {new Date().getFullYear()} Office Broker. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
