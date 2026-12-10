import type { Metadata } from "next";
import { ProjectGrid } from "@/components/projects/ProjectGrid";
import { Section } from "@/components/layout/Section";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Research data pipelines, business intelligence dashboards, and workflow prototypes by Nur Yusufjanova."
};

export default function ProjectsPage() {
  return (
    <Section className="pt-24">
      <h1 className="text-4xl font-semibold text-ink-950 dark:text-white sm:text-5xl">Projects</h1>
      <section className="mt-8" aria-labelledby="case-studies">
        <h2 id="case-studies" className="sr-only">Case studies</h2>
        <ProjectGrid projects={projects} />
      </section>
    </Section>
  );
}
