export type Theme = "dark" | "light";

export interface ThemeOrigin {
  x: number;
  y: number;
}

export interface NavItem {
  label: string;
  path: string;
}

export interface SideRailItem {
  id: string;
  label: string;
  icon: "user" | "mail" | "folder" | "briefcase" | "wrench" | "github";
}

export type ProjectCategory = "All" | "Fullstack" | "Backend" | "AIML" | "DevOps";

export interface ProjectLinks {
  live?: string;
  source?: string;
}

export interface Project {
  title: string;
  blurb: string;
  story: string;
  stack: readonly string[];
  year: string;
  links: ProjectLinks;
  featured?: boolean;
  status?: string;
  image?: string;
  categories: readonly Exclude<ProjectCategory, "All">[];
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  blurb: string;
  url?: string;
  location?: string;
  employmentType?: string;
  current?: boolean;
  highlights?: readonly string[];
  technologies?: readonly string[];
}

export interface FreelanceProject {
  title: string;
  category: string;
  description: string;
  overview?: string;
  deliverables?: readonly string[];
  technologies?: readonly string[];
}

export interface OpenSourceContribution {
  repo: string;
  prNumber: number;
  status: string;
  title: string;
  description: string;
  url: string;
  technologies: readonly string[];
}

export type SkillTab =
  | "All"
  | "Languages"
  | "Frontend"
  | "Backend"
  | "Databases"
  | "DevOps & Cloud"
  | "AI";

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  score: string;
  location?: string;
}

export type CertificationDomain = "Cloud" | "Database" | "Generative AI";

export interface CertificationItem {
  name: string;
  issuer: string;
  year?: string;
  domain?: CertificationDomain;
  icon?: string;
  url?: string;
}

export interface WritingEntry {
  title: string;
  summary: string;
  date: string;
  readingTime?: string;
  url: string;
}

export interface ExperimentItem {
  title: string;
  description: string;
  category: string;
  image: string;
  href: string;
}

export interface MemoryItem {
  id: string;
  caption: string;
  image: string;
  audio: string;
  px: number;
  py: number;
  width: number;
  height: number;
}

export interface FolderCardItem {
  id: number;
  image: string;
  title: string;
  date: string;
}

export interface QuoteItem {
  text: string;
  author: string;
}

export type SocialKey = "github" | "linkedin" | "leetcode" | "email" | "resume";

export interface SocialLinkItem {
  key: SocialKey;
  label: string;
  href: string;
}

export interface SocialHoverCardProfile {
  key: SocialKey;
  handle: string;
  pronouns?: string;
  bio: string;
  stats: readonly string[];
  bannerText: string;
}

export interface BannerSlide {
  src: string;
  alt: string;
  label: string;
}

export interface ProfileData {
  name: string;
  firstName: string;
  initials: string;
  url: string;
  role: string;
  rotatingRoles: readonly string[];
  location: string;
  timezone: string;
  email: string;
  phone: string;
  greeting: string;
  tagline: string;
  profileImages: readonly string[];
  bannerImage: string;
  bannerImages: readonly BannerSlide[];
  socialBannerImage: string;
  quote: QuoteItem;
  about: readonly string[];
  tldr: readonly string[];
  status: {
    available: boolean;
    availableText: string;
    nowLearning: string;
    nowBuilding: string;
    nowListening: string;
  };
  socials: {
    github: string;
    twitter: string;
    linkedin: string;
    leetcode: string;
    email: string;
    resume: string;
    discord: string;
    medium: string;
  };
  github: {
    username: string;
    contributionsLastYear: string;
  };
  footerNote: string;
}
