import { motion } from "framer-motion";
import { ArrowUpRight, Check, GitMerge } from "lucide-react";
import { Container } from "../components/layout/Container";
import { SectionBand } from "../components/layout/SectionBand";
import { GitHubBrandIcon } from "../components/icons/BrandIcons";
import { OPEN_SOURCE_CONTRIBUTIONS } from "../data/experience";
import { PROFILE } from "../data/profile";

export function OpenSourceSection() {
  if (OPEN_SOURCE_CONTRIBUTIONS.length === 0) return null;

  return (
    <section id="opensource">
      <SectionBand
        title="Open Source"
        aside={
          <a
            href={PROFILE.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group/header flex items-center gap-1.5 font-mono text-[11px] text-[var(--soft)] transition-colors hover:text-[var(--fg)]"
          >
            <GitHubBrandIcon className="size-3.5" />
            <span className="hidden sm:inline">
              {OPEN_SOURCE_CONTRIBUTIONS.length} Merged PRs
            </span>
            <ArrowUpRight
              aria-hidden="true"
              className="size-3 text-[var(--soft)] transition-transform group-hover/header:-translate-y-0.5 group-hover/header:translate-x-0.5"
            />
          </a>
        }
      />

      <Container>
        <div className="divide-y divide-[var(--line)]">
          {OPEN_SOURCE_CONTRIBUTIONS.map((item, index) => (
            <motion.a
              key={item.url}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: index * 0.06 }}
              className="group block px-6 py-5 outline-none transition-colors duration-200 hover:bg-[var(--hover)] sm:px-8"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2 font-mono text-[11.5px]">
                  <span className="flex items-center gap-1.5 font-semibold text-[var(--fg)]">
                    <GitMerge
                      className="size-3.5 shrink-0 text-purple-400"
                      aria-hidden="true"
                    />
                    {item.repo}
                  </span>
                  <span className="text-[var(--soft)]">#{item.prNumber}</span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-purple-500/20 bg-purple-500/10 px-2 py-0.5 text-[10px] font-medium text-purple-400">
                    <Check className="size-2.5" aria-hidden="true" />
                    {item.status}
                  </span>
                </div>

                <div className="flex shrink-0 items-center gap-1 font-mono text-[11px] text-[var(--soft)] transition-colors group-hover:text-[var(--fg)]">
                  <span className="hidden sm:inline">View PR</span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-3.5 text-[var(--soft)] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--fg)]"
                  />
                </div>
              </div>

              <h3 className="mt-2 text-[15.5px] font-semibold leading-snug tracking-tight text-[var(--fg)] transition-colors group-hover:text-[var(--soft)] sm:text-[16.5px]">
                {item.title}
              </h3>

              <p className="mt-1.5 max-w-2xl text-[13px] leading-relaxed text-[var(--muted)]">
                {item.description}
              </p>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {item.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-[var(--line)]/40 bg-[var(--chip)] px-2 py-0.5 font-mono text-[10.5px] text-[var(--muted)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.a>
          ))}
        </div>
      </Container>
    </section>
  );
}
