import type { CertificationItem } from "../types/portfolio";

export const CERTIFICATIONS: readonly CertificationItem[] = [
  {
    name: "AWS Certified Cloud Practitioner (CCP)",
    issuer: "Amazon Web Services (AWS)",
    year: "2024",
    domain: "Cloud",
    icon: "mdi:aws",
  },
  {
    name: "MongoDB Database Administrator",
    issuer: "MongoDB University",
    year: "2024",
    domain: "Database",
    icon: "simple-icons:mongodb",
  },
  {
    name: "Oracle Cloud Infrastructure 2024 Generative AI Professional",
    issuer: "Oracle",
    year: "2024",
    domain: "Generative AI",
    icon: "simple-icons:oracle",
  },
  {
    name: "Claude Certified Developer - Foundations",
    issuer: "Anthropic",
    year: "2024",
    domain: "Generative AI",
    icon: "simple-icons:anthropic",
  },
];
