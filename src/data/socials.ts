import { PROFILE } from "./profile";
import type {
  SocialHoverCardProfile,
  SocialKey,
  SocialLinkItem,
} from "../types/portfolio";

export const CONTACT_SOCIAL_LINKS: readonly SocialLinkItem[] = [
  { key: "github", label: "GitHub", href: PROFILE.socials.github },
  { key: "linkedin", label: "LinkedIn", href: PROFILE.socials.linkedin },
  { key: "leetcode", label: "LeetCode", href: PROFILE.socials.leetcode },
  { key: "email", label: "Mail", href: PROFILE.socials.email },
  { key: "resume", label: "Resume", href: PROFILE.socials.resume },
].filter((item): item is SocialLinkItem => Boolean(item.href));

export const SOCIAL_HOVER_PROFILES: Record<SocialKey, SocialHoverCardProfile> = {
  github: {
    key: "github",
    handle: `@${PROFILE.github.username}`,
    bio: PROFILE.tagline,
    stats: [PROFILE.role, "Open Source"],
    bannerText: "build • learn • ship",
  },
  linkedin: {
    key: "linkedin",
    pronouns: "He/Him",
    handle: "in/sai-krishna-reddy-devloper",
    bio: "Specialist Programmer L1 at Infosys building Spring Boot, Spring AI, and React full-stack applications.",
    stats: ["Software Engineering", "Open to Opportunities"],
    bannerText: "connect • build • grow",
  },
  leetcode: {
    key: "leetcode",
    handle: "u/krishnareddy_",
    bio: "Competitive programming and algorithmic problem solving with Java & Python.",
    stats: ["Data Structures", "Algorithms"],
    bannerText: "code • practice • solve",
  },
  email: {
    key: "email",
    handle: PROFILE.email,
    bio: "Feel free to reach out for software engineering opportunities, collaborations, projects, or technical discussions.",
    stats: ["Direct Contact", "Open to Opportunities"],
    bannerText: "connect • collaborate • build",
  },
  resume: {
    key: "resume",
    handle: "Curriculum Vitae",
    bio: "My resume covering my software engineering skills, projects, experience, education, and certifications.",
    stats: ["Skills", "Projects", "Experience"],
    bannerText: "skills • projects • experience",
  },
};
