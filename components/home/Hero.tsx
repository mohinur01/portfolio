import { ArrowRight, Download, Mail, Sparkles } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { Section } from "@/components/layout/Section";
import { siteConfig } from "@/data/siteConfig";

const proofItems = [
  { label: "Education", value: "MS Data Science, GPA 3.9" },
  { label: "Current role", value: "Research Assistant in AI & Data Mining" },
  { label: "Core systems", value: "AI, GIS, OCR, computer vision, data pipelines" }
];

const roleTargets = [
  "Research Infrastructure",
  "Geospatial Analytics",
  "Computer Vision",
  "Data Mining & OCR",
  "AI Systems",
  "Machine Learning"
];

export function Hero() {
  return (
    <Section className="pt-28 sm:pt-32">
      <div className="grid gap-10 lg:grid-cols-[1.12fr_0.88fr] lg:items-center">
        <MotionReveal>
          <p className="inline-flex items-center gap-2 rounded-full border border-accent-100 bg-accent-50 px-3 py-1 text-sm font-semibold text-accent-700 dark:border-accent-500/20 dark:bg-accent-500/10 dark:text-accent-100">
            <Sparkles className="h-4 w-4" aria-hidden />
            Data Science · AI Systems · Research Infrastructure
          </p>
          <h1 className="mt-5 max-w-4xl text-4xl font-semibold tracking-tight text-ink-950 dark:text-white sm:text-6xl lg:text-7xl">
            Building AI systems, research data infrastructure, geospatial analytics, and information extraction pipelines.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-ink-700 dark:text-ink-300 sm:text-lg">
            I&apos;m Mohinur Yusufjanova, a Master&apos;s student in Data Science at Colorado
            School of Mines. I work with messy real-world data across research, energy,
            geospatial analysis, computer vision, OCR, and machine learning to build
            reproducible workflows for analysis and decision-making.
          </p>
          <div className="mt-6 flex flex-wrap gap-2" aria-label="Target roles">
            {roleTargets.map((role) => (
              <span
                key={role}
                className="rounded-full border border-ink-200 bg-white/80 px-3 py-1 text-sm font-medium text-ink-700 dark:border-white/10 dark:bg-white/5 dark:text-ink-200"
              >
                {role}
              </span>
            ))}
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/#projects" variant="primary">
              View Projects
              <ArrowRight className="h-4 w-4" aria-hidden />
            </ButtonLink>
            <ButtonLink href={siteConfig.resumeUrl} download>
              <Download className="h-4 w-4" aria-hidden />
              Download Resume
            </ButtonLink>
            <ButtonLink href={`mailto:${siteConfig.email}`} variant="ghost">
              <Mail className="h-4 w-4" aria-hidden />
              Contact
            </ButtonLink>
          </div>
        </MotionReveal>

        <MotionReveal delay={0.1}>
          <aside className="rounded-lg border border-ink-200 bg-white/90 p-5 shadow-soft dark:border-white/10 dark:bg-white/[0.045] sm:p-6" aria-label="Recruiter snapshot">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent-700 dark:text-accent-100">
              Recruiter snapshot
            </p>
            <div className="mt-5 space-y-3">
              {proofItems.map((item) => (
                <div
                  key={item.label}
                  className="rounded-md border border-ink-200 bg-ink-50 p-4 dark:border-white/10 dark:bg-ink-950/60"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-500 dark:text-ink-400">
                    {item.label}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-ink-900 dark:text-white">{item.value}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 border-t border-ink-200 pt-5 dark:border-white/10">
              <p className="text-sm font-semibold text-ink-950 dark:text-white">Current focus</p>
              <p className="mt-2 text-sm leading-6 text-ink-600 dark:text-ink-300">
                Currently building OCR and data mining workflows for historical university
                course catalogs, plus portfolio case studies in geospatial analytics,
                computer vision, AI systems, and applied machine learning.
              </p>
            </div>
          </aside>
        </MotionReveal>
      </div>
    </Section>
  );
}
