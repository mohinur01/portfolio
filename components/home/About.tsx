import { BookOpenText, Compass, DatabaseZap } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { MotionReveal } from "@/components/ui/MotionReveal";

const workingStyle = [
  {
    icon: DatabaseZap,
    title: "Messy data first",
    text: "I like projects where the hard part is turning inconsistent records into something reliable."
  },
  {
    icon: Compass,
    title: "Decision-focused",
    text: "I care about analysis that helps people compare options, ask better questions, and act."
  },
  {
    icon: BookOpenText,
    title: "Research-minded",
    text: "I document assumptions, edge cases, and workflow choices so the work can be reused."
  }
];

export function About() {
  return (
    <Section id="about" className="bg-white dark:bg-ink-950">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <MotionReveal>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent-700 dark:text-accent-100">
              About
            </p>
            <h2 className="mt-4 max-w-xl text-3xl font-semibold tracking-tight text-ink-950 dark:text-white sm:text-4xl">
              I like the part where messy information becomes useful.
            </h2>
            <div className="mt-5 h-1 w-16 rounded-full bg-accent-600 dark:bg-accent-100" />
          </div>
        </MotionReveal>

        <MotionReveal delay={0.05}>
          <div className="border-l border-ink-200 pl-6 dark:border-white/10 sm:pl-8">
            <div className="space-y-5 text-lg leading-8 text-ink-700 dark:text-ink-300">
              <p className="text-2xl font-semibold leading-9 tracking-tight text-ink-950 dark:text-white">
                I&apos;m a data science graduate student at Colorado School of Mines
                with a business background and a growing focus on research data
                infrastructure.
              </p>
              <p>
                I care about building models and pipelines, but also about making data
                understandable and connected to real decisions. That is why many of my
                projects combine technical workflows with maps, validation,
                documentation, and decision-support outputs.
              </p>
              <p>
                As a research assistant, I build Python workflows to discover, process,
                and extract information from historical course catalogs using web
                scraping, OCR, information extraction, validation, and dataset
                development.
              </p>
            </div>

            <div className="mt-10 grid gap-6 border-y border-ink-200 py-7 dark:border-white/10 md:grid-cols-3">
              {workingStyle.map((item) => {
                const Icon = item.icon;

                return (
                  <div key={item.title}>
                    <Icon className="h-5 w-5 text-accent-700 dark:text-accent-100" aria-hidden />
                    <h3 className="mt-4 text-base font-semibold text-ink-950 dark:text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-ink-600 dark:text-ink-300">
                      {item.text}
                    </p>
                  </div>
                );
              })}
            </div>

            <p className="mt-7 max-w-3xl text-base leading-7 text-ink-700 dark:text-ink-300">
              I&apos;m interested in roles where I can use data science, machine
              learning, AI, and software engineering to solve real problems, support
              better decision-making, and build systems that make complex data easier
              to use.
            </p>
          </div>
        </MotionReveal>
      </div>
    </Section>
  );
}
