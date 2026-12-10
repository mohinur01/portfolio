import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Section } from "@/components/layout/Section";
import { siteConfig } from "@/data/siteConfig";
import { getProjectBySlug, projects } from "@/data/projects";

type ProjectPageProps = { params: { slug: string } };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export function generateMetadata({ params }: ProjectPageProps): Metadata {
  const project = getProjectBySlug(params.slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: project.title,
    description: project.shortDescription,
    alternates: { canonical: `${siteConfig.url}/projects/${project.slug}` }
  };
}

export default function ProjectCaseStudyPage({ params }: ProjectPageProps) {
  const project = getProjectBySlug(params.slug);
  if (!project) notFound();

  return (
    <Section className="pt-24">
      <article className="max-w-3xl">
        <Link href="/projects" className="focus-ring inline-flex items-center gap-2 rounded-md text-sm font-semibold text-accent-700 hover:underline dark:text-accent-100">
          <ArrowLeft className="h-4 w-4" aria-hidden />
          All projects
        </Link>
        <p className="mt-7 text-sm font-semibold text-accent-700 dark:text-accent-100">{project.category}</p>
        <h1 className="mt-2 text-3xl font-semibold text-ink-950 dark:text-white sm:text-5xl">{project.title}</h1>
        <p className="mt-4 text-lg leading-8 text-ink-700 dark:text-ink-300">{project.shortDescription}</p>

        <section className="mt-8 border-y border-ink-200 py-5 dark:border-white/15">
          <h2 className="text-xl font-semibold text-ink-950 dark:text-white">Results</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 leading-7 text-ink-700 dark:text-ink-300">
            {project.results.map((result) => <li key={result}>{result}</li>)}
          </ul>
        </section>

        <section className="mt-8">
          <h2 className="text-xl font-semibold text-ink-950 dark:text-white">How it worked</h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5 leading-7 text-ink-700 dark:text-ink-300">
            {project.workflow.map((step) => <li key={step}>{step}</li>)}
          </ol>
        </section>

        <dl className="mt-8 grid gap-5 border-t border-ink-200 pt-5 text-sm leading-6 dark:border-white/15 sm:grid-cols-2">
          <div>
            <dt className="font-semibold text-ink-950 dark:text-white">Data source</dt>
            <dd className="text-ink-700 dark:text-ink-300">{project.sources.join(", ")}</dd>
          </div>
          <div>
            <dt className="font-semibold text-ink-950 dark:text-white">Tools</dt>
            <dd className="text-ink-700 dark:text-ink-300">{project.technologies.join(" · ")}</dd>
          </div>
        </dl>
        {project.links && (
          <div className="mt-5 flex flex-wrap gap-4 text-sm font-semibold text-accent-700 dark:text-accent-100">
            {project.links.github && <a href={project.links.github} target="_blank" rel="noopener noreferrer" className="focus-ring rounded-md underline">GitHub repository</a>}
            {project.links.demo && <a href={project.links.demo} target="_blank" rel="noopener noreferrer" className="focus-ring rounded-md underline">Live demo</a>}
          </div>
        )}
      </article>
    </Section>
  );
}
