import { Section } from "@/components/layout/Section";
import { Card } from "@/components/ui/Card";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { skillGroups } from "@/data/skills";

const roleSignals = [
  "ML model evaluation",
  "Research data pipelines",
  "Geospatial decision support",
  "OCR and information extraction",
  "Reproducible Python workflows"
];

export function SkillsSection() {
  return (
    <Section id="skills" className="bg-ink-50 dark:bg-white/[0.03]">
      <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent-700 dark:text-accent-100">
            Technical Skills
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-ink-950 dark:text-white sm:text-4xl">
            A practical toolkit for data, models, maps, and research workflows.
          </h2>
        </div>
        <div className="rounded-lg border border-ink-200 bg-white/95 p-5 shadow-sm dark:border-white/10 dark:bg-white/[0.045]">
          <p className="text-sm font-semibold text-ink-950 dark:text-white">Recruiter keyword match</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {roleSignals.map((signal) => (
              <span
                key={signal}
                className="rounded-full bg-accent-50 px-3 py-1 text-sm font-medium text-accent-700 dark:bg-accent-500/10 dark:text-accent-100"
              >
                {signal}
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {skillGroups.map((group, index) => (
          <MotionReveal key={group.title} delay={index * 0.04}>
            <Card className="h-full shadow-none">
              <h3 className="text-lg font-semibold text-ink-950 dark:text-white">{group.title}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-ink-200 px-3 py-1 text-sm text-ink-700 dark:border-white/10 dark:text-ink-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </Card>
          </MotionReveal>
        ))}
      </div>
    </Section>
  );
}
