import type {
  ExperienceItem,
  FreelanceProject,
  OpenSourceContribution,
} from "../types/portfolio";

export const EXPERIENCE: readonly ExperienceItem[] = [
  {
    company: "Infosys",
    role: "Specialist Programmer L1 — Java Full Stack Developer Trainee",
    period: "Jun 2026 – Present",
    location: "Mysuru, India",
    employmentType: "Full-time",
    current: true,
    blurb:
      "Building full-stack applications with Spring Boot and React.js using layered architecture and REST APIs. Adding LLM-powered backend features to Spring Boot applications using Spring AI and implementing asynchronous messaging and event-based integration with RabbitMQ. Integrating frontend and backend modules, resolving application issues, and utilizing Docker, AWS, Git, and GitHub across deployment exercises and collaborative Agile workflows.",
    highlights: [
      "Building full-stack applications with Spring Boot and React.js using layered architecture and REST APIs.",
      "Adding LLM-powered backend features to Spring Boot applications using Spring AI and implementing asynchronous messaging and event-based integration with RabbitMQ.",
      "Integrating frontend and backend modules, resolving application issues, and utilizing Docker, AWS, Git, and GitHub across deployment exercises and collaborative Agile workflows.",
    ],
    technologies: [
      "Java 21",
      "Spring Boot",
      "Spring AI",
      "React.js",
      "REST APIs",
      "RabbitMQ",
      "Docker",
      "AWS",
      "Git",
    ],
    url: "https://www.infosys.com/",
  },
];

export const FREELANCE_PROJECTS: readonly FreelanceProject[] = [];

export const OPEN_SOURCE_CONTRIBUTIONS: readonly OpenSourceContribution[] = [];
