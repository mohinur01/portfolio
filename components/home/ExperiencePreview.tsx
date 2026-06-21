import { BriefcaseBusiness } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { Card } from "@/components/ui/Card";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { experience } from "@/data/experience";

export function ExperiencePreview() {
  return (
    <Section id="experience">
      <div className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent-700 dark:text-accent-100">
          Experience
        </p>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight text-ink-950 dark:text-white sm:text-4xl">
          Research and teaching work with real technical responsibility.
        </h2>
      </div>
      <div className="mt-10 grid gap-6">
        {experience.map((role, index) => (
          <MotionReveal key={role.title} delay={index * 0.05}>
            <Card>
              <div className="flex flex-col gap-5 md:flex-row md:justify-between">
                <div className="max-w-3xl">
                  <div className="flex items-center gap-3">
                    <BriefcaseBusiness className="h-5 w-5 text-accent-700 dark:text-accent-100" aria-hidden />
                    <h3 className="text-xl font-semibold text-ink-950 dark:text-white">{role.title}</h3>
                  </div>
                  <p className="mt-2 text-sm font-medium text-ink-600 dark:text-ink-300">{role.organization}</p>
                  <p className="mt-4 leading-7 text-ink-700 dark:text-ink-300">{role.summary}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {role.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md bg-ink-100 px-2.5 py-1 text-xs font-semibold text-ink-700 dark:bg-white/10 dark:text-ink-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                <p className="shrink-0 text-sm font-medium text-ink-500 dark:text-ink-400">{role.timeline}</p>
              </div>
              <ul className="mt-5 grid list-disc gap-2 pl-5 text-sm leading-6 text-ink-600 dark:text-ink-300 md:grid-cols-2">
                {role.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </Card>
          </MotionReveal>
        ))}
      </div>
    </Section>
  );
}
