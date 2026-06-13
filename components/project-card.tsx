import Image from "next/image";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { projects } from "@/lib/data";

type Project = (typeof projects)[number];

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group overflow-hidden rounded-lg border border-charcoal/10 bg-white shadow-soft transition hover:-translate-y-1 hover:shadow-luxe">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={project.image}
          alt={`${project.name} property preview`}
          fill
          sizes="(min-width: 1024px) 33vw, 100vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute left-4 top-4 rounded bg-white/88 px-3 py-2 text-xs font-semibold text-charcoal backdrop-blur">{project.category}</div>
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="font-serif text-2xl font-semibold text-charcoal">{project.name}</h3>
            <p className="mt-2 flex items-center gap-2 text-sm text-charcoal/62"><MapPin className="h-4 w-4 text-gold" /> {project.location}</p>
          </div>
          <p className="shrink-0 text-right text-sm font-semibold text-charcoal">From<br /><span className="text-gold">{project.price}</span></p>
        </div>
        <div className="mt-5 grid grid-cols-2 gap-3 border-y border-charcoal/10 py-4 text-sm">
          <p><span className="block text-charcoal/48">Configuration</span>{project.configuration}</p>
          <p><span className="block text-charcoal/48">Builder</span>{project.builder}</p>
        </div>
        <Link href={`/projects/${project.slug}`} className="mt-5 inline-flex text-sm font-semibold text-charcoal underline decoration-gold underline-offset-4">
          View project details
        </Link>
      </div>
    </article>
  );
}
