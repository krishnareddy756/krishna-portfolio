import { ASSETS } from "./assets";
import type { ProfileData } from "../types/portfolio";

export const PROFILE: ProfileData = {
  name: "Sai Krishna Reddy",
  firstName: "Sai Krishna",
  initials: "SKR",
  url: "https://www.saikrishnareddy.dev",
  role: "Java Full Stack Developer",
  rotatingRoles: [
    "Java Full Stack Developer",
    "Specialist Programmer @ Infosys",
    "Spring Boot & React Builder",
    "AI & Backend Engineer",
  ],
  location: "Mysuru, India",
  timezone: "Asia/Kolkata",
  email: "krishnareddy1604k@gmail.com",
  phone: "+91 7569007408",
  greeting: "Hey, I'm Sai Krishna",
  tagline:
    "Java Full Stack Developer building Spring Boot and React applications, REST APIs, and AI-powered backend systems.",
  profileImages: [ASSETS.profile.primary, ASSETS.profile.secondary],
  bannerImage: ASSETS.profile.socialBanner,
  bannerImages: [
    {
      src: ASSETS.profile.socialBanner,
      alt: "Developer asleep at desk beside blue-screen monitor late at night",
      label: "Sleeping",
    },
    {
      src: ASSETS.profile.bannerCoding,
      alt: "Developer coding late at night across dual glowing monitors",
      label: "Coding",
    },
    {
      src: ASSETS.profile.bannerCoffee,
      alt: "Developer taking a midnight coffee break reviewing architecture graph",
      label: "Debugging",
    },
    {
      src: ASSETS.profile.bannerShipped,
      alt: "Developer celebrating at sunrise after a successful deployment",
      label: "Shipped",
    },
  ],
  socialBannerImage: ASSETS.profile.socialBanner,
  quote: {
    text: "The best way to predict the future is to build it.",
    author: "Peter Drucker",
  },
  about: [
    "I'm Sai Krishna Reddy, a Specialist Programmer L1 — Java Full Stack Developer Trainee at Infosys with hands-on experience building Spring Boot and React.js applications, REST APIs, and AI-powered backend features.",
    "I work across Java 21, Spring Boot, Spring AI, React.js, TypeScript, Node.js, Express.js, MySQL, MariaDB, MongoDB, and RabbitMQ, and I'm trained in microservices architecture, AWS, Docker, and CI/CD workflows.",
    "I hold a B.Tech in Computer Science from Vellore Institute of Technology, Amaravathi (CGPA: 8.68) and am certified as an AWS Certified Cloud Practitioner, MongoDB Database Administrator, Oracle OCI Generative AI Professional, and Anthropic Claude Certified Developer.",
  ],
  tldr: [
    "Specialist Programmer L1 at Infosys.",
    "Building Spring Boot, Spring AI & React apps.",
    "AWS, MongoDB, Oracle OCI & Anthropic Certified.",
    "B.Tech CS @ VIT Amaravathi (8.68 CGPA).",
  ],
  status: {
    available: true,
    availableText: "open to software engineering opportunities",
    nowLearning: "Spring AI • Microservices • System Design • AWS & Cloud Native",
    nowBuilding: "AI-powered full-stack & Spring Boot applications",
    nowListening: "focus playlists",
  },
  socials: {
    github: "https://github.com/krishnareddy756",
    twitter: "",
    linkedin: "https://www.linkedin.com/in/sai-krishna-reddy-devloper/",
    leetcode: "https://leetcode.com/u/krishnareddy_/",
    email: "mailto:krishnareddy1604k@gmail.com",
    resume:
      "https://drive.google.com/file/d/1TjFeERb0bQjEh2RzdtrKPgVG77sOQ9JF/view?usp=sharing",
    discord: "",
    medium: "",
  },
  github: {
    username: "krishnareddy756",
    contributionsLastYear: "116",
  },
  footerNote: "Built by Sai Krishna Reddy",
};
