"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SERVICE_NAV } from "@/data/service-nav";

// Desktop "Services" dropdown. Opens on hover or click, closes on Escape, outside click or
// navigation. The menu links are always in the server-rendered HTML (just hidden), so crawlers
// see them on every page.
export default function ServicesMenu() {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  // Hovering opens the menu just before a mouse click lands on the button; without this the
  // click would toggle it straight back to closed. The first click after a hover-open keeps it open.
  const openedByHover = useRef(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div
      ref={rootRef}
      className="relative"
      onMouseEnter={() => {
        if (!open) openedByHover.current = true;
        setOpen(true);
      }}
      onMouseLeave={() => {
        openedByHover.current = false;
        setOpen(false);
      }}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls="services-menu"
        onClick={() => {
          if (openedByHover.current) {
            openedByHover.current = false;
            setOpen(true);
          } else {
            setOpen((v) => !v);
          }
        }}
        className="flex items-center gap-1 py-2 text-sm font-medium text-slate-600 hover:text-brand-700 transition-colors"
      >
        Services
        <svg aria-hidden="true" viewBox="0 0 20 20" className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} fill="currentColor">
          <path d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.06l3.71-3.83a.75.75 0 1 1 1.08 1.04l-4.25 4.39a.75.75 0 0 1-1.08 0L5.21 8.27a.75.75 0 0 1 .02-1.06z" />
        </svg>
      </button>
      <div id="services-menu" hidden={!open} className="absolute left-1/2 top-full z-50 -translate-x-1/2 pt-3">
        <div className="w-[34rem] rounded-2xl border border-slate-100 bg-white p-3 shadow-xl">
          <ul className="grid grid-cols-2 gap-1">
            {SERVICE_NAV.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="block rounded-xl p-3 hover:bg-slate-50">
                  <span className="block text-sm font-semibold text-slate-900">{s.name}</span>
                  <span className="mt-0.5 block text-xs text-slate-600">{s.summary}</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/services" className="mt-2 block rounded-xl px-3 py-2 text-sm font-semibold text-brand-700 hover:bg-slate-50">
            All services →
          </Link>
        </div>
      </div>
    </div>
  );
}
