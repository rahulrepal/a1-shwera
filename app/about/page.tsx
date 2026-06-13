import type { Metadata } from "next";
import Image from "next/image";
import { Award, Compass, ShieldCheck, Users } from "lucide-react";
import { SectionHeader } from "@/components/section-header";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about Shwera Properties, a premium real estate consultancy guiding buyers across trusted builder projects."
};

const values = [
  ["Clarity before choice", "We simplify project comparison with context, not pressure."],
  ["Trust through diligence", "Every recommendation is filtered for approvals, delivery record, location strength, and buyer fit."],
  ["Premium without noise", "We believe serious property decisions deserve calm, detailed, and elegant advisory."]
];

export default function AboutPage() {
  return (
    <main>
      <section className="texture py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <SectionHeader eyebrow="About Us" title="An advisory-first property consultancy for discerning buyers." copy="Shwera Properties exists to make residential and investment property decisions more transparent, curated, and confidence-led." />
          <div className="relative min-h-[420px] overflow-hidden rounded-lg shadow-luxe">
            <Image src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1400&q=82" alt="Premium property advisory meeting" fill className="object-cover" />
          </div>
        </div>
      </section>
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid gap-6 md:grid-cols-4">
            {[
              [Compass, "Market expertise"],
              [ShieldCheck, "Verified projects"],
              [Users, "Family-led guidance"],
              [Award, "Premium partnerships"]
            ].map(([Icon, label]) => (
              <div key={label as string} className="rounded-lg border border-charcoal/10 bg-white p-6 shadow-soft">
                <Icon className="h-8 w-8 text-gold" aria-hidden="true" />
                <p className="mt-5 font-serif text-2xl font-semibold">{label as string}</p>
              </div>
            ))}
          </div>
          <div className="mt-16 grid gap-10 lg:grid-cols-2">
            <div>
              <h2 className="font-serif text-4xl font-semibold">Our mission</h2>
              <p className="mt-5 leading-8 text-charcoal/70">
                To help buyers navigate builder projects with transparent advice, refined shortlists, and end-to-end support from first brief to final booking.
              </p>
            </div>
            <div className="space-y-5">
              {values.map(([title, copy]) => (
                <div key={title} className="rounded-lg border border-charcoal/10 bg-white p-6">
                  <h3 className="font-serif text-2xl font-semibold">{title}</h3>
                  <p className="mt-3 leading-7 text-charcoal/66">{copy}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
