import { ButtonLink } from "@/components/buttons";

const budgets = ["₹75 L - ₹1.25 Cr", "₹1.25 Cr - ₹2.5 Cr", "₹2.5 Cr - ₹5 Cr", "₹5 Cr+"];
const types = ["Apartment", "Villa", "Commercial", "Investment"];

export function LeadForm({ compact = false }: { compact?: boolean }) {
  return (
    <form className="rounded-lg border border-charcoal/10 bg-white p-5 shadow-soft md:p-7">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-medium text-charcoal">
          Name
          <input className="mt-2 h-12 w-full rounded border border-charcoal/12 bg-ivory px-3" name="name" placeholder="Your full name" />
        </label>
        <label className="text-sm font-medium text-charcoal">
          Phone
          <input className="mt-2 h-12 w-full rounded border border-charcoal/12 bg-ivory px-3" name="phone" placeholder="+91" type="tel" />
        </label>
        <label className="text-sm font-medium text-charcoal">
          Email
          <input className="mt-2 h-12 w-full rounded border border-charcoal/12 bg-ivory px-3" name="email" placeholder="you@example.com" type="email" />
        </label>
        <label className="text-sm font-medium text-charcoal">
          Budget
          <select className="mt-2 h-12 w-full rounded border border-charcoal/12 bg-ivory px-3" name="budget">
            {budgets.map((budget) => <option key={budget}>{budget}</option>)}
          </select>
        </label>
        <label className="text-sm font-medium text-charcoal">
          Preferred Location
          <input className="mt-2 h-12 w-full rounded border border-charcoal/12 bg-ivory px-3" name="location" placeholder="Gachibowli, Tellapur..." />
        </label>
        <label className="text-sm font-medium text-charcoal">
          Property Type
          <select className="mt-2 h-12 w-full rounded border border-charcoal/12 bg-ivory px-3" name="type">
            {types.map((type) => <option key={type}>{type}</option>)}
          </select>
        </label>
      </div>
      {!compact ? (
        <p className="mt-5 text-sm leading-6 text-charcoal/62">
          A senior advisor will shortlist suitable builder projects, pricing windows, and visit options before calling you.
        </p>
      ) : null}
      <div className="mt-6">
        <ButtonLink href="/contact" variant="dark">Request Property Recommendations</ButtonLink>
      </div>
    </form>
  );
}
