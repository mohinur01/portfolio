import type { Project } from "@/data/projects";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { ProjectCard, type ProjectCardVariant } from "@/components/projects/ProjectCard";
import { cn } from "@/lib/utils";

export function ProjectGrid({
  projects,
  className,
  variant = "standard"
}: {
  projects: Project[];
  className?: string;
  variant?: ProjectCardVariant;
}) {
  return (
    <div className={cn("grid gap-6 lg:grid-cols-2 xl:grid-cols-3", className)}>
      {projects.map((project, index) => (
        <MotionReveal key={project.title} delay={index * 0.04}>
          <ProjectCard project={project} variant={variant} />
        </MotionReveal>
      ))}
    </div>
  );
}
