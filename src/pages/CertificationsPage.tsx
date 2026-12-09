import { useMemo } from "react";
import { motion } from "framer-motion";
import { Award, GraduationCap, Layers } from "lucide-react";
import { Container } from "../components/layout/Container";
import { SectionBand } from "../components/layout/SectionBand";
import { CertificationCard } from "../components/interactive/CertificationCard";
import { EducationTimeline } from "../components/interactive/EducationTimeline";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { CERTIFICATIONS } from "../data/certifications";
import { EDUCATION } from "../data/education";

export function CertificationsPage() {
  const reducedMotion = useReducedMotion();

  const domainCount = useMemo(() => {
    const domains = new Set(
      CERTIFICATIONS.map((cert) => cert.domain).filter(Boolean)
    );
    return domains.size || 3;
  }, []);

  const cgpaValue =
    EDUCATION[0]?.score.replace(/^CGPA:\s*/i, "").trim() || "8.68";

  const summaryStats = [
    {
      label: "Certifications",
      value: String(CERTIFICATIONS.length),
      sublabel: "Verified Credentials",
      icon: Award,
    },
    {
      label: "Core Domains",
      value: String(domainCount),
      sublabel: "Cloud, DB & GenAI",
      icon: Layers,
    },
    {
      label: "B.Tech CS",
      value: cgpaValue,
      sublabel: "CGPA · VIT Amaravathi",
      icon: GraduationCap,
    },
  ] as const;

  const reveal = (delay = 0) => ({
    initial: reducedMotion ? false : { opacity: 0, y: 12 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-40px" as const },
    transition: {
      duration: 0.4,
      delay: reducedMotion ? 0 : delay,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  });

  return (
    <div className="min-h-fit bg-[var(--bg)] text-[var(--fg)]">
      <SectionBand
        title="Certifications & Education"
        aside={
          <span className="hidden font-mono text-[10px] uppercase tracking-widest text-[var(--soft)] sm:inline">
            Academic &amp; Professional Credentials
          </span>
        }
      />

      <Container className="px-6 py-7 sm:px-8 sm:py-9">
        {/* Editorial Intro */}
        <motion.p
          {...reveal(0)}
          className="max-w-[64ch] text-[14.5px] leading-[1.7] text-[var(--muted)] sm:text-[15px]"
        >
          Official industry certifications across cloud infrastructure, database
          administration, and generative AI—paired with formal academic training
          in Computer Science &amp; Engineering.
        </motion.p>

        {/* Summary Metrics Strip */}
        <motion.div
          {...reveal(0.06)}
          className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3"
        >
          {summaryStats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="flex items-center gap-3.5 rounded-xl border border-[var(--line)] bg-[var(--card)] p-4"
              >
                <span
                  aria-hidden="true"
                  className="grid size-9 shrink-0 place-items-center rounded-lg border border-[var(--line)] bg-[var(--chip)] text-[var(--muted)]"
                >
                  <Icon size={16} strokeWidth={1.75} />
                </span>
                <div className="min-w-0">
                  <div className="flex items-baseline gap-2">
                    <span className="font-serif text-[26px] leading-none tracking-tight text-[var(--fg)] tabular-nums">
                      {stat.value}
                    </span>
                    <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-[var(--muted)]">
                      {stat.label}
                    </span>
                  </div>
                  <p className="mt-0.5 truncate font-mono text-[10.5px] text-[var(--soft)]">
                    {stat.sublabel}
                  </p>
                </div>
              </div>
            );
          })}
        </motion.div>

        {/* Professional Certifications */}
        <section
          className="mt-10"
          aria-labelledby="certifications-heading"
        >
          <div className="mb-4 flex items-center justify-between gap-3 border-b border-[var(--line)] pb-3">
            <div className="flex items-center gap-2">
              <Award
                className="size-4 text-[var(--fg)]"
                aria-hidden="true"
              />
              <h3
                id="certifications-heading"
                className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[var(--fg)]"
              >
                Professional Certifications
              </h3>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--soft)] tabular-nums">
              {String(CERTIFICATIONS.length).padStart(2, "0")} Total
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {CERTIFICATIONS.map((cert, index) => (
              <motion.div
                key={cert.name}
                {...reveal(0.05 * index)}
                className="h-full"
              >
                <CertificationCard cert={cert} headingLevel="h4" />
              </motion.div>
            ))}
          </div>
        </section>

        {/* Formal Education Timeline */}
        <section
          className="mt-12"
          aria-labelledby="education-heading"
        >
          <div className="mb-5 flex items-center justify-between gap-3 border-b border-[var(--line)] pb-3">
            <div className="flex items-center gap-2">
              <GraduationCap
                className="size-4 text-[var(--fg)]"
                aria-hidden="true"
              />
              <h3
                id="education-heading"
                className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[var(--fg)]"
              >
                Formal Education
              </h3>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--soft)] tabular-nums">
              {String(EDUCATION.length).padStart(2, "0")} Milestones
            </span>
          </div>

          <EducationTimeline items={EDUCATION} headingLevel="h4" />
        </section>
      </Container>
    </div>
  );
}
