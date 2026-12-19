import HomeSection from "@/components/sections/HomeSection";
import LayeredTextSection from "@/components/sections/LayeredTextSection";
import ActivitySection from "@/components/sections/ActivitySection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import SkillsSection from "@/components/sections/SkillsSection";
import EducationSection from "@/components/sections/EducationSection";
import ContactSection from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <>
      <HomeSection />
      <ProjectsSection />
      <ExperienceSection />
      <SkillsSection />
      <EducationSection />
      <LayeredTextSection />
      <ActivitySection />
      <ContactSection />
    </>
  );
}
