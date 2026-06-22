import {
  ArrowRight,
  Database,
  Eye,
  FileText,
  Image,
  Layers,
  Map,
  ScanSearch,
  Sparkles,
  Sun
} from "lucide-react";
import Link from "next/link";
import { Section } from "@/components/layout/Section";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { flagshipProjects, type Project } from "@/data/projects";
import { cn } from "@/lib/utils";

const projectPresentation = {
  "university-course-catalog-mining-pipeline": {
    description:
      "Transforms historical university catalogs into structured research datasets using OCR and information extraction.",
    technologies: ["Python", "OCR", "SQL"],
    icons: [FileText, ScanSearch, Database],
    accent: "from-emerald-400 via-accent-500 to-blue-500",
    iconClassName: "bg-emerald-100 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-100",
    chipClassName:
      "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-400/25 dark:bg-emerald-400/10 dark:text-emerald-100"
  },
  "solar-energy-site-suitability-analysis": {
    description:
      "Identifies candidate solar deployment sites through multi-layer geospatial analysis.",
    technologies: ["GeoPandas", "QGIS", "GDAL"],
    icons: [Map, Layers, Sun],
    accent: "from-accent-500 via-blue-500 to-violet-500",
    iconClassName: "bg-blue-100 text-blue-700 dark:bg-blue-400/10 dark:text-blue-100",
    chipClassName:
      "border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-400/25 dark:bg-blue-400/10 dark:text-blue-100"
  },
  "image-enhancement-monocular-slam": {
    description:
      "Evaluates image enhancement techniques for improving visual inputs to SLAM systems.",
    technologies: ["Python", "OpenCV", "Computer Vision"],
    icons: [Image, Sparkles, Eye],
    accent: "from-violet-500 via-accent-500 to-emerald-400",
    iconClassName: "bg-violet-100 text-violet-700 dark:bg-violet-400/10 dark:text-violet-100",
    chipClassName:
      "border-violet-200 bg-violet-50 text-violet-700 dark:border-violet-400/25 dark:bg-violet-400/10 dark:text-violet-100"
  }
} as const;

function ProjectVisual({
  project
}: {
  project: Project;
}) {
  const presentation = projectPresentation[project.slug as keyof typeof projectPresentation];
  const icons = presentation?.icons ?? [FileText, ScanSearch, Database];

  return (
    <div className="rounded-xl border border-ink-200 bg-ink-50 p-4 dark:border-white/10 dark:bg-white/[0.04]" aria-hidden>
      <div className="grid grid-cols-3 gap-3">
        {icons.map((Icon, index) => (
          <div
            key={`${project.slug}-${index}`}
            className={cn(
              "flex h-12 items-center justify-center rounded-lg",
              presentation?.iconClassName ?? "bg-accent-50 text-accent-700 dark:bg-accent-500/10 dark:text-accent-100"
            )}
          >
            <Icon className="h-5 w-5" />
          </div>
        ))}
      </div>
    </div>
  );
}

function FeaturedProjectCard({
  project,
  index
}: {
  project: Project;
  index: number;
}) {
  const presentation = projectPresentation[project.slug as keyof typeof projectPresentation];
  const description = presentation?.description ?? project.shortDescription;
  const technologies = presentation?.technologies ?? project.technologies.slice(0, 3);

  return (
    <MotionReveal delay={index * 0.05}>
      <Link
        href={`/projects/${project.slug}`}
        className="focus-ring group flex h-full flex-col overflow-hidden rounded-xl border border-ink-200 bg-white shadow-soft transition hover:-translate-y-1 hover:border-accent-100 hover:shadow-lg dark:border-white/10 dark:bg-white/[0.045] dark:hover:border-accent-500/30"
      >
        <div
          className={cn(
            "h-1.5 bg-gradient-to-r",
            presentation?.accent ?? "from-accent-500 to-emerald-400"
          )}
        />
        <div className="flex h-full flex-col p-5 sm:p-6">
          <ProjectVisual project={project} />
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-700 dark:text-accent-100">
              {project.category}
            </p>
            {index === 0 ? (
              <span className="rounded-full bg-accent-50 px-2.5 py-1 text-xs font-semibold text-accent-700 dark:bg-accent-500/10 dark:text-accent-100">
                Flagship
              </span>
            ) : null}
          </div>
          <h3 className="mt-3 text-xl font-semibold tracking-tight text-ink-950 dark:text-white">
            {project.title}
          </h3>
          <p className="mt-3 line-clamp-2 text-sm leading-6 text-ink-600 dark:text-ink-300">
            {description}
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {technologies.slice(0, 3).map((tool) => (
              <span
                key={tool}
                className={cn(
                  "rounded-md border px-2.5 py-1 text-xs font-semibold",
                  presentation?.chipClassName ??
                    "border-accent-100 bg-accent-50 text-accent-700 dark:border-accent-500/20 dark:bg-accent-500/10 dark:text-accent-100"
                )}
              >
                {tool}
              </span>
            ))}
          </div>
          <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-accent-700 dark:text-accent-100">
            View case study
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" aria-hidden />
          </span>
        </div>
      </Link>
    </MotionReveal>
  );
}

export function FeaturedProjects() {
  return (
    <Section id="projects" className="bg-white dark:bg-ink-950">
      <MotionReveal>
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent-700 dark:text-accent-100">
            Selected Systems
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-ink-950 dark:text-white sm:text-4xl">
            Featured Projects
          </h2>
          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-accent-600 dark:bg-accent-100" />
          <p className="mt-5 text-base leading-7 text-ink-700 dark:text-ink-300">
            Three flagship case studies showing research infrastructure, geospatial
            analytics, and computer vision workflows.
          </p>
        </div>
      </MotionReveal>

      <div className="mx-auto mt-12 grid max-w-6xl gap-6 lg:grid-cols-3">
        {flagshipProjects.map((project, index) => (
          <FeaturedProjectCard key={project.slug} project={project} index={index} />
        ))}
      </div>
      <div className="mt-8 flex justify-center">
        <Link
          href="/projects"
          className="focus-ring inline-flex items-center gap-2 rounded-md text-sm font-semibold text-accent-700 transition hover:text-accent-600 dark:text-accent-100"
        >
          View all projects
          <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>
    </Section>
  );
}
