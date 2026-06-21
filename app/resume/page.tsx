import type { Metadata } from "next";
import { Download, GraduationCap } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Card } from "@/components/ui/Card";
import { Section } from "@/components/layout/Section";
import { education } from "@/data/education";
import { experience } from "@/data/experience";
import { skillGroups } from "@/data/skills";
import { siteConfig } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Resume overview for Mohinur Yusufjanova, MS Data Science student focused on machine learning, geospatial analysis, data mining, and research software."
};

export default function ResumePage() {
  return (
    <Section className="pt-28">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent-700 dark:text-accent-100">
            Resume
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-ink-950 dark:text-white sm:text-5xl">
            Data science, research, and software experience.
          </h1>
          <p className="mt-5 text-lg leading-8 text-ink-700 dark:text-ink-300">
            A recruiter-friendly overview of my education, technical skills, research
            work, and teaching experience.
          </p>
        </div>
        <ButtonLink href={siteConfig.resumeUrl} download variant="primary">
          <Download className="h-4 w-4" aria-hidden />
          Download Resume
        </ButtonLink>
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <Card>
          <div className="flex items-center gap-3">
            <GraduationCap className="h-5 w-5 text-accent-700 dark:text-accent-100" aria-hidden />
            <h2 className="text-xl font-semibold">Education</h2>
          </div>
          <div className="mt-6 space-y-6">
            {education.map((item) => (
              <div key={item.school}>
                <h3 className="font-semibold text-ink-950 dark:text-white">{item.degree}</h3>
                <p className="mt-1 text-sm text-ink-600 dark:text-ink-300">
                  {item.school} · {item.location}
                </p>
                <p className="mt-1 text-sm text-ink-600 dark:text-ink-300">
                  {item.timeline} · GPA {item.gpa}
                </p>
                {item.coursework ? (
                  <p className="mt-3 text-sm leading-6 text-ink-700 dark:text-ink-300">
                    <span className="font-medium">Coursework:</span> {item.coursework.join(", ")}
                  </p>
                ) : null}
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h2 className="text-xl font-semibold">Experience</h2>
          <div className="mt-6 space-y-6">
            {experience.map((role) => (
              <div key={role.title}>
                <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
                  <h3 className="font-semibold text-ink-950 dark:text-white">{role.title}</h3>
                  <span className="text-sm text-ink-500 dark:text-ink-400">{role.timeline}</span>
                </div>
                <p className="mt-1 text-sm text-ink-600 dark:text-ink-300">{role.organization}</p>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-ink-700 dark:text-ink-300">
                  {role.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {skillGroups.map((group) => (
          <Card key={group.title}>
            <h2 className="text-lg font-semibold">{group.title}</h2>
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
        ))}
      </div>
    </Section>
  );
}
