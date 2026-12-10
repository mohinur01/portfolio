import { ArrowRight, Download, Mail, Sparkles } from "lucide-react";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { Section } from "@/components/layout/Section";
import { siteConfig } from "@/data/siteConfig";

export function Hero() {
  return (
    <Section className="pb-12 pt-20 sm:pt-24 lg:pb-16">
      <div className="grid items-center gap-8 md:grid-cols-[minmax(0,1fr)_auto] lg:gap-16">
        <MotionReveal>
          <p className="inline-flex items-center gap-2 rounded-full border border-accent-100 bg-accent-50 px-3 py-1 text-sm font-semibold text-accent-700 dark:border-accent-500/20 dark:bg-accent-500/10 dark:text-accent-100">
            <Sparkles className="h-4 w-4" aria-hidden />
            Data Science · Research · Reporting
          </p>
          <h1 className="mt-8 max-w-4xl text-6xl font-semibold leading-[0.95] tracking-tight text-accent-700 dark:text-accent-100 sm:text-7xl lg:text-8xl">
            Hello I am Nur
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-ink-700 dark:text-ink-300 sm:text-lg">
            I&apos;m an MS Data Science student at Colorado School of Mines. I build data pipelines
            and reports that help people check the numbers and see what needs attention.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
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

        <div className="relative h-28 w-28 overflow-hidden rounded-full border-4 border-accent-100 bg-ink-100 dark:border-accent-500/30 dark:bg-white/10 md:h-40 md:w-40 lg:h-56 lg:w-56">
          <Image
            src="/images/profile/nur-profile.jpg"
            alt="Portrait of Nur Yusufjanova"
            fill
            priority
            sizes="(min-width: 1024px) 224px, (min-width: 768px) 160px, 112px"
            className="object-cover object-center"
          />
        </div>
      </div>
    </Section>
  );
}
