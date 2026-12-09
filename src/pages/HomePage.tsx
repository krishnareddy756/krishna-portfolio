import { HeroSection } from "../sections/HeroSection";
import { AboutSection } from "../sections/AboutSection";
import { ContactStripSection } from "../sections/ContactStripSection";
import { ProjectsSection } from "../sections/ProjectsSection";
import { ExperienceSection } from "../sections/ExperienceSection";
import { OpenSourceSection } from "../sections/OpenSourceSection";
import { TechStackSection } from "../sections/TechStackSection";
import { WritingListSection } from "../sections/WritingListSection";
import { GitHubActivitySection } from "../sections/GitHubActivitySection";

interface HomePageProps {
  onOpenPalette?: () => void;
}

export function HomePage({ onOpenPalette }: HomePageProps) {
  return (
    <>
      <HeroSection onOpenPalette={onOpenPalette} />
      <AboutSection />
      <ContactStripSection />
      <ProjectsSection isSearchable={false} limit={4} />
      <ExperienceSection isDetailed={false} />
      <OpenSourceSection />
      <TechStackSection />
      <WritingListSection limit={4} />
      <GitHubActivitySection />
    </>
  );
}
