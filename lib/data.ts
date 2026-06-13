import { Building2, CircleDollarSign, Handshake, Home, Landmark, MapPinned, ShieldCheck, Sparkles } from "lucide-react";

export const stats = [
  { label: "Years of advisory experience", value: "12+" },
  { label: "Properties transacted", value: "1,850+" },
  { label: "Happy families guided", value: "1,200+" },
  { label: "Builder partnerships", value: "45+" },
  { label: "Investment transactions", value: "₹725 Cr+" }
];

export const projects = [
  {
    slug: "aurelia-heights",
    name: "Aurelia Heights",
    location: "Gachibowli, Hyderabad",
    price: "₹1.48 Cr",
    configuration: "3 & 4 BHK Residences",
    builder: "Meridian Estates",
    category: "Luxury Apartments",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=80",
    amenities: ["Sky lounge", "Wellness deck", "Concierge lobby", "Co-working suites"],
    description:
      "A calm high-rise address designed for professionals who want workday convenience, curated amenities, and long-term location strength."
  },
  {
    slug: "elysian-villas",
    name: "Elysian Villas",
    location: "Kollur, Hyderabad",
    price: "₹3.20 Cr",
    configuration: "4 BHK Garden Villas",
    builder: "Sovereign Spaces",
    category: "Villas",
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1400&q=80",
    amenities: ["Private garden", "Clubhouse", "Low-density planning", "EV-ready parking"],
    description:
      "A private villa community with generous setbacks, strong future connectivity, and a refined family-first lifestyle proposition."
  },
  {
    slug: "capital-one-district",
    name: "Capital One District",
    location: "Financial District, Hyderabad",
    price: "₹92 L",
    configuration: "2 & 3 BHK Smart Homes",
    builder: "Ardent Realty",
    category: "Investment Properties",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80",
    amenities: ["Rental desk", "Metro access", "Compact luxury plans", "Retail promenade"],
    description:
      "A high-demand micro-market project selected for rental resilience, tenant depth, and efficient ticket sizes."
  },
  {
    slug: "the-atelier-residences",
    name: "The Atelier Residences",
    location: "Jubilee Hills, Hyderabad",
    price: "₹5.75 Cr",
    configuration: "Boutique 4 BHK Homes",
    builder: "Maison Buildworks",
    category: "Premium Residences",
    image: "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1400&q=80",
    amenities: ["Private lift", "Art lobby", "Chef kitchen", "Terrace gardens"],
    description:
      "A limited collection of boutique residences for buyers who value privacy, architectural restraint, and established-neighbourhood prestige."
  },
  {
    slug: "orbit-commerce-park",
    name: "Orbit Commerce Park",
    location: "Nanakramguda, Hyderabad",
    price: "₹68 L",
    configuration: "Grade-A Office Suites",
    builder: "Vertex Infra",
    category: "Commercial Spaces",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=80",
    amenities: ["Managed leasing", "Business lounge", "High-street retail", "Flexible lock-ins"],
    description:
      "A commercial opportunity for investors seeking diversified cashflow in a mature corporate corridor."
  },
  {
    slug: "verdant-nova",
    name: "Verdant Nova",
    location: "Tellapur, Hyderabad",
    price: "₹1.12 Cr",
    configuration: "New Launch 2.5 & 3 BHK",
    builder: "Northstar Habitats",
    category: "New Launches",
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1400&q=80",
    amenities: ["Launch pricing", "Forest-edge promenade", "Sports arena", "Future school zone"],
    description:
      "An early-stage project for buyers who want a balanced mix of livability, growth runway, and entry-price advantage."
  }
];

export const categories = [
  { name: "Luxury Apartments", icon: Building2, copy: "High-rise homes with service-led amenities and strong urban convenience." },
  { name: "Premium Residences", icon: Sparkles, copy: "Boutique and branded homes for buyers seeking refined exclusivity." },
  { name: "Villas", icon: Home, copy: "Low-density communities with privacy, outdoor space, and family comfort." },
  { name: "Investment Properties", icon: CircleDollarSign, copy: "Opportunities evaluated for yield, appreciation, and liquidity." },
  { name: "Commercial Spaces", icon: Landmark, copy: "Office and retail assets for portfolio diversification." },
  { name: "New Launches", icon: MapPinned, copy: "Curated early access to credible launches and growth corridors." }
];

export const partners = ["Meridian Estates", "Sovereign Spaces", "Ardent Realty", "Maison Buildworks", "Vertex Infra", "Northstar Habitats"];

export const services = [
  { title: "Home Buying Assistance", icon: Home, copy: "From brief creation to project shortlisting, site visits, pricing clarity, and booking support." },
  { title: "Investment Consulting", icon: CircleDollarSign, copy: "Micro-market research, rental yield modelling, pre-launch access, and exit-readiness guidance." },
  { title: "NRI Advisory", icon: ShieldCheck, copy: "Remote consultations, document coordination, video walkthroughs, and trusted local representation." },
  { title: "Builder Project Advisory", icon: Building2, copy: "Independent comparison across partnered builders, construction stage, pricing, and legal readiness." },
  { title: "Site Visit Management", icon: MapPinned, copy: "Curated itineraries, pickup coordination, project briefings, and post-visit decision notes." },
  { title: "Negotiation Support", icon: Handshake, copy: "Transparent deal structuring, payment schedule review, home loan coordination, and closing assistance." }
];

export const insights = [
  { title: "Area Guides", copy: "How Hyderabad's western corridor is evolving for end-use buyers.", read: "6 min read" },
  { title: "Market Trends", copy: "Why low-density luxury communities are attracting long-horizon families.", read: "4 min read" },
  { title: "Investment Tips", copy: "A practical framework for comparing rental yield with capital appreciation.", read: "7 min read" },
  { title: "Builder Analysis", copy: "How to evaluate delivery record, specifications, and maintenance planning.", read: "5 min read" },
  { title: "Home Buying Guides", copy: "A step-by-step checklist before paying your expression of interest.", read: "8 min read" }
];

export const faqs = [
  ["Do you represent one builder only?", "No. We are a consultancy and channel partner with multiple builder tie-ups, so buyers can compare credible options across projects."],
  ["Do you charge buyers a consultation fee?", "Most buyer advisory is complimentary because partner builders compensate us. Any paid advisory scope is disclosed upfront."],
  ["Can you arrange site visits?", "Yes. We plan curated site visits based on budget, location, possession timeline, and investment goals."],
  ["Do you help with home loans?", "We coordinate with banking partners for eligibility checks, documentation, and loan comparisons."],
  ["Can NRIs purchase remotely?", "Yes. We support video walkthroughs, document coordination, payment milestone tracking, and local visit planning."],
  ["How do you verify projects?", "We assess builder track record, approvals, construction progress, location fundamentals, pricing, and documentation readiness."]
];
