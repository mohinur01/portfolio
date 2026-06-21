import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink, Github } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Card } from "@/components/ui/Card";
import { Section } from "@/components/layout/Section";
import { getProjectBySlug, projects } from "@/data/projects";

type ProjectPageProps = {
  params: {
    slug: string;
  };
};

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug
  }));
}

export function generateMetadata({ params }: ProjectPageProps): Metadata {
  const project = getProjectBySlug(params.slug);

  if (!project) {
    return {
      title: "Project Not Found"
    };
  }

  return {
    title: project.title,
    description: project.shortDescription,
    keywords: [...project.tags, ...project.categories]
  };
}

function PlaceholderVisual({ title, description }: { title: string; description: string }) {
  return (
    <div className="rounded-lg border border-dashed border-ink-300 bg-ink-50 p-5 dark:border-white/15 dark:bg-ink-950/50">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-500 dark:text-ink-400">
        Placeholder visual
      </p>
      <h3 className="mt-3 text-lg font-semibold text-ink-950 dark:text-white">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-ink-700 dark:text-ink-300">{description}</p>
      <div className="mt-5 grid gap-2 sm:grid-cols-3" aria-hidden>
        <div className="h-20 rounded-md bg-white shadow-sm dark:bg-white/10" />
        <div className="h-20 rounded-md bg-accent-50 shadow-sm dark:bg-accent-500/10" />
        <div className="h-20 rounded-md bg-white shadow-sm dark:bg-white/10" />
      </div>
      <p className="mt-4 text-xs font-medium text-ink-500 dark:text-ink-400">
        TODO: Replace this block with a real screenshot, chart, map, or diagram.
      </p>
    </div>
  );
}

function SectionList({ title, items }: { title: string; items: string[] }) {
  return (
    <Card>
      <h2 className="text-xl font-semibold text-ink-950 dark:text-white">{title}</h2>
      <ul className="mt-5 space-y-3 text-sm leading-6 text-ink-700 dark:text-ink-300">
        {items.map((item) => (
          <li key={item} className="flex gap-3">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-600 dark:bg-accent-100" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}

export default function ProjectCaseStudyPage({ params }: ProjectPageProps) {
  const project = getProjectBySlug(params.slug);

  if (!project) {
    notFound();
  }

  const githubHref = project.githubUrl?.startsWith("http") ? project.githubUrl : "#";
  const demoHref = project.liveDemoUrl?.startsWith("http") ? project.liveDemoUrl : "#";

  return (
    <>
      <Section className="pt-28">
        <Link
          href="/projects"
          className="focus-ring inline-flex items-center gap-2 rounded-md text-sm font-semibold text-ink-600 transition hover:text-ink-950 dark:text-ink-300 dark:hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden />
          Back to projects
        </Link>

        <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_320px] lg:items-start">
          <div>
            <div className="flex flex-wrap gap-2">
              <Badge>{project.category}</Badge>
              {project.tags.slice(0, 4).map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-ink-200 px-3 py-1 text-xs font-semibold text-ink-600 dark:border-white/10 dark:text-ink-300"
                >
                  {tag}
                </span>
              ))}
            </div>
            <h1 className="mt-5 max-w-4xl text-4xl font-semibold tracking-tight text-ink-950 dark:text-white sm:text-6xl">
              {project.title}
            </h1>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-ink-700 dark:text-ink-300">
              {project.longDescription}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={githubHref} variant="secondary" target={githubHref === "#" ? undefined : "_blank"} rel={githubHref === "#" ? undefined : "noopener noreferrer"}>
                <Github className="h-4 w-4" aria-hidden />
                View GitHub
              </ButtonLink>
              <ButtonLink href={demoHref} variant="secondary" target={demoHref === "#" ? undefined : "_blank"} rel={demoHref === "#" ? undefined : "noopener noreferrer"}>
                <ExternalLink className="h-4 w-4" aria-hidden />
                Demo placeholder
              </ButtonLink>
            </div>
          </div>

          <Card className="lg:sticky lg:top-24">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-accent-700 dark:text-accent-100">
              Project Summary
            </p>
            <dl className="mt-5 space-y-4 text-sm">
              <div>
                <dt className="font-semibold text-ink-950 dark:text-white">Status</dt>
                <dd className="mt-1 text-ink-600 dark:text-ink-300">{project.status}</dd>
              </div>
              <div>
                <dt className="font-semibold text-ink-950 dark:text-white">Timeline</dt>
                <dd className="mt-1 text-ink-600 dark:text-ink-300">{project.timeline}</dd>
              </div>
              <div>
                <dt className="font-semibold text-ink-950 dark:text-white">Visual proof</dt>
                <dd className="mt-1 text-ink-600 dark:text-ink-300">{project.visualCallout}</dd>
              </div>
            </dl>
          </Card>
        </div>
      </Section>

      <Section className="py-8">
        <PlaceholderVisual title="Featured case-study visual" description={project.featuredVisual} />
      </Section>

      <Section>
        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <h2 className="text-xl font-semibold text-ink-950 dark:text-white">Problem</h2>
            <p className="mt-4 leading-7 text-ink-700 dark:text-ink-300">{project.problem}</p>
          </Card>
          <Card>
            <h2 className="text-xl font-semibold text-ink-950 dark:text-white">Approach</h2>
            <p className="mt-4 leading-7 text-ink-700 dark:text-ink-300">{project.approach}</p>
          </Card>
        </div>
      </Section>

      <Section className="bg-ink-50 dark:bg-white/[0.03]">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent-700 dark:text-accent-100">
              Architecture
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-ink-950 dark:text-white">
              System flow and processing stages.
            </h2>
          </div>
          <Card className="shadow-none">
            <div className="space-y-3">
              {project.architecture.map((stage, index) => (
                <div key={stage}>
                  <div className="rounded-md border border-ink-200 bg-white p-4 dark:border-white/10 dark:bg-ink-950/70">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-500 dark:text-ink-400">
                      Stage {index + 1}
                    </p>
                    <p className="mt-1 font-semibold text-ink-950 dark:text-white">{stage}</p>
                  </div>
                  {index < project.architecture.length - 1 ? (
                    <div className="ml-5 h-5 border-l border-dashed border-ink-300 dark:border-white/20" aria-hidden />
                  ) : null}
                </div>
              ))}
            </div>
          </Card>
        </div>
      </Section>

      <Section>
        <div className="grid gap-6 lg:grid-cols-3">
          <SectionList title="Data Sources" items={project.dataSources} />
          <SectionList title="Methods" items={project.methods} />
          <SectionList title="Technologies" items={project.technologies} />
        </div>
      </Section>

      <Section className="bg-ink-50 dark:bg-white/[0.03]">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent-700 dark:text-accent-100">
            Evidence and Screenshots
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-ink-950 dark:text-white">
            Visual assets to replace placeholders.
          </h2>
        </div>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {project.screenshotsNeeded.map((screenshot) => (
            <PlaceholderVisual key={screenshot} title={screenshot} description="Create this screenshot and replace this placeholder in the project assets." />
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid gap-6 lg:grid-cols-2">
          <SectionList title="Results" items={project.results} />
          <SectionList title="Metrics and Evaluation Needed" items={project.metricsNeeded} />
          <SectionList title="Challenges" items={project.challenges} />
          <SectionList title="Lessons Learned" items={project.lessonsLearned} />
          <SectionList title="Future Work" items={project.futureWork} />
          <SectionList title="Interactive Demo Ideas" items={project.demoIdeas} />
        </div>
      </Section>

      <Section className="bg-ink-950 text-white dark:bg-white/[0.04]">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent-100">
              What This Demonstrates
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight">
              The hiring signal behind the project.
            </h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {project.demonstrates.map((item) => (
              <div key={item} className="rounded-md border border-white/10 bg-white/10 p-4 text-sm font-semibold text-ink-100">
                {item}
              </div>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
