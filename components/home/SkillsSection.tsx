import {
  BarChart3,
  BookOpenText,
  BrainCircuit,
  Code2,
  DatabaseZap,
  Map,
  type LucideIcon
} from "lucide-react";
import { Section } from "@/components/layout/Section";
import { Card } from "@/components/ui/Card";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { skillGroups } from "@/data/skills";
import { cn } from "@/lib/utils";

type SkillTone = "blue" | "green" | "purple" | "amber";

type SkillGroupStyle = {
  icon: LucideIcon;
  iconClassName: string;
  tileClassName: string;
  dotClassName: string;
  tones: SkillTone[];
};

const toneLegend: Array<{ label: string; className: string }> = [
  { label: "AI / Modeling", className: "bg-blue-500" },
  { label: "Research Systems", className: "bg-emerald-500" },
  { label: "Spatial / Vision", className: "bg-violet-500" },
  { label: "Tools / Workflow", className: "bg-amber-500" }
];

const toneClasses: Record<SkillTone, { tile: string; dot: string }> = {
  blue: {
    tile:
      "border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-400/25 dark:bg-blue-400/10 dark:text-blue-100",
    dot: "bg-blue-500"
  },
  green: {
    tile:
      "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-400/25 dark:bg-emerald-400/10 dark:text-emerald-100",
    dot: "bg-emerald-500"
  },
  purple: {
    tile:
      "border-violet-200 bg-violet-50 text-violet-700 dark:border-violet-400/25 dark:bg-violet-400/10 dark:text-violet-100",
    dot: "bg-violet-500"
  },
  amber: {
    tile:
      "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-400/25 dark:bg-amber-400/10 dark:text-amber-100",
    dot: "bg-amber-500"
  }
};

const groupStyles: Record<string, SkillGroupStyle> = {
  "AI & Machine Learning": {
    icon: BrainCircuit,
    iconClassName: "bg-blue-100 text-blue-700 dark:bg-blue-400/10 dark:text-blue-100",
    tileClassName: toneClasses.blue.tile,
    dotClassName: toneClasses.blue.dot,
    tones: ["blue", "purple", "green"]
  },
  "Research Data Infrastructure": {
    icon: DatabaseZap,
    iconClassName: "bg-emerald-100 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-100",
    tileClassName: toneClasses.green.tile,
    dotClassName: toneClasses.green.dot,
    tones: ["green", "blue", "amber"]
  },
  "Geospatial Analytics": {
    icon: Map,
    iconClassName: "bg-violet-100 text-violet-700 dark:bg-violet-400/10 dark:text-violet-100",
    tileClassName: toneClasses.purple.tile,
    dotClassName: toneClasses.purple.dot,
    tones: ["purple", "green", "blue"]
  },
  "Data Science & Analytics": {
    icon: BarChart3,
    iconClassName: "bg-cyan-100 text-cyan-700 dark:bg-cyan-400/10 dark:text-cyan-100",
    tileClassName:
      "border-cyan-200 bg-cyan-50 text-cyan-700 dark:border-cyan-400/25 dark:bg-cyan-400/10 dark:text-cyan-100",
    dotClassName: "bg-cyan-500",
    tones: ["blue", "green", "purple"]
  },
  "Software & Tools": {
    icon: Code2,
    iconClassName: "bg-amber-100 text-amber-700 dark:bg-amber-400/10 dark:text-amber-100",
    tileClassName: toneClasses.amber.tile,
    dotClassName: toneClasses.amber.dot,
    tones: ["amber", "blue", "green"]
  },
  "Research & Communication": {
    icon: BookOpenText,
    iconClassName: "bg-rose-100 text-rose-700 dark:bg-rose-400/10 dark:text-rose-100",
    tileClassName:
      "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-400/25 dark:bg-rose-400/10 dark:text-rose-100",
    dotClassName: "bg-rose-500",
    tones: ["green", "purple", "amber"]
  }
};

function SkillTile({
  skill,
  tone,
  fallbackClassName,
  fallbackDotClassName
}: {
  skill: string;
  tone?: SkillTone;
  fallbackClassName: string;
  fallbackDotClassName: string;
}) {
  const classes = tone ? toneClasses[tone] : null;

  return (
    <span
      className={cn(
        "inline-flex min-h-11 items-center gap-2 rounded-xl border px-3 py-2 text-sm font-semibold transition",
        classes?.tile ?? fallbackClassName
      )}
    >
      <span className={cn("h-2 w-2 rounded-full", classes?.dot ?? fallbackDotClassName)} aria-hidden />
      {skill}
    </span>
  );
}

export function SkillsSection() {
  return (
    <Section id="skills" className="bg-gradient-to-br from-white via-accent-50/40 to-ink-100/70 dark:from-ink-950 dark:via-white/[0.03] dark:to-accent-500/5">
      <div className="mx-auto max-w-3xl text-center">
        <MotionReveal>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent-700 dark:text-accent-100">
            Technical Capabilities
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-ink-950 dark:text-white sm:text-4xl">
            My Skills
          </h2>
          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-accent-600 dark:bg-accent-100" />
          <p className="mt-5 text-base leading-7 text-ink-700 dark:text-ink-300">
            Organized by the kinds of systems I build: AI models, research data
            infrastructure, geospatial analysis, and reproducible tools.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-x-5 gap-y-2">
            {toneLegend.map((item) => (
              <span key={item.label} className="inline-flex items-center gap-2 text-sm font-medium text-ink-600 dark:text-ink-300">
                <span className={cn("h-2.5 w-2.5 rounded-full", item.className)} aria-hidden />
                {item.label}
              </span>
            ))}
          </div>
        </MotionReveal>
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        {skillGroups.map((group, index) => (
          <MotionReveal key={group.title} delay={index * 0.04}>
            <Card className="flex h-full flex-col p-7 shadow-soft sm:p-8">
              <div className="flex items-start gap-4">
                {(() => {
                  const style = groupStyles[group.title] ?? groupStyles["AI & Machine Learning"];
                  const Icon = style.icon;

                  return (
                    <span
                      className={cn(
                        "flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl",
                        style.iconClassName
                      )}
                    >
                      <Icon className="h-7 w-7" aria-hidden />
                    </span>
                  );
                })()}
                <div>
                  <h3 className="text-2xl font-semibold tracking-tight text-ink-950 dark:text-white">
                    {group.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-ink-600 dark:text-ink-300">
                    {group.description}
                  </p>
                </div>
              </div>

              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {[...group.skills, ...(group.supportingSkills ?? [])].map((skill, skillIndex) => {
                  const style = groupStyles[group.title] ?? groupStyles["AI & Machine Learning"];
                  const tone = style.tones[skillIndex % style.tones.length];

                  return (
                    <SkillTile
                      key={skill}
                      skill={skill}
                      tone={tone}
                      fallbackClassName={style.tileClassName}
                      fallbackDotClassName={style.dotClassName}
                    />
                  );
                })}
              </div>
            </Card>
          </MotionReveal>
        ))}
      </div>
    </Section>
  );
}
