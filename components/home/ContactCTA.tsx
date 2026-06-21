import { Github, Linkedin, Mail, MapPin } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Section } from "@/components/layout/Section";
import { siteConfig } from "@/data/siteConfig";

export function ContactCTA({ standalone = false }: { standalone?: boolean }) {
  const HeadingTag = standalone ? "h1" : "h2";

  return (
    <Section id="contact" className={standalone ? "pt-28" : undefined}>
      <div className="rounded-lg border border-ink-200 bg-ink-950 p-8 text-white dark:border-white/10 dark:bg-white/[0.04] sm:p-10">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent-100">
              Contact
            </p>
            <HeadingTag className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
              Let&apos;s connect about data science, ML, AI, research, or software roles.
            </HeadingTag>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-ink-200">
              I&apos;m interested in opportunities where I can work with real-world data,
              build reproducible systems, and turn complex information into useful
              insights.
            </p>
          </div>
          <div className="space-y-3">
            <ButtonLink href={`mailto:${siteConfig.email}`} variant="secondary" className="w-full justify-start border-white/15 bg-white/10 text-white hover:bg-white/15">
              <Mail className="h-4 w-4" aria-hidden />
              {siteConfig.email}
            </ButtonLink>
            <ButtonLink href={siteConfig.socials.linkedin} variant="secondary" target="_blank" rel="noopener noreferrer" className="w-full justify-start border-white/15 bg-white/10 text-white hover:bg-white/15">
              <Linkedin className="h-4 w-4" aria-hidden />
              LinkedIn
            </ButtonLink>
            <ButtonLink href={siteConfig.socials.github} variant="secondary" target="_blank" rel="noopener noreferrer" className="w-full justify-start border-white/15 bg-white/10 text-white hover:bg-white/15">
              <Github className="h-4 w-4" aria-hidden />
              GitHub
            </ButtonLink>
            <div className="flex items-center gap-2 rounded-md border border-white/15 bg-white/10 px-4 py-3 text-sm text-ink-200">
              <MapPin className="h-4 w-4" aria-hidden />
              {siteConfig.location}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
