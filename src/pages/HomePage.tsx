import { HeroSection } from "../sections/HeroSection";
import { AboutSection } from "../sections/AboutSection";
import { ContactStripSection } from "../sections/ContactStripSection";
import { ProjectsSection } from "../sections/ProjectsSection";
import { ExperienceSection } from "../sections/ExperienceSection";
import { OpenSourceSection } from "../sections/OpenSourceSection";
import { TechStackSection } from "../sections/TechStackSection";
import { WritingListSection } from "../sections/WritingListSection";
import { GitHubActivitySection } from "../sections/GitHubActivitySection";
import { HireMeNeon } from "../components/interactive/HireMeNeon";
import { FloatingBubble } from "../components/interactive/FloatingBubble";
import { MemoryFolder } from "../components/interactive/MemoryFolder";
import { ASSETS } from "../data/assets";

interface HomePageProps {
  onOpenPalette?: () => void;
}

export function HomePage({ onOpenPalette }: HomePageProps) {
  const heroFloatingElements = (
    <>
      <div className="hidden md:block">
        <MemoryFolder
          data-cursor-label="click to view memories"
          color="blue"
          size="sm"
          className="bottom-[-290%] left-[4%] z-30 rotate-[-4deg]"
        />
      </div>

      <HireMeNeon />

      <FloatingBubble
        image={ASSETS.profile.primary}
        message="Have A Good Day!"
        avatarBorderColor="border-blue-800"
        className="absolute right-[12%] top-[30%] z-30 hidden md:block"
      />
      <FloatingBubble
        image={ASSETS.profile.primary}
        message="Keep Exploring!"
        avatarBorderColor="border-blue-800"
        className="absolute left-[12%] top-[560%] z-30 hidden md:block"
      />
      <FloatingBubble
        image={ASSETS.profile.primary}
        message="Thanks For Visiting!"
        avatarBorderColor="border-blue-800"
        className="absolute left-[12%] top-[1060%] z-30 hidden md:block"
      />
      <FloatingBubble
        image={ASSETS.profile.primary}
        message="Follow On X (Twitter)"
        avatarBorderColor="border-blue-800"
        className="absolute right-[12%] top-[700%] z-30 hidden md:block"
      />
    </>
  );

  return (
    <>
      <HeroSection
        onOpenPalette={onOpenPalette}
        floatingSlot={heroFloatingElements}
      />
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
