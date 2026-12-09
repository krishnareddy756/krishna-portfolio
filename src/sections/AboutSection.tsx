import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  Briefcase,
  GraduationCap,
  Layers,
  Terminal,
} from "lucide-react";
import { Container } from "../components/layout/Container";
import { SectionBand } from "../components/layout/SectionBand";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { PROFILE } from "../data/profile";
import { PROJECTS } from "../data/projects";
import { CERTIFICATIONS } from "../data/certifications";
import { EDUCATION } from "../data/education";

export function AboutSection() {
  const reducedMotion = useReducedMotion();

  const [leadParagraph, ...bodyParagraphs] = PROFILE.about;
  const cgpaValue =
    EDUCATION[0]?.score.replace(/^CGPA:\s*/i, "").trim() || "8.68";

  const metrics = [
    {
      label: "Current Role",
      value: "SP L1",
      sublabel: "Infosys",
      to: "/experience",
      icon: Briefcase,
      ariaLabel: "View experience: Specialist Programmer L1 at Infosys",
    },
    {
      label: "B.Tech CS",
      value: cgpaValue,
      sublabel: "CGPA · VIT",
      to: "/certifications",
      icon: GraduationCap,
      ariaLabel: `View education: B.Tech CS at VIT with ${cgpaValue} CGPA`,
    },
    {
      label: "Certified",
      value: `${CERTIFICATIONS.length}×`,
      sublabel: "Cloud, DB & AI",
      to: "/certifications",
      icon: Award,
      ariaLabel: `View ${CERTIFICATIONS.length} certifications`,
    },
    {
      label: "Projects",
      value: `${PROJECTS.length}`,
      sublabel: "Shipped Builds",
      to: "/projects",
      icon: Layers,
      ariaLabel: `View all ${PROJECTS.length} projects`,
    },
  ] as const;

  const reveal = (delay = 0) => ({
    initial: reducedMotion ? false : { opacity: 0, y: 12 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-40px" as const },
    transition: {
      duration: 0.42,
      delay: reducedMotion ? 0 : delay,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  });

  return (
    <section id="about" aria-label="About">
      <SectionBand
        title="About"
        aside={
          <span className="hidden font-mono text-[10px] uppercase tracking-widest text-[var(--soft)] sm:inline">
            {PROFILE.location}
          </span>
        }
      />

      <Container className="px-6 py-8 sm:px-8 sm:py-9">
        {/* Editorial Prose Narrative */}
        <div className="max-w-[66ch] space-y-4">
          {leadParagraph && (
            <motion.p
              {...reveal(0)}
              className="text-[15.5px] leading-[1.7] text-[var(--fg)] sm:text-[16px]"
            >
              {leadParagraph}
            </motion.p>
          )}

          {bodyParagraphs.map((paragraph, index) => (
            <motion.p
              key={paragraph}
              {...reveal(0.06 * (index + 1))}
              className="text-[14.5px] leading-[1.75] text-[var(--muted)]"
            >
              {paragraph}
            </motion.p>
          ))}
        </div>

        {/* Structured Bento Grid: Metrics Strip + Developer Snapshot */}
        <div className="mt-7 space-y-3">
          {/* Quick Highlight Metrics Strip */}
          <motion.div
            {...reveal(0.18)}
            className="grid grid-cols-2 gap-3 sm:grid-cols-4"
          >
            {metrics.map((metric) => {
              const Icon = metric.icon;
              return (
                <Link
                  key={metric.label}
                  to={metric.to}
                  aria-label={metric.ariaLabel}
                  className="group relative flex flex-col justify-between rounded-xl border border-[var(--line)] bg-[var(--card)] p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--line-active)] hover:bg-[var(--hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--fg)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex size-7 items-center justify-center rounded-lg border border-[var(--line)] bg-[var(--chip)] text-[var(--muted)] transition-colors duration-200 group-hover:text-[var(--fg)]">
                      <Icon size={13.5} strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <ArrowUpRight
                      size={13}
                      aria-hidden="true"
                      className="text-[var(--soft)] opacity-60 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--fg)] group-hover:opacity-100 sm:opacity-0"
                    />
                  </div>

                  <div className="mt-4">
                    <p className="font-serif text-[26px] leading-none tracking-tight text-[var(--fg)] tabular-nums">
                      {metric.value}
                    </p>
                    <p className="mt-1.5 font-mono text-[10px] font-medium uppercase tracking-wider text-[var(--muted)]">
                      {metric.label}
                    </p>
                    <p className="mt-0.5 font-mono text-[10.5px] text-[var(--soft)]">
                      {metric.sublabel}
                    </p>
                  </div>
                </Link>
              );
            })}
          </motion.div>

          {/* Developer Snapshot Card */}
          <motion.div
            {...reveal(0.24)}
            className="overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--card)]"
          >
            <div className="flex items-center justify-between gap-3 border-b border-[var(--line)] bg-[var(--chip)]/60 px-4 py-2.5 sm:px-5">
              <h3 className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-widest text-[var(--fg)]">
                <Terminal
                  size={12.5}
                  className="text-[var(--muted)]"
                  aria-hidden="true"
                />
                <span>Developer Snapshot</span>
              </h3>
              <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--soft)] tabular-nums">
                TL;DR · {String(PROFILE.tldr.length).padStart(2, "0")}
              </span>
            </div>

            <ul className="grid grid-cols-1 gap-2.5 p-4 sm:grid-cols-2 sm:p-5">
              {PROFILE.tldr.map((item, index) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-lg border border-[var(--line)]/70 bg-[var(--bg)]/50 px-3.5 py-3 transition-colors duration-200 hover:border-[var(--line-active)]"
                >
                  <span className="mt-0.5 flex shrink-0 items-center gap-1.5 font-mono text-[10px] text-[var(--soft)] tabular-nums">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-emerald-500"
                    />
                    <span>{String(index + 1).padStart(2, "0")}</span>
                  </span>
                  <span className="text-[13px] leading-snug text-[var(--fg)]/90">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
