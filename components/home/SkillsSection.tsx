import { BrainCircuit, ChartNoAxesColumn, DatabaseZap, FileSpreadsheet } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { skillGroups } from "@/data/skills";

const styles = [
  { icon: FileSpreadsheet, tone: "text-blue-700 dark:text-blue-200" },
  { icon: ChartNoAxesColumn, tone: "text-amber-800 dark:text-amber-200" },
  { icon: DatabaseZap, tone: "text-emerald-700 dark:text-emerald-200" },
  { icon: BrainCircuit, tone: "text-violet-700 dark:text-violet-200" }
];

export function SkillsSection() {
  return (
    <Section id="skills">
      <h2 className="text-3xl font-semibold text-ink-950 dark:text-white sm:text-4xl">Skills</h2>
      <div className="mt-7 grid gap-x-10 sm:grid-cols-2">
        {skillGroups.map((group, index) => {
          const { icon: Icon, tone } = styles[index];

          return (
            <div key={group.title} className="flex items-start gap-3 border-t border-ink-200 py-5 dark:border-white/15">
              <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${tone}`} aria-hidden />
              <div>
                <h3 className={`font-semibold ${tone}`}>{group.title}</h3>
                <p className="mt-2 text-sm leading-6 text-ink-700 dark:text-ink-300">{group.skills.join(" · ")}</p>
              </div>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
