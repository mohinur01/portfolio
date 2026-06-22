import { BookOpenCheck, CalendarDays, FlaskConical, type LucideIcon } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { experience } from "@/data/experience";
import { cn } from "@/lib/utils";

type ExperienceStyle = {
  icon: LucideIcon;
  iconClassName: string;
  chipClassName: string;
};

const experienceStyles: ExperienceStyle[] = [
  {
    icon: FlaskConical,
    iconClassName:
      "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-400/25 dark:bg-emerald-400/10 dark:text-emerald-100",
    chipClassName:
      "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-400/25 dark:bg-emerald-400/10 dark:text-emerald-100"
  },
  {
    icon: BookOpenCheck,
    iconClassName:
      "border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-400/25 dark:bg-blue-400/10 dark:text-blue-100",
    chipClassName:
      "border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-400/25 dark:bg-blue-400/10 dark:text-blue-100"
  }
];

export function ExperiencePreview() {
  return (
    <Section
      id="experience"
      className="bg-gradient-to-br from-white via-accent-50/30 to-ink-100/70 dark:from-ink-950 dark:via-white/[0.03] dark:to-accent-500/5"
    >
      <MotionReveal>
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent-700 dark:text-accent-100">
            Applied Experience
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-ink-950 dark:text-white sm:text-4xl">
            Research and Teaching
          </h2>
          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-accent-600 dark:bg-accent-100" />
          <p className="mt-5 text-base leading-7 text-ink-700 dark:text-ink-300">
            Practical work in research data workflows, technical feedback, and
            reproducible analysis.
          </p>
        </div>
      </MotionReveal>

      <div className="relative mx-auto mt-14 max-w-5xl">
        <div
          className="absolute left-5 top-2 hidden h-[calc(100%-1rem)] w-px bg-ink-200 dark:bg-white/10 sm:block"
          aria-hidden
        />
        <div className="space-y-12">
          {experience.map((role, index) => {
            const style = experienceStyles[index] ?? experienceStyles[0];
            const Icon = style.icon;

            return (
              <MotionReveal key={role.title} delay={index * 0.05}>
                <article className="relative grid gap-6 border-b border-ink-200 pb-10 last:border-b-0 last:pb-0 dark:border-white/10 sm:pl-16 lg:grid-cols-[0.32fr_1fr]">
                  <div
                    className={cn(
                      "absolute left-0 top-0 hidden h-10 w-10 items-center justify-center rounded-xl border sm:flex",
                      style.iconClassName
                    )}
                    aria-hidden
                  >
                    <Icon className="h-5 w-5" />
                  </div>

                  <div>
                    <span className="inline-flex w-fit items-center gap-1.5 rounded-lg border border-ink-200 bg-white px-3 py-2 text-sm font-semibold text-ink-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-ink-200">
                      <CalendarDays className="h-4 w-4 text-accent-700 dark:text-accent-100" aria-hidden />
                      {role.timeline}
                    </span>
                    <p className="mt-4 text-sm font-semibold uppercase tracking-[0.16em] text-accent-700 dark:text-accent-100">
                      {role.organization}
                    </p>
                  </div>

                  <div>
                    <div className="flex items-start gap-3 sm:hidden">
                      <div className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border", style.iconClassName)}>
                        <Icon className="h-5 w-5" aria-hidden />
                      </div>
                      <h3 className="text-xl font-semibold tracking-tight text-ink-950 dark:text-white">
                        {role.title}
                      </h3>
                    </div>
                    <h3 className="hidden text-2xl font-semibold tracking-tight text-ink-950 dark:text-white sm:block">
                      {role.title}
                    </h3>

                    <p className="mt-4 max-w-3xl text-base leading-7 text-ink-700 dark:text-ink-300">
                      {role.summary}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {role.skills.slice(0, 6).map((skill) => (
                        <span
                          key={skill}
                          className={cn("rounded-md border px-2.5 py-1 text-xs font-semibold", style.chipClassName)}
                        >
                          {skill}
                        </span>
                      ))}
                    </div>

                    <ul className="mt-7 grid gap-x-8 gap-y-3 md:grid-cols-2">
                      {role.highlights.slice(0, 4).map((highlight) => (
                        <li key={highlight} className="flex gap-3 text-sm leading-6 text-ink-700 dark:text-ink-300">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-600 dark:bg-accent-100" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </MotionReveal>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
