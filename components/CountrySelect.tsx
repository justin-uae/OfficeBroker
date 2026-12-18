"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { getCountryCallingCode, type Country } from "react-phone-number-input";

type CountryOption = {
  value?: Country;
  label: string;
  divider?: boolean;
};

type FlagIcon = React.ComponentType<{ country?: Country; label: string }>;

interface CountrySelectProps {
  value?: Country;
  onChange: (value?: Country) => void;
  options: CountryOption[];
  iconComponent: FlagIcon;
  disabled?: boolean;
}

// Flags (<img> from public/flags/, see ContactForm) render inside a couple of nested library wrapper elements we don't control,
// so size them via a descendant selector rather than passing a className through.
const FLAG_WRAPPER_CLASS =
  "inline-block h-[15px] w-5 shrink-0 overflow-hidden rounded-[2px] border border-slate-200 [&_svg]:block [&_svg]:h-full [&_svg]:w-full [&_svg]:object-cover [&_img]:block [&_img]:h-full [&_img]:w-full [&_img]:object-cover";

export default function CountrySelect({ value, onChange, options, iconComponent: Icon, disabled }: CountrySelectProps) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const rootRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  const countries = useMemo(
    () =>
      options.filter((option): option is CountryOption & { value: Country } => Boolean(option.value) && !option.divider),
    [options]
  );

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    setSearch("");
    const id = requestAnimationFrame(() => searchRef.current?.focus());
    return () => cancelAnimationFrame(id);
  }, [open]);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase().replace(/^\+/, "");
    if (!query) return countries;
    return countries.filter((country) => {
      if (country.label.toLowerCase().includes(query)) return true;
      if (country.value.toLowerCase().includes(query)) return true;
      return getCountryCallingCode(country.value).includes(query);
    });
  }, [countries, search]);

  const selected = countries.find((country) => country.value === value);

  return (
    <div ref={rootRef} className="relative h-full">
      <button
        type="button"
        disabled={disabled}
        onClick={() => setOpen((isOpen) => !isOpen)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className="flex h-full items-center gap-1.5 rounded-l-xl border-r border-slate-200 pl-4 pr-3 text-sm text-slate-700 transition-colors hover:bg-slate-100/70 focus:outline-none focus-visible:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {selected && (
          <span className={FLAG_WRAPPER_CLASS}>
            <Icon country={selected.value} label={selected.label} />
          </span>
        )}
        <span className="font-medium tabular-nums">{selected ? `+${getCountryCallingCode(selected.value)}` : ""}</span>
        <svg
          width="10"
          height="6"
          viewBox="0 0 10 6"
          fill="none"
          className={`shrink-0 text-slate-500 transition-transform ${open ? "rotate-180" : ""}`}
        >
          <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {open && (
        <div
          role="listbox"
          className="absolute left-0 top-full z-30 mt-2 w-72 max-w-[85vw] overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl shadow-slate-900/10"
        >
          <div className="border-b border-slate-100 p-2">
            <input
              ref={searchRef}
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search country or code"
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
            />
          </div>
          <ul className="max-h-64 overflow-y-auto py-1">
            {filtered.map((country) => (
              <li key={country.value}>
                <button
                  type="button"
                  role="option"
                  aria-selected={country.value === value}
                  onClick={() => {
                    onChange(country.value);
                    setOpen(false);
                  }}
                  className={`flex w-full items-center gap-2 px-3 py-1.5 text-left text-sm hover:bg-slate-50 ${
                    country.value === value ? "bg-brand-50" : ""
                  }`}
                >
                  <span className={FLAG_WRAPPER_CLASS}>
                    <Icon country={country.value} label={country.label} />
                  </span>
                  <span className="flex-1 truncate text-slate-700">{country.label}</span>
                  <span className="text-slate-500">+{getCountryCallingCode(country.value)}</span>
                </button>
              </li>
            ))}
            {filtered.length === 0 && <li className="px-3 py-4 text-center text-sm text-slate-500">No countries found</li>}
          </ul>
        </div>
      )}
    </div>
  );
}
