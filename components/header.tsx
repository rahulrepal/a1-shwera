"use client";

import Link from "next/link";
import { CalendarDays, Menu, X } from "lucide-react";
import { useState } from "react";

const nav = [
  ["About", "/about"],
  ["Services", "/services"],
  ["Projects", "/projects"],
  ["Insights", "/insights"],
  ["Contact", "/contact"]
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-charcoal/10 bg-ivory/88 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
        <Link href="/" className="flex items-center gap-3" aria-label="Shwera Properties home">
          <span className="flex h-11 w-11 items-center justify-center rounded bg-charcoal font-serif text-xl font-bold text-champagne">
            SP
          </span>
          <span>
            <span className="block font-serif text-xl font-semibold leading-none text-charcoal">Shwera Properties</span>
            <span className="mt-1 block text-[0.62rem] font-semibold uppercase tracking-[0.26em] text-charcoal/58">Advisory</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary navigation">
          {nav.map(([label, href]) => (
            <Link key={href} href={href} className="text-sm font-medium text-charcoal/72 transition hover:text-charcoal">
              {label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="hidden min-h-11 items-center gap-2 rounded bg-charcoal px-4 text-sm font-semibold text-white transition hover:bg-graphite sm:inline-flex"
          >
            <CalendarDays className="h-4 w-4" aria-hidden="true" />
            Schedule Consultation
          </Link>
          <button
            className="inline-flex h-11 w-11 items-center justify-center rounded border border-charcoal/15 lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>
      {open ? (
        <nav className="border-t border-charcoal/10 bg-ivory px-5 py-5 lg:hidden" aria-label="Mobile navigation">
          <div className="mx-auto grid max-w-7xl gap-2">
            {nav.map(([label, href]) => (
              <Link key={href} href={href} onClick={() => setOpen(false)} className="rounded px-2 py-3 text-base font-semibold text-charcoal">
                {label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex min-h-12 items-center justify-center gap-2 rounded bg-charcoal px-4 text-sm font-semibold text-white"
            >
              <CalendarDays className="h-4 w-4" aria-hidden="true" />
              Schedule Consultation
            </Link>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
