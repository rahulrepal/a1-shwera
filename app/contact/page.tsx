import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { LeadForm } from "@/components/lead-form";
import { SectionHeader } from "@/components/section-header";

export const metadata: Metadata = {
  title: "Contact",
  description: "Schedule a premium property consultation with Shwera Properties."
};

export default function ContactPage() {
  return (
    <main>
      <section className="texture py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
          <div>
            <SectionHeader eyebrow="Contact" title="Start with a private consultation." copy="Tell us your budget, preferred locations, and purchase intent. We will respond with a curated path forward." />
            <div className="mt-10 space-y-4 text-charcoal/70">
              <p className="flex items-center gap-3"><Phone className="h-5 w-5 text-gold" /> +91 98765 43210</p>
              <p className="flex items-center gap-3"><Mail className="h-5 w-5 text-gold" /> advisory@shweraproperties.com</p>
              <p className="flex items-center gap-3"><MapPin className="h-5 w-5 text-gold" /> Hyderabad, Telangana</p>
            </div>
          </div>
          <LeadForm />
        </div>
      </section>
    </main>
  );
}
