import Link from "next/link";
import { ArrowRight, CheckCircle2, ExternalLink, Github } from "lucide-react";
import type { Project } from "@/data/projects";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";

export function ProjectCard({ project }: { project: Project }) {
  const headingId = `project-${project.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

  return (
    <Card
      as="article"
      data-project-card
      aria-labelledby={headingId}
      className="group flex h-full flex-col hover:-translate-y-1 hover:border-accent-100 hover:shadow-lg dark:hover:border-accent-500/30"
    >
      <div className="flex flex-wrap items-center gap-2">
        <Badge>{project.category}</Badge>
        <span className="rounded-full bg-ink-100 px-3 py-1 text-xs font-semibold text-ink-600 dark:bg-white/10 dark:text-ink-300">
          {project.status}
        </span>
        {project.deEmphasized ? (
          <span className="rounded-full border border-ink-200 px-3 py-1 text-xs font-semibold text-ink-500 dark:border-white/10 dark:text-ink-400">
            Supporting
          </span>
        ) : null}
      </div>
      <div className="mt-5">
        <p className="text-sm text-ink-500 dark:text-ink-400">{project.timeline}</p>
        <h3 id={headingId} className="mt-2 text-xl font-semibold tracking-tight text-ink-950 dark:text-white">
          {project.title}
        </h3>
        <p className="mt-2 text-sm font-medium text-accent-700 dark:text-accent-100">{project.visualCallout}</p>
        <p className="mt-4 leading-7 text-ink-700 dark:text-ink-300">{project.shortDescription}</p>
      </div>
      <div className="mt-5 rounded-md border border-dashed border-ink-300 bg-ink-50 p-4 dark:border-white/15 dark:bg-ink-950/50">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-500 dark:text-ink-400">
          Placeholder visual
        </p>
        <p className="mt-2 text-sm leading-6 text-ink-700 dark:text-ink-300">{project.featuredVisual}</p>
      </div>
      <div className="mt-5 rounded-md border border-accent-100 bg-accent-50 p-4 text-sm leading-6 text-accent-700 dark:border-accent-500/20 dark:bg-accent-500/10 dark:text-accent-100">
        <span className="font-semibold">Why it matters: </span>
        {project.problem}
      </div>
      <ul className="mt-5 list-disc space-y-2 pl-5 text-sm leading-6 text-ink-600 dark:text-ink-300">
        {project.results.slice(0, 3).map((result) => (
          <li key={result}>{result}</li>
        ))}
      </ul>
      <div className="mt-5">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-500 dark:text-ink-400">
          Evidence
        </p>
        <div className="mt-3 grid gap-2">
          {project.evidence.map((item) => (
            <div key={item} className="flex items-start gap-2 text-sm text-ink-600 dark:text-ink-300">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-700 dark:text-accent-100" aria-hidden />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-6 flex flex-wrap gap-2">
        {project.technologies.slice(0, 6).map((tool) => (
          <span
            key={tool}
            className="rounded-md bg-ink-100 px-2.5 py-1 text-xs font-medium text-ink-700 dark:bg-white/10 dark:text-ink-200"
          >
            {tool}
          </span>
        ))}
      </div>
      <div className="mt-auto flex flex-wrap gap-3 pt-6">
        <Link
          href={`/projects/${project.slug}`}
          className="focus-ring inline-flex items-center gap-2 rounded-md text-sm font-semibold text-accent-700 transition hover:text-accent-600 dark:text-accent-100"
        >
          View case study
          <ArrowRight className="h-4 w-4" aria-hidden />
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
        {!project.links.github && !project.links.demo ? (
          <span className="text-sm font-medium text-ink-500 dark:text-ink-400">
            Project links are listed in the case study
          </span>
        ) : null}
      </div>
    </Card>
  );
}
