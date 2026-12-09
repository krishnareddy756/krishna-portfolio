import { BookOpen, ExternalLink } from "lucide-react";
import { Container } from "../components/layout/Container";
import { Reveal } from "../components/motion/Reveal";
import { MediumBrandIcon } from "../components/icons/BrandIcons";
import { WritingListSection } from "../sections/WritingListSection";
import { WRITING } from "../data/writing";
import { PROFILE } from "../data/profile";

export function WritingPage() {
  const hasMediumUrl = Boolean(PROFILE.socials.medium.trim());

  return (
    <div className="min-h-screen">
      {/* Editorial Hero */}
      <Container className="border-b border-[var(--line)] px-6 pb-12 pt-14 sm:px-8">
        <Reveal>
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-400">
            03 / Articles &amp; Insights
          </span>
          <h1 className="mt-2 font-serif text-4xl font-normal text-[var(--fg)] sm:text-6xl">
            Writing &amp; Thoughts
          </h1>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-[var(--muted)]">
            Technical write-ups, architecture breakdowns, system design
            insights, and lessons learned while engineering software.
          </p>
        </Reveal>
      </Container>

      {/* Articles List or Empty State */}
      {WRITING.length > 0 ? (
        <WritingListSection />
      ) : (
        <Container className="border-b border-[var(--line)] px-6 py-12 sm:px-8">
          <Reveal delay={0.1}>
            <div className="rounded-2xl border border-[var(--line)] bg-[var(--card)] p-8 text-center">
              <BookOpen
                size={32}
                className="mx-auto mb-3 text-[var(--soft)]"
                aria-hidden="true"
              />
              <h2 className="font-serif text-2xl text-[var(--fg)]">
                Articles Coming Soon
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-[var(--muted)]">
                Currently drafting deep-dive articles on WebSocket state
                engines, local-first browser IDE architectures, and PostgreSQL
                performance tuning.
              </p>
            </div>
          </Reveal>
        </Container>
      )}

      {/* Medium CTA */}
      <Container className="border-t border-[var(--line)] px-6 py-12 sm:px-8">
        <Reveal delay={0.2}>
          <div className="flex flex-col items-center justify-between gap-6 rounded-2xl border border-[var(--line)] bg-[var(--card)] p-8 sm:flex-row">
            <div className="flex items-center gap-4">
              <div className="rounded-2xl border border-[var(--line)] bg-[var(--chip)] p-3 text-[var(--fg)]">
                <MediumBrandIcon className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-[var(--fg)]">
                  Follow on Medium
                </h3>
                <p className="text-sm text-[var(--muted)]">
                  Read longer-form engineering essays and technical guides.
                </p>
              </div>
            </div>

            {hasMediumUrl ? (
              <a
                href={PROFILE.socials.medium}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-[var(--line)] bg-[var(--fg)] px-5 py-2.5 text-sm font-semibold text-[var(--bg)] transition-colors hover:bg-[var(--muted)]"
              >
                Medium Profile
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            ) : (
              <button
                type="button"
                disabled
                aria-disabled="true"
                className="inline-flex shrink-0 cursor-not-allowed items-center gap-2 rounded-lg border border-[var(--line)] bg-[var(--chip)] px-5 py-2.5 text-sm font-semibold text-[var(--muted)] opacity-75"
              >
                Medium Profile
              </button>
            )}
          </div>
        </Reveal>
      </Container>
    </div>
  );
}

export default WritingPage;
