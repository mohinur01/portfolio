import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";

export function ProjectGrid({ projects }: { projects: Project[] }) {
  return (
    <ul className="grid gap-x-10 sm:grid-cols-2">
      {projects.map((project) => (
        <li key={project.slug} className="min-w-0 border-t border-ink-200 dark:border-white/15">
          <Link
            href={`/projects/${project.slug}`}
            className="focus-ring group relative block h-full rounded-md py-6 pr-9"
          >
            <p className="text-sm font-medium text-accent-700 dark:text-accent-100">{project.category}</p>
            <h3 className="mt-2 text-xl font-semibold text-ink-950 group-hover:underline dark:text-white">
              {project.title}
            </h3>
            <p className="mt-2 max-w-md text-sm leading-6 text-ink-700 dark:text-ink-300">
              {project.shortDescription}
            </p>
            <p className="mt-3 text-sm text-ink-600 dark:text-ink-400">{project.technologies.join(" · ")}</p>
            <ArrowUpRight className="absolute right-1 top-7 h-5 w-5 text-accent-700 dark:text-accent-100" aria-hidden />
          </Link>
        </li>
      ))}
    </ul>
  );
}
