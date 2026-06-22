import { ArrowRight, Download, Mail, Sparkles } from "lucide-react";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { Section } from "@/components/layout/Section";
import { siteConfig } from "@/data/siteConfig";

const narrativeCapabilities = [
  "MS Data Science",
  "Research Assistant",
  "Graduate TA"
];

const profileTags = [
  "Python",
  "OCR",
  "GIS",
  "Computer Vision",
  "ML",
  "Data Pipelines"
];

export function Hero() {
  return (
    <Section className="pb-14 pt-24 sm:pt-28 lg:pb-20 lg:pt-32">
      <div className="grid gap-12 lg:grid-cols-[1.06fr_0.94fr] lg:items-center">
        <MotionReveal>
          <p className="inline-flex items-center gap-2 rounded-full border border-accent-100 bg-accent-50 px-3 py-1 text-sm font-semibold text-accent-700 dark:border-accent-500/20 dark:bg-accent-500/10 dark:text-accent-100">
            <Sparkles className="h-4 w-4" aria-hidden />
            Data Science · AI Systems · Research Infrastructure
          </p>
          <h1 className="mt-8 max-w-4xl text-6xl font-semibold leading-[0.95] tracking-tight text-accent-700 dark:text-accent-100 sm:text-7xl lg:text-8xl">
            Hello I am Nur
          </h1>
          <h2 className="mt-7 max-w-3xl text-3xl font-semibold leading-tight tracking-tight text-ink-950 dark:text-white sm:text-4xl">
            AI systems builder
            <span className="block text-accent-700 dark:text-accent-100">
              & research data engineer
            </span>
          </h2>
          <p className="mt-6 max-w-xl text-base font-medium leading-7 text-ink-600 dark:text-ink-300 sm:text-lg">
            OCR pipelines · geospatial decision tools · computer vision workflows · applied AI
          </p>
          <p className="mt-4 text-sm font-medium text-ink-500 dark:text-ink-400">
            Colorado School of Mines
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <ButtonLink
              href="/#projects"
              variant="primary"
              className="bg-accent-700 hover:bg-accent-600 dark:bg-accent-100 dark:text-ink-950 dark:hover:bg-accent-200"
            >
              View my work
              <ArrowRight className="h-4 w-4" aria-hidden />
            </ButtonLink>
            <ButtonLink href={siteConfig.resumeUrl} download variant="ghost">
              <Download className="h-4 w-4" aria-hidden />
              Resume
            </ButtonLink>
            <ButtonLink href={`mailto:${siteConfig.email}`} variant="ghost">
              <Mail className="h-4 w-4" aria-hidden />
              Contact
            </ButtonLink>
          </div>
        </MotionReveal>

        <MotionReveal delay={0.1}>
          <aside
            className="mx-auto w-full max-w-lg rounded-2xl border border-ink-200 bg-white/90 p-6 shadow-soft dark:border-white/10 dark:bg-white/[0.045] sm:p-8"
            aria-label="Profile summary"
          >
            <div className="flex justify-center">
              <div className="relative h-36 w-36 overflow-hidden rounded-full border-4 border-accent-100 bg-ink-100 shadow-sm dark:border-accent-500/30 dark:bg-white/10">
                <Image
                  src="/images/profile/nur-profile.jpg"
                  alt="Portrait of Nur Yusufjanova"
                  fill
                  priority
                  sizes="144px"
                  className="object-cover object-center"
                />
              </div>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-3">
              {narrativeCapabilities.map((item) => (
                <div
                  key={item}
                  className="rounded-lg border border-ink-200 bg-ink-50 px-3 py-4 text-center dark:border-white/10 dark:bg-white/[0.04]"
                >
                  <p className="text-sm font-semibold leading-5 text-ink-950 dark:text-white">
                    {item}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap justify-center gap-2">
              {profileTags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-ink-200 bg-white px-3 py-1 text-xs font-semibold text-ink-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-ink-300"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-10 text-center">
              <p className="text-xl font-semibold tracking-tight text-ink-950 dark:text-white">
                Building research systems
              </p>
              <p className="mt-2 text-sm font-medium text-ink-500 dark:text-ink-400">
                AI · Geospatial · Computer Vision
              </p>
            </div>
          </aside>
        </MotionReveal>
      </div>
    </Section>
  );
}
