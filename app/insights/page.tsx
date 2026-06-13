import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { SectionHeader } from "@/components/section-header";
import { insights } from "@/lib/data";

export const metadata: Metadata = {
  title: "Insights",
  description: "Premium property market insights, area guides, investment tips, and builder analysis."
};

export default function InsightsPage() {
  return (
    <main>
      <section className="texture py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeader eyebrow="Insights" title="Editorial intelligence for better property decisions." copy="Market notes, location thinking, and buyer frameworks written for people making serious real estate decisions." />
        </div>
      </section>
      <section className="py-16">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 md:grid-cols-2 lg:grid-cols-3 lg:px-8">
          {insights.concat(insights.slice(0, 1)).map((insight, index) => (
            <article key={`${insight.title}-${index}`} className="rounded-lg border border-charcoal/10 bg-white p-7 shadow-soft">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">{insight.title}</p>
              <h2 className="mt-5 font-serif text-3xl font-semibold leading-tight">{insight.copy}</h2>
              <p className="mt-8 flex items-center gap-2 text-sm font-semibold">{insight.read} <ArrowUpRight className="h-4 w-4" /></p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
