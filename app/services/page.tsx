import type { Metadata } from "next";
import { ButtonLink } from "@/components/buttons";
import { SectionHeader } from "@/components/section-header";
import { services } from "@/lib/data";

export const metadata: Metadata = {
  title: "Services",
  description: "Premium home buying, investment, NRI, builder project, and site visit advisory services."
};

export default function ServicesPage() {
  return (
    <main>
      <section className="texture py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeader eyebrow="Services" title="Property advisory built around your decision, not a sales target." copy="From primary residences to investor portfolios, we bring structure, comparison, and coordination to every step." />
        </div>
      </section>
      <section className="py-20">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 md:grid-cols-2 lg:px-8">
          {services.map((service) => (
            <article key={service.title} className="rounded-lg border border-charcoal/10 bg-white p-7 shadow-soft">
              <service.icon className="h-8 w-8 text-gold" />
              <h2 className="mt-6 font-serif text-3xl font-semibold">{service.title}</h2>
              <p className="mt-4 leading-8 text-charcoal/68">{service.copy}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="bg-charcoal py-16 text-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 md:flex-row md:items-center md:justify-between lg:px-8">
          <h2 className="max-w-2xl font-serif text-4xl font-semibold">Need a shortlist that respects your budget, lifestyle, and timeline?</h2>
          <ButtonLink href="/contact" variant="dark">Talk To An Expert</ButtonLink>
        </div>
      </section>
    </main>
  );
}
