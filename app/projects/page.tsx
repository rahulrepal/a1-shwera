import type { Metadata } from "next";
import { ProjectExplorer } from "@/components/project-explorer";
import { SectionHeader } from "@/components/section-header";

export const metadata: Metadata = {
  title: "Projects",
  description: "Search curated premium residential, villa, commercial, and investment projects across trusted builders."
};

export default function ProjectsPage() {
  return (
    <main>
      <section className="texture py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeader eyebrow="Project Directory" title="Searchable, curated builder projects." copy="Browse a refined selection of premium homes and investment opportunities evaluated for location, credibility, and buyer fit." />
        </div>
      </section>
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <ProjectExplorer searchable />
        </div>
      </section>
    </main>
  );
}
