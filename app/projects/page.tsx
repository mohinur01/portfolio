import type { Metadata } from "next";
import { ProjectFilters } from "@/components/projects/ProjectFilters";
import { Section } from "@/components/layout/Section";
import { additionalProjects, flagshipProjects, projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Case studies in research infrastructure, geospatial analytics, computer vision, AI systems, OCR/data mining, and applied data science by Nur Yusufjanova."
};

export default function ProjectsPage() {
  return (
    <Section className="pt-28">
      <div className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent-700 dark:text-accent-100">
          Portfolio Projects
        </p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-ink-950 dark:text-white sm:text-5xl">
          Visual case studies for data systems, research workflows, and applied AI.
        </h1>
        <p className="mt-5 text-lg leading-8 text-ink-700 dark:text-ink-300">
          A curated set of projects showing how I work with messy real-world data,
          geospatial analysis, OCR, computer vision, machine learning, and reproducible
          research workflows.
        </p>
      </div>
      <div className="mt-12">
        <ProjectFilters
          projects={projects}
          flagshipProjects={flagshipProjects}
          additionalProjects={additionalProjects}
        />
      </div>
    </Section>
  );
}
