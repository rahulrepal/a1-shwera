import Link from "next/link";
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";

const columns = [
  { title: "Services", links: ["Home buying assistance", "Investment consulting", "NRI services", "Site visit support"] },
  { title: "Locations", links: ["Gachibowli", "Financial District", "Tellapur", "Kollur", "Jubilee Hills"] },
  { title: "Partners", links: ["Meridian Estates", "Sovereign Spaces", "Ardent Realty", "Maison Buildworks"] }
];

export function Footer() {
  return (
    <footer className="bg-charcoal text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-[1.4fr_2fr] lg:px-8">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded bg-champagne font-serif text-xl font-bold text-charcoal">SP</span>
            <div>
              <p className="font-serif text-2xl font-semibold">Shwera Properties</p>
              <p className="text-xs uppercase tracking-[0.26em] text-white/50">Premium property advisory</p>
            </div>
          </div>
          <p className="mt-6 max-w-md leading-7 text-white/68">
            We help discerning buyers compare verified builder projects, evaluate location fundamentals, and purchase with confidence.
          </p>
          <div className="mt-8 space-y-3 text-sm text-white/72">
            <p className="flex items-center gap-3"><Phone className="h-4 w-4 text-champagne" /> +91 98765 43210</p>
            <p className="flex items-center gap-3"><Mail className="h-4 w-4 text-champagne" /> advisory@shweraproperties.com</p>
            <p className="flex items-center gap-3"><MapPin className="h-4 w-4 text-champagne" /> Hyderabad, Telangana</p>
          </div>
        </div>
        <div className="grid gap-8 sm:grid-cols-3">
          {columns.map((column) => (
            <div key={column.title}>
              <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-champagne">{column.title}</h3>
              <ul className="mt-5 space-y-3 text-sm text-white/65">
                {column.links.map((link) => <li key={link}>{link}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-6 text-sm text-white/55 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <p>© 2026 Shwera Properties. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link href="/contact">Privacy</Link>
            <Link href="/contact">Terms</Link>
            <Facebook className="h-4 w-4" aria-label="Facebook" />
            <Instagram className="h-4 w-4" aria-label="Instagram" />
            <Linkedin className="h-4 w-4" aria-label="LinkedIn" />
          </div>
        </div>
      </div>
    </footer>
  );
}
