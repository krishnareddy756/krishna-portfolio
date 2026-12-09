import {
  Award,
  Calendar,
  CircleCheck,
  GraduationCap,
  MapPin,
} from "lucide-react";
import { Container } from "../components/layout/Container";
import { SectionBand } from "../components/layout/SectionBand";
import { CERTIFICATIONS } from "../data/certifications";
import { EDUCATION } from "../data/education";

export function CertificationsPage() {
  return (
    <div className="min-h-fit bg-[var(--bg)] text-[var(--fg)]">
      <SectionBand
        title="Certifications & Education"
        aside={
          <span className="font-mono text-[10px] text-[var(--muted)]">
            ACADEMIC &amp; PROFESSIONAL CREDENTIALS
          </span>
        }
      />

      <Container className="px-6 py-6 sm:px-8 sm:py-8">
        <p className="mb-8 text-sm leading-relaxed text-[var(--muted)]">
          Official industry certifications, cloud accreditations, and formal
          academic background in Computer Science &amp; Engineering.
        </p>

        {/* Professional Certifications */}
        <section className="mb-12" aria-labelledby="certifications-heading">
          <div className="mb-4 flex items-center gap-2">
            <Award
              className="h-4 w-4 text-[var(--accent)]"
              aria-hidden="true"
            />
            <h2
              id="certifications-heading"
              className="font-mono text-xs uppercase tracking-wider text-[var(--fg)]"
            >
              Professional Certifications
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {CERTIFICATIONS.map((cert) => (
              <article
                key={cert.name}
                className="group relative rounded-lg border border-[var(--line)] bg-[var(--card)] p-4 transition-all duration-200 hover:border-[var(--line-active)] hover:shadow-sm"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-1.5 text-[var(--accent)]">
                      <CircleCheck
                        className="h-3.5 w-3.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--muted)]">
                        {cert.issuer}
                      </span>
                    </div>
                    <h3 className="text-sm font-medium text-[var(--fg)] transition-colors group-hover:text-[var(--accent)]">
                      {cert.name}
                    </h3>
                  </div>

                  {cert.year && (
                    <span className="shrink-0 rounded border border-[var(--line)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--muted)]">
                      {cert.year}
                    </span>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Formal Education */}
        <section aria-labelledby="education-heading">
          <div className="mb-4 flex items-center gap-2">
            <GraduationCap
              className="h-4 w-4 text-[var(--accent)]"
              aria-hidden="true"
            />
            <h2
              id="education-heading"
              className="font-mono text-xs uppercase tracking-wider text-[var(--fg)]"
            >
              Formal Education
            </h2>
          </div>

          <div className="space-y-4">
            {EDUCATION.map((edu) => (
              <article
                key={edu.institution}
                className="rounded-lg border border-[var(--line)] bg-[var(--card)] p-5 transition-all duration-200 hover:border-[var(--line-active)]"
              >
                <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                  <div>
                    <h3 className="text-sm font-semibold text-[var(--fg)]">
                      {edu.institution}
                    </h3>
                    <p className="mt-0.5 text-xs text-[var(--muted)]">
                      {edu.degree}
                    </p>
                  </div>

                  <div className="flex items-center gap-3 font-mono text-[11px] text-[var(--muted)]">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" aria-hidden="true" />
                      {edu.period}
                    </span>
                    {edu.location && (
                      <span className="hidden items-center gap-1 sm:flex">
                        <MapPin className="h-3 w-3" aria-hidden="true" />
                        {edu.location}
                      </span>
                    )}
                  </div>
                </div>

                <div className="mt-3 flex items-center gap-2">
                  <span className="inline-block rounded border border-[var(--line)] bg-[var(--chip)] px-2 py-0.5 font-mono text-[11px] font-medium text-[var(--accent)]">
                    {edu.score}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>
      </Container>
    </div>
  );
}
