import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  Building2,
  Calendar,
  ExternalLink,
  GraduationCap,
  MapPin,
} from "lucide-react";
import { Container } from "../components/layout/Container";
import { SectionBand } from "../components/layout/SectionBand";
import { CertificationCard } from "../components/interactive/CertificationCard";
import { EducationTimeline } from "../components/interactive/EducationTimeline";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { EXPERIENCE, FREELANCE_PROJECTS } from "../data/experience";
import { CERTIFICATIONS } from "../data/certifications";
import { EDUCATION } from "../data/education";

interface ExperienceSectionProps {
  isDetailed?: boolean;
}

export function ExperienceSection({ isDetailed }: ExperienceSectionProps) {
  const { pathname } = useLocation();
  const reducedMotion = useReducedMotion();
  const detailed = isDetailed ?? pathname.startsWith("/experience");

  if (EXPERIENCE.length === 0) return null;

  const reveal = (delay = 0) => ({
    initial: reducedMotion ? false : { opacity: 0, y: 14 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-40px" as const },
    transition: {
      duration: 0.42,
      delay: reducedMotion ? 0 : delay,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  });

  return (
    <section id="experience" aria-label="Experience">
      <SectionBand
        title="Experience"
        aside={
          detailed ? (
            <span className="hidden font-mono text-[10px] uppercase tracking-widest text-[var(--soft)] sm:inline">
              Career &amp; Education
            </span>
          ) : (
            <Link
              to="/experience"
              className="group inline-flex items-center gap-1 font-mono text-[10.5px] text-[var(--muted)] transition-colors hover:text-[var(--fg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--fg)]"
            >
              <span>Full Timeline</span>
              <ArrowUpRight
                className="size-3 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          )
        }
      />

      <Container>
        {/* Work Experience Timeline */}
        <div className="px-6 py-7 sm:px-8 sm:py-8">
          <ol className="relative ml-2 space-y-5 border-l border-dashed border-[var(--line)] pl-6">
            {EXPERIENCE.map((item, index) => (
              <motion.li
                key={`${item.company}-${item.role}`}
                {...reveal(0.06 * index)}
                className="relative"
              >
                {/* Timeline Node */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[29px] top-6 flex size-2.5 items-center justify-center rounded-full ring-4 ring-[var(--bg)]"
                >
                  {item.current ? (
                    <>
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                      <span className="relative inline-flex size-2.5 rounded-full bg-emerald-500" />
                    </>
                  ) : (
                    <span className="inline-flex size-2.5 rounded-full border border-[var(--line-active)] bg-[var(--chip)]" />
                  )}
                </span>

                <article className="group relative overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--card)] p-5 transition-all duration-200 hover:border-[var(--line-active)] hover:bg-[var(--hover)] sm:p-6">
                  {item.current && (
                    <div
                      aria-hidden="true"
                      className="bg-stripes pointer-events-none absolute right-0 top-0 h-20 w-28 opacity-20 [mask-image:radial-gradient(circle_at_top_right,black_25%,transparent_100%)]"
                    />
                  )}

                  {/* Role Header */}
                  <div className="relative flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex items-start gap-3.5 min-w-0">
                      <span
                        aria-hidden="true"
                        className="mt-0.5 hidden size-10 shrink-0 place-items-center rounded-xl border border-[var(--line)] bg-[var(--chip)] text-[var(--fg)] sm:grid"
                      >
                        <Building2 size={18} strokeWidth={1.75} />
                      </span>

                      <div className="min-w-0">
                        <h3 className="text-[15.5px] font-semibold leading-snug tracking-tight text-[var(--fg)] sm:text-[16.5px]">
                          {item.role}
                        </h3>

                        <div className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1">
                          {item.url ? (
                            <a
                              href={item.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`Visit ${item.company}`}
                              className="inline-flex items-center gap-1 text-[13.5px] font-medium text-[var(--fg)]/90 underline decoration-[var(--line-active)] underline-offset-4 transition-colors hover:decoration-[var(--fg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--fg)]"
                            >
                              <span>{item.company}</span>
                              <ExternalLink
                                size={12}
                                aria-hidden="true"
                                className="text-[var(--soft)]"
                              />
                            </a>
                          ) : (
                            <span className="text-[13.5px] font-medium text-[var(--fg)]/90">
                              {item.company}
                            </span>
                          )}

                          {item.employmentType && (
                            <>
                              <span
                                aria-hidden="true"
                                className="text-[var(--soft)]"
                              >
                                ·
                              </span>
                              <span className="font-mono text-[11px] text-[var(--muted)]">
                                {item.employmentType}
                              </span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>

                    {item.current && (
                      <span className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                        <span
                          aria-hidden="true"
                          className="size-1.5 rounded-full bg-emerald-500"
                        />
                        Current
                      </span>
                    )}
                  </div>

                  {/* Period & Location Metadata */}
                  <div className="relative mt-3.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-[11px] text-[var(--soft)]">
                    <span className="inline-flex items-center gap-1.5 tabular-nums">
                      <Calendar
                        className="size-3 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item.period}</span>
                    </span>
                    {item.location && (
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin
                          className="size-3 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{item.location}</span>
                      </span>
                    )}
                  </div>

                  {/* Key Responsibilities / Highlights */}
                  {item.highlights && item.highlights.length > 0 ? (
                    <ul className="relative mt-4 max-w-[66ch] space-y-2.5 border-t border-[var(--line)]/60 pt-4 text-[13.5px] leading-[1.68] text-[var(--muted)]">
                      {item.highlights.map((point) => (
                        <li key={point} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 size-1.5 shrink-0 rounded-full bg-[var(--soft)]"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="relative mt-4 max-w-[66ch] border-t border-[var(--line)]/60 pt-4 text-[13.5px] leading-[1.7] text-[var(--muted)]">
                      {item.blurb}
                    </p>
                  )}

                  {/* Tech Stack Chips */}
                  {item.technologies && item.technologies.length > 0 && (
                    <div className="relative mt-4 flex flex-wrap gap-1.5 border-t border-[var(--line)]/60 pt-3.5">
                      {item.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-[var(--line)]/70 bg-[var(--chip)] px-2 py-0.5 font-mono text-[10.5px] text-[var(--muted)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </article>
              </motion.li>
            ))}
          </ol>
        </div>

        {FREELANCE_PROJECTS.length > 0 && (
          <motion.div
            id="freelance"
            {...reveal(0.05)}
            className="border-t border-[var(--line)] px-6 py-7 sm:px-8"
          >
            <div className="mb-5">
              <h3 className="font-serif text-[20px] font-normal tracking-wide text-[var(--fg)] sm:text-[22px]">
                Selected Freelance Work
              </h3>
              <p className="mt-1 text-[13px] leading-relaxed text-[var(--muted)]">
                Real-world products and systems built for clients and external
                engagements.
              </p>
            </div>

            <div
              className={
                detailed
                  ? "flex flex-col gap-5 sm:gap-6"
                  : "grid grid-cols-1 items-start gap-4 sm:gap-5 md:grid-cols-2"
              }
            >
              {FREELANCE_PROJECTS.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-[var(--line)] bg-[var(--card)] p-5 transition-all duration-300 hover:border-[var(--soft)] hover:shadow-md sm:p-6"
                >
                  <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline sm:gap-4">
                    <h4 className="text-[16.5px] font-semibold tracking-wide text-[var(--fg)] sm:text-[17.5px]">
                      {item.title}
                    </h4>
                    <span className="shrink-0 font-mono text-xs text-[var(--soft)]">
                      {item.category}
                    </span>
                  </div>
                  <p className="mt-2.5 text-[13px] leading-relaxed text-[var(--muted)]">
                    {item.description}
                  </p>
                  {item.overview && (
                    <p className="mt-2 text-[13px] leading-relaxed text-[var(--muted)]">
                      {item.overview}
                    </p>
                  )}
                  {item.deliverables && item.deliverables.length > 0 && (
                    <div className="mt-3.5">
                      <span className="mb-2 block font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[var(--soft)]">
                        Key Responsibilities &amp; Deliverables
                      </span>
                      <ul className="grid grid-cols-1 gap-x-6 gap-y-1.5 text-[12.5px] text-[var(--muted)] sm:grid-cols-2">
                        {item.deliverables.map((entry) => (
                          <li key={entry} className="flex items-start gap-2">
                            <span
                              aria-hidden="true"
                              className="mt-1 leading-none text-[var(--soft)]"
                            >
                              •
                            </span>
                            <span>{entry}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {item.technologies && item.technologies.length > 0 && (
                    <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[var(--line)]/50 pt-3.5">
                      {item.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded border border-[var(--line)]/30 bg-[var(--chip)] px-2 py-0.5 font-mono text-[10.5px] text-[var(--muted)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Education Timeline (shown on /experience) */}
        {detailed && EDUCATION.length > 0 && (
          <div className="border-t border-[var(--line)] px-6 py-8 sm:px-8">
            <div className="mb-5 flex items-center justify-between gap-3 border-b border-[var(--line)] pb-3">
              <div className="flex items-center gap-2">
                <GraduationCap
                  className="size-4 text-[var(--fg)]"
                  aria-hidden="true"
                />
                <h3 className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[var(--fg)]">
                  Education
                </h3>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--soft)] tabular-nums">
                {String(EDUCATION.length).padStart(2, "0")} Milestones
              </span>
            </div>

            <EducationTimeline items={EDUCATION} headingLevel="h4" />
          </div>
        )}

        {/* Certifications (shown on /experience) */}
        {detailed && CERTIFICATIONS.length > 0 && (
          <motion.div
            {...reveal(0.05)}
            className="border-t border-[var(--line)] px-6 py-8 sm:px-8"
          >
            <div className="mb-5 flex items-center justify-between gap-3 border-b border-[var(--line)] pb-3">
              <div className="flex items-center gap-2">
                <Award
                  className="size-4 text-[var(--fg)]"
                  aria-hidden="true"
                />
                <h3 className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[var(--fg)]">
                  Certifications
                </h3>
              </div>
              <Link
                to="/certifications"
                className="group inline-flex items-center gap-1 font-mono text-[11px] text-[var(--muted)] transition-colors hover:text-[var(--fg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--fg)]"
              >
                <span>View Details</span>
                <ArrowUpRight
                  className="size-3 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>

            <div className="grid gap-3.5 sm:grid-cols-2">
              {CERTIFICATIONS.map((cert) => (
                <CertificationCard
                  key={cert.name}
                  cert={cert}
                  headingLevel="h4"
                  compact
                />
              ))}
            </div>
          </motion.div>
        )}
      </Container>
    </section>
  );
}
