import { CalendarDays, GraduationCap } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { education } from "@/data/education";

export function EducationSection() {
  return (
    <Section id="education" className="bg-white dark:bg-ink-950">
      <MotionReveal>
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent-700 dark:text-accent-100">
            Academic Background
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-ink-950 dark:text-white sm:text-4xl">
            Education
          </h2>
          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-accent-600 dark:bg-accent-100" />
          <p className="mt-5 text-base leading-7 text-ink-700 dark:text-ink-300">
            A data science graduate path grounded in machine learning, statistics,
            research workflows, and business-focused communication.
          </p>
        </div>
      </MotionReveal>

      <div className="mx-auto mt-12 grid max-w-5xl gap-6">
        {education.map((item, index) => (
          <MotionReveal key={item.school} delay={index * 0.06}>
            <article className="overflow-hidden rounded-xl border border-ink-200 bg-white shadow-soft dark:border-white/10 dark:bg-white/[0.045]">
              <div className="h-1.5 bg-gradient-to-r from-accent-500 via-emerald-400 to-violet-500" />
              <div className="p-6 sm:p-8">
                <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
                  <div className="flex gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-accent-100 bg-accent-50 text-accent-700 dark:border-accent-500/20 dark:bg-accent-500/10 dark:text-accent-100">
                      <GraduationCap className="h-6 w-6" aria-hidden />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold tracking-tight text-ink-950 dark:text-white">
                        {item.degree}
                      </h3>
                      <p className="mt-1 text-base font-semibold text-accent-700 dark:text-accent-100">
                        {item.school}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm font-medium text-ink-500 dark:text-ink-400">
                        <span className="inline-flex items-center gap-1.5">
                          <CalendarDays className="h-4 w-4 text-accent-700 dark:text-accent-100" aria-hidden />
                          {item.timeline}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="inline-flex w-fit rounded-lg border border-ink-200 bg-ink-50 px-4 py-2 text-sm font-semibold text-ink-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-ink-200">
                    GPA {item.gpa}
                  </div>
                </div>

                <p className="mt-6 max-w-3xl text-sm leading-6 text-ink-700 dark:text-ink-300">
                  {item.summary}
                </p>

                {item.highlights?.length ? (
                  <ul className="mt-5 space-y-2">
                    {item.highlights.map((highlight) => (
                      <li key={highlight} className="flex gap-3 text-sm leading-6 text-ink-700 dark:text-ink-300">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-600 dark:bg-accent-100" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}

                {item.coursework?.length ? (
                  <div className="mt-7">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-500 dark:text-ink-400">
                      Relevant Coursework
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {item.coursework.map((course) => (
                        <span
                          key={course}
                          className="rounded-md border border-accent-100 bg-accent-50 px-3 py-1 text-sm font-medium text-accent-700 dark:border-accent-500/20 dark:bg-accent-500/10 dark:text-accent-100"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>
            </article>
          </MotionReveal>
        ))}
      </div>
    </Section>
  );
}
