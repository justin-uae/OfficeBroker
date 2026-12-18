import Link from "next/link";
import { SITE, NAV_LINKS } from "@/data/site";
import MobileNav from "@/components/MobileNav";
import ServicesMenu from "@/components/ServicesMenu";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-100">
      <div className="relative mx-auto max-w-8xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl font-bold tracking-tight text-brand-900">
              Office<span className="text-accent-500">Broker</span>
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((link) =>
              link.href === "/services" ? (
                <ServicesMenu key={link.href} />
              ) : (
              <Link
                key={link.href}
                href={link.href}
                className="py-2 text-sm font-medium text-slate-600 hover:text-brand-700 transition-colors"
              >
                {link.label}
              </Link>
              ),
            )}
          </nav>

          <div className="flex items-center gap-3 sm:gap-4">
            <a
              href={SITE.phoneHref}
              data-track-location="header"
              className="hidden xl:inline-flex items-center gap-2 py-2 text-sm font-semibold text-brand-900"
            >
              {SITE.phone}
            </a>
            <Link
              href="/contact"
              className="hidden sm:inline-flex rounded-full bg-brand-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-800 transition-colors"
            >
              Get a Quote
            </Link>
            <MobileNav />
          </div>
        </div>
      </div>
    </header>
  );
}
