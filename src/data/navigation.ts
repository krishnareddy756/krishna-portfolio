import type { NavItem, SideRailItem } from "../types/portfolio";

export const PRIMARY_NAV_ITEMS: readonly NavItem[] = [
  { label: "Home", path: "/" },
  { label: "Projects", path: "/projects" },
  { label: "Certifications", path: "/certifications" },
  { label: "Experience", path: "/experience" },
  { label: "Contact", path: "/contact" },
];

export const HOME_SIDE_RAIL_ITEMS: readonly SideRailItem[] = [
  { id: "about", label: "About", icon: "user" },
  { id: "contact", label: "Contact", icon: "mail" },
  { id: "projects", label: "Projects", icon: "folder" },
  { id: "experience", label: "Experience", icon: "briefcase" },
  { id: "skills", label: "Skills", icon: "wrench" },
  { id: "github", label: "GitHub", icon: "github" },
];

export const KNOWN_ROUTES: readonly string[] = [
  "/",
  "/projects",
  "/experience",
  "/contact",
  "/writing",
  "/certifications",
  "/experiments",
  "/experiments/memory-box",
  "/experiments/vending-machine",
];
