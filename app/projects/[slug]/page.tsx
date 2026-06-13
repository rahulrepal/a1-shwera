import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { LeadForm } from "@/components/lead-form";
import { projects } from "@/lib/data";

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const project = projects.find((item) => item.slug === params.slug);
  return {
    title: project ? project.name : "Project",
    description: project?.description
  };
}

export default function ProjectDetailPage({ params }: Props) {
  const project = projects.find((item) => item.slug === params.slug);
  if (!project) notFound();

  return (
    <main>
      <section className="bg-charcoal py-16 text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-[1fr_0.8fr] lg:px-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-champagne">{project.category}</p>
            <h1 className="mt-4 font-serif text-5xl font-semibold md:text-6xl">{project.name}</h1>
            <p className="mt-5 text-lg text-white/70">{project.location}</p>
            <p className="mt-6 max-w-2xl leading-8 text-white/72">{project.description}</p>
          </div>
          <div className="rounded-lg border border-white/10 bg-white/7 p-6">
            <p className="text-sm text-white/52">Starting price</p>
            <p className="font-serif text-4xl font-semibold text-champagne">{project.price}</p>
            <div className="mt-6 grid gap-4 text-sm">
              <p><span className="block text-white/45">Configuration</span>{project.configuration}</p>
              <p><span className="block text-white/45">Builder</span>{project.builder}</p>
            </div>
          </div>
        </div>
      </section>
      <section className="py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 lg:grid-cols-[1.2fr_0.8fr] lg:px-8">
          <div>
            <div className="relative min-h-[480px] overflow-hidden rounded-lg shadow-luxe">
              <Image src={project.image} alt={`${project.name} gallery image`} fill className="object-cover" />
            </div>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {project.amenities.map((amenity) => (
                <div key={amenity} className="rounded-lg border border-charcoal/10 bg-white p-5 shadow-soft">{amenity}</div>
              ))}
            </div>
            <div className="mt-8 rounded-lg border border-charcoal/10 bg-white p-6 shadow-soft">
              <h2 className="font-serif text-3xl font-semibold">Location map</h2>
              <div className="mt-5 flex min-h-72 items-center justify-center rounded bg-mist text-charcoal/55">Map preview for {project.location}</div>
            </div>
            <div className="mt-8 rounded-lg border border-charcoal/10 bg-white p-6 shadow-soft">
              <h2 className="font-serif text-3xl font-semibold">Floor plans</h2>
              <p className="mt-3 leading-7 text-charcoal/66">Detailed floor plans and payment schedules are shared after requirement validation and builder availability checks.</p>
            </div>
          </div>
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <LeadForm compact />
          </aside>
        </div>
      </section>
    </main>
  );
}
