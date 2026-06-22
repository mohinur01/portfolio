"use client";

import { useMemo, useState } from "react";
import { projectCategories, type Project, type ProjectCategory } from "@/data/projects";
import { ProjectGrid } from "@/components/projects/ProjectGrid";
import { cn } from "@/lib/utils";

const allCategory = "All";

export function ProjectFilters({
  projects,
  flagshipProjects,
  additionalProjects
}: {
  projects: Project[];
  flagshipProjects: Project[];
  additionalProjects: Project[];
}) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory | typeof allCategory>(allCategory);
  const showCuratedView = activeCategory === allCategory;

  const filteredProjects = useMemo(() => {
    if (showCuratedView) {
      return projects;
    }

    return projects.filter((project) => project.categories.includes(activeCategory));
  }, [activeCategory, projects, showCuratedView]);

  return (
    <div>
      <div className="flex flex-wrap gap-2" aria-label="Project category filters">
        {([allCategory, ...projectCategories] as Array<ProjectCategory | typeof allCategory>).map((category) => {
          const selected = category === activeCategory;

          return (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={cn(
                "focus-ring rounded-full border px-3 py-1.5 text-sm font-semibold transition",
                selected
                  ? "border-accent-600 bg-accent-600 text-white dark:border-accent-100 dark:bg-accent-100 dark:text-ink-950"
                  : "border-ink-200 bg-white text-ink-700 hover:border-accent-600 hover:text-accent-700 dark:border-white/10 dark:bg-white/5 dark:text-ink-200 dark:hover:border-accent-100 dark:hover:text-accent-100"
              )}
              aria-pressed={selected}
            >
              {category}
            </button>
          );
        })}
      </div>

      {showCuratedView ? (
        <div className="mt-10 space-y-14">
          <section aria-labelledby="flagship-projects-heading">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent-700 dark:text-accent-100">
                  Flagship Case Studies
                </p>
                <h2 id="flagship-projects-heading" className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 dark:text-white">
                  The strongest evidence of research, systems thinking, and technical depth.
                </h2>
              </div>
              <p className="max-w-md text-sm leading-6 text-ink-600 dark:text-ink-300">
                Start here if you want the clearest view of how I turn messy data into usable systems.
              </p>
            </div>
            <ProjectGrid
              projects={flagshipProjects}
              variant="featured"
              className="mt-7 xl:grid-cols-3"
            />
          </section>

          <section aria-labelledby="additional-projects-heading">
            <div className="border-t border-ink-200 pt-10 dark:border-white/10">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-ink-500 dark:text-ink-400">
                Additional Projects
              </p>
              <h2 id="additional-projects-heading" className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 dark:text-white">
                Supporting AI, ML, geospatial, and analytics work.
              </h2>
            </div>
            <ProjectGrid
              projects={additionalProjects}
              variant="compact"
              className="mt-7 lg:grid-cols-2 xl:grid-cols-2"
            />
          </section>
        </div>
      ) : (
        <div className="mt-10">
          <p className="text-sm font-semibold text-ink-600 dark:text-ink-300">
            Showing {filteredProjects.length} {filteredProjects.length === 1 ? "project" : "projects"} in {activeCategory}.
          </p>
          <ProjectGrid projects={filteredProjects} variant="standard" className="mt-7 lg:grid-cols-2 xl:grid-cols-2" />
        </div>
      )}
    </div>
  );
}
