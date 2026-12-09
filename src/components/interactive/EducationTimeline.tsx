import { motion } from "framer-motion";
import { Calendar, GraduationCap, MapPin } from "lucide-react";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import type { EducationItem } from "../../types/portfolio";

interface EducationTimelineProps {
  items: readonly EducationItem[];
  headingLevel?: "h3" | "h4";
}

export function EducationTimeline({
  items,
  headingLevel = "h4",
}: EducationTimelineProps) {
  const reducedMotion = useReducedMotion();
  const Heading = headingLevel;

  if (items.length === 0) return null;

  return (
    <ol className="relative ml-2 space-y-4 border-l border-dashed border-[var(--line)] pl-6">
      {items.map((edu, index) => {
        const isPrimary = index === 0;
        return (
          <motion.li
            key={edu.institution}
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{
              duration: 0.4,
              delay: reducedMotion ? 0 : 0.06 * index,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative"
          >
            {/* Milestone Node */}
            <span
              aria-hidden="true"
              className={`absolute -left-[29px] top-5 flex size-2.5 items-center justify-center rounded-full ring-4 ring-[var(--bg)] ${
                isPrimary
                  ? "bg-emerald-500"
                  : "border border-[var(--line-active)] bg-[var(--chip)]"
              }`}
            />

            <article className="group relative overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--card)] p-5 transition-all duration-200 hover:border-[var(--line-active)] hover:bg-[var(--hover)]">
              {isPrimary && (
                <div
                  aria-hidden="true"
                  className="bg-stripes pointer-events-none absolute right-0 top-0 h-16 w-24 opacity-20 [mask-image:radial-gradient(circle_at_top_right,black_25%,transparent_100%)]"
                />
              )}

              <div className="relative flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex items-start gap-3 min-w-0">
                  <span
                    aria-hidden="true"
                    className={`mt-0.5 hidden size-9 shrink-0 place-items-center rounded-lg border border-[var(--line)] bg-[var(--chip)] sm:grid ${
                      isPrimary ? "text-[var(--fg)]" : "text-[var(--muted)]"
                    }`}
                  >
                    <GraduationCap size={16} strokeWidth={1.75} />
                  </span>
                  <div className="min-w-0">
                    <Heading className="text-[15px] font-semibold leading-snug tracking-tight text-[var(--fg)]">
                      {edu.institution}
                    </Heading>
                    <p className="mt-1 text-[13px] leading-snug text-[var(--muted)]">
                      {edu.degree}
                    </p>
                  </div>
                </div>

                <span
                  className={`inline-flex w-fit shrink-0 items-center rounded-full border px-2.5 py-1 font-mono text-[11px] font-medium tabular-nums ${
                    isPrimary
                      ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                      : "border-[var(--line)] bg-[var(--chip)] text-[var(--fg)]"
                  }`}
                >
                  {edu.score}
                </span>
              </div>

              <div className="relative mt-3.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-[var(--line)]/60 pt-3 font-mono text-[11px] text-[var(--soft)]">
                <span className="inline-flex items-center gap-1.5 tabular-nums">
                  <Calendar className="size-3 shrink-0" aria-hidden="true" />
                  <span>{edu.period}</span>
                </span>
                {edu.location && (
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="size-3 shrink-0" aria-hidden="true" />
                    <span>{edu.location}</span>
                  </span>
                )}
              </div>
            </article>
          </motion.li>
        );
      })}
    </ol>
  );
}
