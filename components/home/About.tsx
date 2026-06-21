import { Section } from "@/components/layout/Section";
import { MotionReveal } from "@/components/ui/MotionReveal";

export function About() {
  return (
    <Section id="about" className="bg-ink-50 dark:bg-white/[0.03]">
      <MotionReveal>
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent-700 dark:text-accent-100">
              About
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-ink-950 dark:text-white sm:text-4xl">
              I like the part where messy information becomes useful.
            </h2>
          </div>
          <div className="space-y-5 text-lg leading-8 text-ink-700 dark:text-ink-300">
            <p>
              I&apos;m a data science graduate student at Colorado School of Mines with a
              background in Business Administration and Marketing. That combination shapes
              how I approach technical work: I care about building models and pipelines,
              but also about making data understandable and connected to real decisions.
            </p>
            <p>
              My current work focuses on data science, geospatial analysis, machine
              learning, and research software. As a research assistant, I build Python
              workflows to discover, process, and extract information from historical
              course catalogs using web scraping, OCR, information extraction, validation,
              and dataset development.
            </p>
            <p>
              I&apos;m interested in roles where I can use data science, machine learning,
              AI, and software engineering to solve real problems, support better
              decision-making, and build systems that make complex data easier to use.
            </p>
          </div>
        </div>
      </MotionReveal>
    </Section>
  );
}
