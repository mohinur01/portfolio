import { About } from "@/components/home/About";
import { ContactCTA } from "@/components/home/ContactCTA";
import { EducationSection } from "@/components/home/EducationSection";
import { ExperiencePreview } from "@/components/home/ExperiencePreview";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { Hero } from "@/components/home/Hero";
import { SkillsSection } from "@/components/home/SkillsSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedProjects />
      <SkillsSection />
      <EducationSection />
      <ExperiencePreview />
      <About />
      <ContactCTA />
    </>
  );
}
