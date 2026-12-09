import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, Award, ExternalLink, GraduationCap } from "lucide-react";
import { Container } from "../components/layout/Container";
import { SectionBand } from "../components/layout/SectionBand";
import { EXPERIENCE, FREELANCE_PROJECTS } from "../data/experience";
import { CERTIFICATIONS } from "../data/certifications";
import { EDUCATION } from "../data/education";

interface ExperienceSectionProps {
  isDetailed?: boolean;
}

export function ExperienceSection({ isDetailed }: ExperienceSectionProps) {
  const { pathname } = useLocation();
  const detailed = isDetailed ?? pathname.startsWith("/experience");

  if (EXPERIENCE.length === 0) return null;

  return (
    <section id="experience">
      <SectionBand title="Experience" />
      <Container>
        {EXPERIENCE.map((item, index) => (
          <motion.div
            key={`${item.company}-${item.role}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            className={`px-6 py-6 transition-colors duration-200 hover:bg-[var(--hover)] sm:px-8 ${
              index > 0 ? "border-t border-[var(--line)]" : ""
            }`}
          >
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="flex flex-wrap items-center gap-2 text-[15.5px] font-semibold text-[var(--fg)]">
                <span>{item.role}</span>
                <span aria-hidden="true" className="text-[var(--soft)]">
                  ·
                </span>
                <span className="text-[var(--muted)]">{item.company}</span>
                {item.url && (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${item.company}`}
                    className="text-[var(--soft)] transition-colors hover:text-[var(--fg)]"
                  >
                    <ExternalLink size={14} aria-hidden="true" />
                  </a>
                )}
              </h3>
              <span className="font-mono text-[11px] text-[var(--soft)]">
                {item.period}
              </span>
            </div>

            <p className="mt-2 max-w-2xl text-[13.5px] leading-relaxed text-[var(--muted)]">
              {item.blurb}
            </p>
          </motion.div>
        ))}

        {FREELANCE_PROJECTS.length > 0 && (
          <motion.div
            id="freelance"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4 }}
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

        {detailed && CERTIFICATIONS.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4 }}
            className="border-t border-[var(--line)] px-6 py-8 sm:px-8"
          >
            <div className="mb-5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Award
                  className="h-4 w-4 text-[var(--accent)]"
                  aria-hidden="true"
                />
                <h3 className="font-mono text-xs uppercase tracking-wider text-[var(--fg)]">
                  Certifications
                </h3>
              </div>
              <Link
                to="/certifications"
                className="flex items-center gap-1 font-mono text-[11px] text-[var(--muted)] transition-colors hover:text-[var(--fg)]"
              >
                View Details
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.name}
                  className="rounded-lg border border-[var(--line)] bg-[var(--card)] p-4 transition-colors hover:border-[var(--line-active)]"
                >
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-[var(--muted)]">
                    {cert.issuer}
                  </span>
                  <h4 className="mt-1 text-[13.5px] font-medium text-[var(--fg)]">
                    {cert.name}
                  </h4>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {detailed && EDUCATION.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4 }}
            className="border-t border-[var(--line)] px-6 py-8 sm:px-8"
          >
            <div className="mb-5 flex items-center gap-2">
              <GraduationCap
                className="h-4 w-4 text-[var(--accent)]"
                aria-hidden="true"
              />
              <h3 className="font-mono text-xs uppercase tracking-wider text-[var(--fg)]">
                Education
              </h3>
            </div>

            <div className="space-y-3">
              {EDUCATION.map((edu) => (
                <div
                  key={edu.institution}
                  className="flex flex-col gap-1 rounded-lg border border-[var(--line)] bg-[var(--card)] p-4 transition-colors hover:border-[var(--line-active)] sm:flex-row sm:items-baseline sm:justify-between"
                >
                  <div>
                    <h4 className="text-[13.5px] font-medium text-[var(--fg)]">
                      {edu.institution}
                    </h4>
                    <p className="text-xs text-[var(--muted)]">{edu.degree}</p>
                  </div>
                  <div className="flex items-center gap-3 font-mono text-[11px] text-[var(--muted)]">
                    <span className="rounded border border-[var(--line)] bg-[var(--chip)] px-2 py-0.5 font-medium text-[var(--accent)]">
                      {edu.score}
                    </span>
                    <span>{edu.period}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </Container>
    </section>
  );
}
