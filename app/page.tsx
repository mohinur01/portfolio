import { About } from "@/components/home/About";
import { ContactCTA } from "@/components/home/ContactCTA";
import { ExperiencePreview } from "@/components/home/ExperiencePreview";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { Hero } from "@/components/home/Hero";
import { ResumeHighlights } from "@/components/home/ResumeHighlights";
import { SkillsSection } from "@/components/home/SkillsSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ResumeHighlights />
      <FeaturedProjects />
      <SkillsSection />
      <ExperiencePreview />
      <About />
      <ContactCTA />
    </>
  );
}
