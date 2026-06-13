import Image from "next/image";
import { ArrowUpRight, CheckCircle2, Gem, LineChart, Quote, Star } from "lucide-react";
import { ButtonLink } from "@/components/buttons";
import { LeadForm } from "@/components/lead-form";
import { ProjectExplorer } from "@/components/project-explorer";
import { SectionHeader } from "@/components/section-header";
import { categories, faqs, insights, partners, services, stats } from "@/lib/data";

const journey = ["Consultation", "Requirement Analysis", "Curated Property Selection", "Site Visits", "Financial Assistance", "Booking Support", "Possession Guidance"];

export default function Home() {
  return (
    <main>
      <section className="texture relative overflow-hidden">
        <div className="mx-auto grid min-h-[calc(100vh-5rem)] max-w-7xl items-center gap-12 px-5 py-16 lg:grid-cols-[1.02fr_0.98fr] lg:px-8">
          <div className="relative z-10">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.32em] text-gold">Premium Real Estate Consultancy</p>
            <h1 className="max-w-4xl font-serif text-5xl font-semibold leading-[0.98] text-charcoal md:text-7xl">
              Discover Exceptional Homes. Guided by Experts.
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-charcoal/72">
              We help affluent homebuyers, investors, and NRI clients compare verified builder projects and move from curiosity to confident ownership.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/contact">Schedule Consultation</ButtonLink>
              <ButtonLink href="/projects" variant="secondary">Explore Curated Projects</ButtonLink>
            </div>
          </div>
          <div className="relative min-h-[480px]">
            <div className="image-vignette absolute inset-0 overflow-hidden rounded-lg shadow-luxe">
              <Image
                src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1500&q=82"
                alt="Elegant luxury residence interior"
                fill
                priority
                sizes="(min-width: 1024px) 48vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="absolute bottom-6 left-6 right-6 rounded-lg border border-white/25 bg-white/74 p-5 shadow-soft backdrop-blur-xl">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-charcoal/58">Advisor-led discovery</p>
              <p className="mt-3 font-serif text-2xl font-semibold text-charcoal">Compare projects by location strength, builder credibility, and long-term value.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-8">
        <div className="mx-auto grid max-w-7xl gap-3 px-5 sm:grid-cols-2 lg:grid-cols-5 lg:px-8">
          {stats.map((stat) => (
            <div key={stat.label} className="rounded-lg border border-charcoal/10 bg-ivory p-5">
              <p className="font-serif text-4xl font-semibold text-charcoal">{stat.value}</p>
              <p className="mt-2 text-sm leading-6 text-charcoal/62">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeader eyebrow="Why Choose Us" title="A trusted advisory lens across every shortlisted home." copy="We are not developers. We represent your decision quality by curating credible options, clarifying trade-offs, and coordinating every buying milestone." />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <div key={service.title} className="rounded-lg border border-charcoal/10 bg-white p-6 shadow-soft">
                <service.icon className="h-7 w-7 text-gold" aria-hidden="true" />
                <h3 className="mt-5 font-serif text-2xl font-semibold">{service.title}</h3>
                <p className="mt-3 leading-7 text-charcoal/66">{service.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-charcoal py-20 text-white">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-champagne">Featured Projects</p>
              <h2 className="font-serif text-4xl font-semibold md:text-5xl">Curated opportunities, selected for more than brochure appeal.</h2>
            </div>
            <ButtonLink href="/projects" variant="dark">View All Projects</ButtonLink>
          </div>
          <div className="mt-10 text-charcoal">
            <ProjectExplorer />
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeader eyebrow="Property Categories" title="Find the right ownership strategy." align="center" />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => (
              <div key={category.name} className="group rounded-lg border border-charcoal/10 bg-white p-6 shadow-soft transition hover:-translate-y-1">
                <category.icon className="h-8 w-8 text-gold" aria-hidden="true" />
                <h3 className="mt-5 font-serif text-2xl font-semibold">{category.name}</h3>
                <p className="mt-3 leading-7 text-charcoal/66">{category.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeader eyebrow="Builder Partners" title="A curated network of trusted developers." copy="Our partner wall is intentionally selective, with emphasis on delivery record, documentation clarity, and project fit." align="center" />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {partners.map((partner) => (
              <div key={partner} className="flex h-28 items-center justify-center rounded-lg border border-charcoal/10 bg-ivory font-serif text-2xl font-semibold text-charcoal/72">
                {partner}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeader eyebrow="Buying Journey" title="From first conversation to confident possession." />
          <div className="mt-12 grid gap-4 md:grid-cols-7">
            {journey.map((step, index) => (
              <div key={step} className="rounded-lg border border-charcoal/10 bg-white p-5 shadow-soft">
                <span className="text-xs font-bold text-gold">0{index + 1}</span>
                <p className="mt-4 min-h-14 font-semibold leading-6 text-charcoal">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-charcoal py-20 text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-champagne">Investment Advisory</p>
            <h2 className="font-serif text-4xl font-semibold md:text-5xl">Evaluate real estate like a portfolio decision.</h2>
            <p className="mt-5 leading-8 text-white/68">We map emerging locations, rental depth, pre-launch windows, and capital appreciation scenarios so investors can compare opportunities with discipline.</p>
            <div className="mt-8"><ButtonLink href="/contact" variant="dark">Get Investment Advice</ButtonLink></div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {["Rental yield opportunities", "Capital appreciation", "Emerging locations", "Pre-launch access", "Portfolio diversification", "Exit-readiness"].map((item) => (
              <div key={item} className="rounded-lg border border-white/10 bg-white/7 p-5">
                <LineChart className="h-6 w-6 text-champagne" aria-hidden="true" />
                <p className="mt-4 font-semibold">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeader eyebrow="Market Insights" title="Premium editorial thinking for better property decisions." />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-5">
            {insights.map((insight) => (
              <article key={insight.title} className="rounded-lg border border-charcoal/10 bg-white p-5 shadow-soft">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">{insight.title}</p>
                <h3 className="mt-4 font-serif text-2xl font-semibold leading-tight">{insight.copy}</h3>
                <p className="mt-6 text-sm text-charcoal/50">{insight.read}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-3 lg:px-8">
          {["They removed the noise from our search and helped us choose a builder-backed home with confidence.", "As an NRI buyer, the documentation and site visit coordination felt transparent from day one.", "Their investment shortlist was sharper than anything we received from portals or direct sales teams."].map((quote, index) => (
            <article key={quote} className="rounded-lg border border-charcoal/10 bg-ivory p-7">
              <Quote className="h-7 w-7 text-gold" aria-hidden="true" />
              <p className="mt-6 leading-8 text-charcoal/74">{quote}</p>
              <div className="mt-6 flex gap-1 text-gold">{Array.from({ length: 5 }).map((_, star) => <Star key={star} className="h-4 w-4 fill-current" />)}</div>
              <p className="mt-4 font-semibold">Client {index + 1}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden py-24">
        <Image src="https://images.unsplash.com/photo-1600607688960-e095ff83135c?auto=format&fit=crop&w=1800&q=82" alt="Refined family living space" fill className="object-cover" sizes="100vw" />
        <div className="absolute inset-0 bg-charcoal/62" />
        <div className="relative mx-auto max-w-7xl px-5 text-white lg:px-8">
          <div className="max-w-2xl">
            <Gem className="h-9 w-9 text-champagne" />
            <h2 className="mt-6 font-serif text-4xl font-semibold md:text-6xl">A home is a lifestyle decision before it is a transaction.</h2>
            <p className="mt-6 leading-8 text-white/75">Community, convenience, connectivity, wellness, family rhythm, and investment growth all belong in the same conversation.</p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
          <SectionHeader eyebrow="FAQ" title="Clear answers before you commit." />
          <div className="space-y-4">
            {faqs.map(([question, answer]) => (
              <details key={question} className="rounded-lg border border-charcoal/10 bg-white p-5 shadow-soft">
                <summary className="cursor-pointer font-semibold text-charcoal">{question}</summary>
                <p className="mt-4 leading-7 text-charcoal/66">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="consultation" className="bg-white py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-gold">Lead Consultation</p>
            <h2 className="font-serif text-4xl font-semibold md:text-5xl">Tell us what you are looking for. We will curate the next step.</h2>
            <ul className="mt-8 space-y-4 text-charcoal/70">
              {["Advisor-led shortlist within 24 hours", "Budget, location, and builder-fit evaluation", "Site visit plan for the strongest options"].map((item) => (
                <li key={item} className="flex gap-3"><CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-gold" /> {item}</li>
              ))}
            </ul>
          </div>
          <LeadForm />
        </div>
      </section>
    </main>
  );
}
