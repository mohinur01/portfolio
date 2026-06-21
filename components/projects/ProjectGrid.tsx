import type { Project } from "@/data/projects";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { cn } from "@/lib/utils";

export function ProjectGrid({
  projects,
  className
}: {
  projects: Project[];
  className?: string;
}) {
  return (
    <div className={cn("grid gap-6 lg:grid-cols-2 xl:grid-cols-3", className)}>
      {projects.map((project, index) => (
        <MotionReveal key={project.title} delay={index * 0.04}>
          <ProjectCard project={project} />
        </MotionReveal>
      ))}
    </div>
  );
}
