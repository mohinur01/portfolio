import { Database, GraduationCap, Map, Workflow } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { MotionReveal } from "@/components/ui/MotionReveal";

const highlights = [
  {
    icon: GraduationCap,
    title: "MS Data Science",
    text: "Colorado School of Mines, GPA 3.9, expected May 2027."
  },
  {
    icon: Database,
    title: "Research Data Pipelines",
    text: "OCR, web scraping, validation, and dataset development for historical records."
  },
  {
    icon: Map,
    title: "Geospatial Analytics",
    text: "GeoPandas, QGIS, raster processing, spatial joins, and suitability modeling."
  },
  {
    icon: Workflow,
    title: "ML + Reproducibility",
    text: "Python, SQL, model evaluation, technical documentation, and Git workflows."
  }
];

export function ResumeHighlights() {
  return (
    <Section className="py-8">
      <MotionReveal>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {highlights.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-lg border border-ink-200 bg-white/95 p-5 shadow-sm dark:border-white/10 dark:bg-white/[0.045]"
              >
                <Icon className="h-5 w-5 text-accent-700 dark:text-accent-100" aria-hidden />
                <h2 className="mt-4 text-base font-semibold text-ink-950 dark:text-white">{item.title}</h2>
                <p className="mt-2 text-sm leading-6 text-ink-600 dark:text-ink-300">{item.text}</p>
              </div>
            );
          })}
        </div>
      </MotionReveal>
    </Section>
  );
}
