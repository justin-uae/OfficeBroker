"use client";

import { useState } from "react";
import Link from "next/link";
import { SITE, NAV_LINKS } from "@/data/site";
import { SERVICE_NAV } from "@/data/service-nav";

export default function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="mobile-nav-panel"
        aria-label={open ? "Close menu" : "Open menu"}
        className="inline-flex items-center justify-center rounded-md p-2 text-brand-900 hover:bg-slate-100"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.8}
          stroke="currentColor"
          className="h-6 w-6"
        >
          {open ? (
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
          ) : (
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5M3.75 17.25h16.5" />
          )}
        </svg>
      </button>

      {open && (
        <div
          id="mobile-nav-panel"
          className="absolute inset-x-0 top-full z-40 max-h-[calc(100vh-5rem)] overflow-y-auto border-b border-slate-100 bg-white shadow-lg"
        >
          <nav className="flex flex-col divide-y divide-slate-100 px-4">
            {NAV_LINKS.map((link) =>
              link.href === "/services" ? (
                <div key={link.href} className="py-3">
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="text-sm font-medium text-slate-700 hover:text-brand-700"
                  >
                    Services
                  </Link>
                  <ul className="mt-2 grid grid-cols-2 gap-x-4 gap-y-2 pl-3">
                    {SERVICE_NAV.map((s) => (
                      <li key={s.slug}>
                        <Link
                          href={`/services/${s.slug}`}
                          onClick={() => setOpen(false)}
                          className="text-sm text-slate-600 hover:text-brand-700"
                        >
                          {s.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="py-3 text-sm font-medium text-slate-700 hover:text-brand-700"
                >
                  {link.label}
                </Link>
              ),
            )}
          </nav>
          <div className="flex flex-col gap-3 border-t border-slate-100 px-4 py-4">
            <a href={SITE.phoneHref} data-track-location="mobile-nav" className="text-sm font-semibold text-brand-900">
              {SITE.phone}
            </a>
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="rounded-full bg-brand-700 px-5 py-2.5 text-center text-sm font-semibold text-white hover:bg-brand-800 transition-colors"
            >
              Get a Quote
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
