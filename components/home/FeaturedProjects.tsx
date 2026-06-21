import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Section } from "@/components/layout/Section";
import { ProjectGrid } from "@/components/projects/ProjectGrid";
import { featuredProjects, supportingProjects } from "@/data/projects";

export function FeaturedProjects() {
  return (
    <Section id="projects">
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent-700 dark:text-accent-100">
            Featured Work
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-ink-950 dark:text-white sm:text-4xl">
            Projects that show the work behind the keywords.
          </h2>
          <p className="mt-4 text-lg leading-8 text-ink-700 dark:text-ink-300">
            These projects show research data infrastructure, geospatial analytics,
            computer vision workflows, OCR/data mining, AI systems, and applied ML.
          </p>
        </div>
        <Link
          href="/projects"
          className="focus-ring inline-flex items-center gap-2 rounded-md text-sm font-semibold text-accent-700 transition hover:text-accent-600 dark:text-accent-100"
        >
          View all projects
          <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>
      <ProjectGrid projects={featuredProjects} className="mt-10" />
      <div className="mt-16 border-t border-ink-200 pt-10 dark:border-white/10">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-ink-500 dark:text-ink-400">
            Supporting Projects
          </p>
          <h3 className="mt-3 text-2xl font-semibold tracking-tight text-ink-950 dark:text-white">
            Additional analytics and machine learning foundations.
          </h3>
        </div>
        <ProjectGrid projects={supportingProjects} className="mt-8" />
      </div>
    </Section>
  );
}
