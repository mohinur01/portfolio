import Link from "next/link";
import { ArrowRight, ExternalLink, Github } from "lucide-react";
import type { Project } from "@/data/projects";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/utils";

export type ProjectCardVariant = "featured" | "standard" | "compact" | "home";

const cardStyles: Record<ProjectCardVariant, string> = {
  featured:
    "p-5 sm:p-6 hover:-translate-y-1 hover:border-accent-100 hover:shadow-lg dark:hover:border-accent-500/30",
  standard:
    "p-5 sm:p-6 hover:-translate-y-1 hover:border-accent-100 hover:shadow-lg dark:hover:border-accent-500/30",
  compact:
    "p-5 hover:-translate-y-0.5 hover:border-accent-100 hover:shadow-md dark:hover:border-accent-500/30",
  home:
    "p-5 hover:-translate-y-0.5 hover:border-accent-100 hover:shadow-md dark:hover:border-accent-500/30"
};

const titleStyles: Record<ProjectCardVariant, string> = {
  featured: "text-xl sm:text-2xl",
  standard: "text-xl",
  compact: "text-lg",
  home: "text-lg"
};

const techLimit: Record<ProjectCardVariant, number> = {
  featured: 4,
  standard: 4,
  compact: 3,
  home: 3
};

function getCardDescription(project: Project) {
  return project.shortDescription.replace(/\.$/, ".");
}

export function ProjectCard({
  project,
  variant = "standard"
}: {
  project: Project;
  variant?: ProjectCardVariant;
}) {
  const headingId = `project-${project.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
  const showOutcome = variant !== "home";

  return (
    <Card
      as="article"
      data-project-card
      aria-labelledby={headingId}
      className={cn("group flex h-full flex-col", cardStyles[variant])}
    >
      <div className="flex flex-wrap items-center gap-2">
        <Badge>{project.category}</Badge>
        {variant === "featured" ? (
          <span className="hidden rounded-full border border-accent-100 bg-white px-3 py-1 text-xs font-semibold text-accent-700 dark:border-accent-500/20 dark:bg-white/5 dark:text-accent-100 sm:inline-flex">
            Flagship case study
          </span>
        ) : null}
      </div>

      <div className={cn(variant === "featured" ? "mt-5" : "mt-4")}>
        <h3
          id={headingId}
          className={cn("font-semibold tracking-tight text-ink-950 dark:text-white", titleStyles[variant])}
        >
          {project.title}
        </h3>
        <p className="mt-3 line-clamp-2 text-sm leading-6 text-ink-700 dark:text-ink-300">
          {getCardDescription(project)}
        </p>
      </div>

      <div className="mt-5 rounded-md border border-ink-200 bg-ink-50 px-3 py-2.5 dark:border-white/10 dark:bg-white/[0.04]">
        <p className="line-clamp-1 text-sm font-semibold text-accent-700 dark:text-accent-100">
          <span className="text-xs uppercase tracking-[0.14em] text-ink-500 dark:text-ink-400">Proof: </span>
          {project.visualCallout}
        </p>
      </div>

      {showOutcome ? (
        <p className="mt-4 line-clamp-1 border-l-2 border-accent-200 pl-3 text-sm leading-6 text-ink-600 dark:border-accent-500/30 dark:text-ink-300 sm:line-clamp-2">
          <span className="font-semibold text-ink-950 dark:text-white">Outcome: </span>
          {project.results[0]}
        </p>
      ) : null}

      <div className="mt-5 flex flex-wrap gap-2">
        {project.technologies.slice(0, techLimit[variant]).map((tool) => (
          <span
            key={tool}
            className="rounded-md bg-ink-100 px-2.5 py-1 text-xs font-medium text-ink-700 dark:bg-white/10 dark:text-ink-200"
          >
            {tool}
          </span>
        ))}
      </div>

      <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
        <Link
          href={`/projects/${project.slug}`}
          className="focus-ring inline-flex items-center gap-2 rounded-md text-sm font-semibold text-accent-700 transition hover:text-accent-600 dark:text-accent-100"
        >
          View case study
          <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" aria-hidden />
        </Link>
        {project.links.github ? (
          <a
            href={project.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring inline-flex items-center gap-2 rounded-md text-sm font-semibold text-ink-700 transition hover:text-ink-950 dark:text-ink-200 dark:hover:text-white"
            aria-label={`View GitHub repository for ${project.title}`}
          >
            <Github className="h-4 w-4" aria-hidden />
            GitHub
          </a>
        ) : null}
        {project.links.demo ? (
          <a
            href={project.links.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring inline-flex items-center gap-2 rounded-md text-sm font-semibold text-ink-700 transition hover:text-ink-950 dark:text-ink-200 dark:hover:text-white"
            aria-label={`View live demo for ${project.title}`}
          >
            <ExternalLink className="h-4 w-4" aria-hidden />
            Demo
          </a>
        ) : null}
      </div>
    </Card>
  );
}
