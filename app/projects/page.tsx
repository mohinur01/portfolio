import type { Metadata } from "next";
import { ProjectGrid } from "@/components/projects/ProjectGrid";
import { Section } from "@/components/layout/Section";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Data science, machine learning, geospatial analytics, OCR, and research software projects by Mohinur Yusufjanova."
};

export default function ProjectsPage() {
  return (
    <Section className="pt-28">
      <div className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent-700 dark:text-accent-100">
          Portfolio Projects
        </p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-ink-950 dark:text-white sm:text-5xl">
          Data systems, ML workflows, and research tools.
        </h1>
        <p className="mt-5 text-lg leading-8 text-ink-700 dark:text-ink-300">
          A curated set of projects showing how I work with messy data, geospatial
          analysis, OCR, machine learning, and reproducible research workflows.
        </p>
      </div>
      <ProjectGrid projects={projects} className="mt-12" />
    </Section>
  );
}
