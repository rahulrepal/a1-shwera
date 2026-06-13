"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { ProjectCard } from "@/components/project-card";
import { projects } from "@/lib/data";

const categories = ["All", ...Array.from(new Set(projects.map((project) => project.category)))];

export function ProjectExplorer({ searchable = false }: { searchable?: boolean }) {
  const [active, setActive] = useState("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return projects.filter((project) => {
      const matchesCategory = active === "All" || project.category === active;
      const haystack = `${project.name} ${project.location} ${project.builder} ${project.configuration}`.toLowerCase();
      return matchesCategory && haystack.includes(query.toLowerCase());
    });
  }, [active, query]);

  return (
    <div>
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex gap-2 overflow-x-auto pb-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActive(category)}
              className={`min-h-11 shrink-0 rounded border px-4 text-sm font-semibold transition ${
                active === category ? "border-charcoal bg-charcoal text-white" : "border-charcoal/12 bg-white text-charcoal/70 hover:border-gold"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
        {searchable ? (
          <label className="relative block md:w-80">
            <span className="sr-only">Search projects</span>
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal/45" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="h-12 w-full rounded border border-charcoal/12 bg-white pl-10 pr-3 text-sm"
              placeholder="Search by project, location, builder"
            />
          </label>
        ) : null}
      </div>
      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project) => <ProjectCard key={project.slug} project={project} />)}
      </div>
    </div>
  );
}
