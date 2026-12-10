import { Section } from "@/components/layout/Section";

export function About() {
  return (
    <Section id="about" className="bg-white dark:bg-ink-950">
      <div className="grid gap-5 md:grid-cols-[1fr_2fr] md:gap-12">
        <h2 className="text-3xl font-semibold text-ink-950 dark:text-white sm:text-4xl">About</h2>
        <div className="max-w-2xl space-y-4 text-base leading-7 text-ink-700 dark:text-ink-300">
          <p>
            I came to data science from business administration. I still start with a practical question:
            what decision does this analysis need to support, and can someone verify the answer?
          </p>
          <p>
            That question shows up in my work, whether I&apos;m checking historical course records
            for missing years, reconciling order payments, or helping a student explain a model result.
          </p>
        </div>
      </div>
    </Section>
  );
}
