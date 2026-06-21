"use client";

import { useMemo, useState } from "react";
import { projectCategories, type Project, type ProjectCategory } from "@/data/projects";
import { ProjectGrid } from "@/components/projects/ProjectGrid";
import { cn } from "@/lib/utils";

const allCategory = "All";

export function ProjectFilters({ projects }: { projects: Project[] }) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory | typeof allCategory>(allCategory);

  const filteredProjects = useMemo(() => {
    if (activeCategory === allCategory) {
      return projects;
    }

    return projects.filter((project) => project.categories.includes(activeCategory));
  }, [activeCategory, projects]);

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
      <ProjectGrid projects={filteredProjects} className="mt-8" />
    </div>
  );
}
