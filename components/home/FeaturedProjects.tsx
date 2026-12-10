import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { ProjectGrid } from "@/components/projects/ProjectGrid";
import { projects } from "@/data/projects";

export function FeaturedProjects() {
  return (
    <Section id="projects" className="bg-white dark:bg-ink-950">
      <div className="mb-7 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-3">
        <h2 className="text-3xl font-semibold text-ink-950 dark:text-white sm:text-4xl">Selected Projects</h2>
        <Link href="/projects" className="focus-ring inline-flex items-center gap-2 rounded-md text-sm font-semibold text-accent-700 hover:underline dark:text-accent-100">
          View project index
          <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>
      <ProjectGrid projects={projects} />
    </Section>
  );
}
