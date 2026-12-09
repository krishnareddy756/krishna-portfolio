import { useMemo } from "react";
import { ExternalLink } from "lucide-react";
import { Container } from "../components/layout/Container";
import { SectionBand } from "../components/layout/SectionBand";
import { useGitHubContributions } from "../hooks/useGitHubContributions";
import { PROFILE } from "../data/profile";

const LEVEL_OPACITIES = [0.07, 0.25, 0.45, 0.7, 1] as const;
const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

export function GitHubActivitySection() {
  const { cells, total, live, isLoading } = useGitHubContributions(
    PROFILE.github.username
  );

  const rollingMonths = useMemo(() => {
    const startMonth = (new Date().getMonth() + 1) % 12;
    return Array.from({ length: 12 }, (_, idx) => MONTHS[(startMonth + idx) % 12]);
  }, []);

  return (
    <section id="github">
      <SectionBand
        title="GitHub Activity"
        aside={
          <a
            href={PROFILE.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 font-mono text-[11px] text-[var(--muted)] transition-colors hover:text-[var(--fg)]"
          >
            <span>@{PROFILE.github.username}</span>
            <ExternalLink size={12} aria-hidden="true" />
          </a>
        }
      />

      <Container className="px-6 py-6 sm:px-8">
        <div className="overflow-x-auto pb-2">
          <div className="min-w-[640px]">
            <div className="mb-1.5 flex justify-between pr-8 font-mono text-[10px] text-[var(--soft)]">
              {rollingMonths.map((month, idx) => (
                <span key={`${month}-${idx}`}>{month}</span>
              ))}
            </div>

            <div
              role="img"
              aria-label={
                live
                  ? `GitHub contribution heatmap showing ${total} contributions in the last year`
                  : `GitHub contribution heatmap showing ${PROFILE.github.contributionsLastYear} commits in the last year`
              }
              className={`grid grid-flow-col grid-rows-7 gap-[3px] ${
                isLoading ? "animate-pulse" : ""
              }`}
            >
              {cells.map((level, index) =>
                level === null ? (
                  <span key={`pad-${index}`} className="size-[10px]" />
                ) : (
                  <span
                    key={`cell-${index}`}
                    className="size-[10px] rounded-[2px] bg-[var(--fg)] transition-transform duration-150 hover:scale-125"
                    style={{
                      opacity: LEVEL_OPACITIES[level] ?? LEVEL_OPACITIES[0],
                    }}
                  />
                )
              )}
            </div>

            <div className="mt-2.5 flex items-center justify-between font-mono text-[11px] text-[var(--muted)]">
              <span>
                {isLoading
                  ? "Loading GitHub contributions..."
                  : live
                    ? `${total.toLocaleString()} contributions in the last year`
                    : `${PROFILE.github.contributionsLastYear} commits in the last year`}
              </span>

              <span className="flex items-center gap-1.5" aria-hidden="true">
                <span>Less</span>
                {LEVEL_OPACITIES.map((opacity, idx) => (
                  <span
                    key={idx}
                    className="size-[10px] rounded-[2px] bg-[var(--fg)]"
                    style={{ opacity }}
                  />
                ))}
                <span>More</span>
              </span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
