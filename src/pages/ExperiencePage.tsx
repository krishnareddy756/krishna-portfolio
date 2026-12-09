import { ExperienceSection } from "../sections/ExperienceSection";
import { OpenSourceSection } from "../sections/OpenSourceSection";

export function ExperiencePage() {
  return (
    <>
      <ExperienceSection isDetailed />
      <OpenSourceSection />
    </>
  );
}
