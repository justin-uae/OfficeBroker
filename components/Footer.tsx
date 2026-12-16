import Link from "next/link";
import { SITE, NAV_LINKS } from "@/data/site";

export default function Footer() {
  return (
    <footer className="bg-brand-950 text-brand-100">
      <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          <div>
            <span className="text-2xl font-bold text-white">
              Office<span className="text-accent-500">Broker</span>
            </span>
            <p className="mt-4 text-sm text-brand-200 leading-relaxed">
              {SITE.description}
            </p>
            <div className="mt-5 flex gap-4 text-sm">
              <a href={SITE.social.facebook} className="hover:text-white">Facebook</a>
              <a href={SITE.social.twitter} className="hover:text-white">Twitter</a>
              <a href={SITE.social.linkedin} className="hover:text-white">LinkedIn</a>
              <a href={SITE.social.instagram} className="hover:text-white">Instagram</a>
            </div>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-white uppercase tracking-wide">Quick Links</h2>
            <ul className="mt-4 space-y-2 text-sm">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-brand-200 hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-white uppercase tracking-wide">Contact Info</h2>
            <ul className="mt-4 space-y-2 text-sm text-brand-200">
              <li>{SITE.address}</li>
              <li>
                <a href={`mailto:${SITE.email}`} className="hover:text-white">{SITE.email}</a>
              </li>
              <li>
                <a href={SITE.phoneHref} className="hover:text-white">{SITE.phone}</a>
              </li>
              <li>
                <a href={SITE.googleMapsUrl} className="hover:text-white" target="_blank" rel="noopener noreferrer">
                  View Location on Google Maps
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-white uppercase tracking-wide">Legal</h2>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link href="/privacy" className="text-brand-200 hover:text-white">Privacy Policy</Link></li>
              <li><Link href="/terms" className="text-brand-200 hover:text-white">Terms &amp; Conditions</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-brand-800 pt-6 text-xs text-brand-300">
          © {new Date().getFullYear()} Office Broker. All Rights Reserved by{" "}
          <a href={SITE.url} className="hover:text-white">{SITE.url.replace("https://", "")}</a>
        </div>
      </div>
    </footer>
  );
}
