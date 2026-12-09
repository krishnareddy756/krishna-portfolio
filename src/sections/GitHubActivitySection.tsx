import { useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Container } from "../components/layout/Container";
import { SectionBand } from "../components/layout/SectionBand";
import {
  useGitHubContributions,
  type ContributionCell,
} from "../hooks/useGitHubContributions";
import { PROFILE } from "../data/profile";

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

const LEVEL_STYLES: Record<number, string> = {
  0: "bg-[var(--chip)] border border-[var(--line)] text-transparent",
  1: "bg-blue-200 text-blue-950 dark:bg-[#12335c] dark:text-sky-100",
  2: "bg-blue-400 text-white dark:bg-[#185399] dark:text-white",
  3: "bg-blue-600 text-white dark:bg-[#1e74db] dark:text-white",
  4: "bg-blue-700 text-white dark:bg-[#389bff] dark:text-white dark:shadow-[0_0_8px_rgba(56,155,255,0.4)]",
};

function formatDateLabel(isoDate: string): string {
  if (!isoDate) return "";
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(parsed);
}

function OctocatOutlineIcon({ className = "size-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function PixelCatIcon({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="currentColor"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      {/* Ears */}
      <rect x="4" y="1" width="2" height="2" />
      <rect x="10" y="1" width="2" height="2" />
      {/* Head */}
      <rect x="4" y="3" width="8" height="4" />
      {/* Eyes cut out */}
      <rect x="5" y="4" width="1" height="1" fill="var(--bg)" />
      <rect x="10" y="4" width="1" height="1" fill="var(--bg)" />
      {/* Whiskers / nose */}
      <rect x="7" y="5" width="2" height="1" fill="var(--bg)" />
      {/* Body */}
      <rect x="5" y="7" width="6" height="5" />
      {/* Tail */}
      <rect x="11" y="9" width="2" height="1" />
      <rect x="13" y="7" width="1" height="3" />
      {/* Paws */}
      <rect x="4" y="12" width="3" height="2" />
      <rect x="9" y="12" width="3" height="2" />
      <rect x="3" y="13" width="1" height="1" />
      <rect x="12" y="13" width="1" height="1" />
    </svg>
  );
}

export function GitHubActivitySection() {
  const {
    cells,
    total,
    longestStreak,
    activeDays,
    busiestDay,
    live,
    isLoading,
  } = useGitHubContributions(PROFILE.github.username);

  const [hoveredCell, setHoveredCell] = useState<ContributionCell | null>(null);

  const monthMarkers = useMemo(() => {
    const totalWeeks = Math.ceil(cells.length / 7);
    if (totalWeeks === 0) return [];

    const markers: { label: string; col: number }[] = [];
    let lastMonth = -1;

    for (let week = 0; week < totalWeeks; week += 1) {
      let firstCell: ContributionCell | null = null;
      for (let day = 0; day < 7; day += 1) {
        const candidate = cells[week * 7 + day];
        if (candidate) {
          firstCell = candidate;
          break;
        }
      }
      if (!firstCell?.date) continue;

      const parsed = new Date(`${firstCell.date}T00:00:00`);
      if (Number.isNaN(parsed.getTime())) continue;
      const month = parsed.getMonth();

      if (month !== lastMonth) {
        // Avoid colliding labels on partial first/last week
        if (
          markers.length === 0 ||
          week - markers[markers.length - 1].col >= 3
        ) {
          markers.push({ label: MONTHS[month], col: week });
        }
        lastMonth = month;
      }
    }

    return markers;
  }, [cells]);

  const totalWeeks = Math.max(1, Math.ceil(cells.length / 7));

  return (
    <section id="github">
      <SectionBand
        title="GitHub Activity"
        aside={
          <a
            href={PROFILE.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-1 font-mono text-[11px] font-medium text-[var(--muted)] transition-colors hover:text-[var(--fg)]"
          >
            <span>View Profile</span>
            <ArrowUpRight
              className="size-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
        }
      />

      <Container className="px-6 py-6 sm:px-8">
        {/* Custom Editorial Sub-header */}
        <div>
          <div className="flex items-center gap-2.5 text-[var(--fg)]">
            <OctocatOutlineIcon className="size-6 shrink-0" />
            <h3 className="font-serif text-[26px] italic leading-none tracking-wide sm:text-[30px]">
              Github Activity
            </h3>
          </div>
          <p className="mt-1.5 text-[13px] text-[var(--muted)]">
            <span className="font-semibold text-[var(--fg)]">
              {PROFILE.github.username}
            </span>
            &apos;s proof of progress
          </p>
        </div>

        {/* 4-Column GitHub Metrics Strip */}
        <div className="mt-6 grid grid-cols-2 border-y border-[var(--line)] sm:grid-cols-4 sm:divide-x sm:divide-[var(--line)]">
          <div className="border-b border-r border-[var(--line)] py-4 pr-4 sm:border-b-0 sm:border-r-0">
            <p className="text-[11px] text-[var(--muted)]">Longest streak</p>
            <p className="mt-2 flex items-baseline gap-1.5">
              <span className="font-mono text-2xl font-bold tracking-tight text-[var(--fg)]">
                {longestStreak}
              </span>
              <span className="text-[11px] text-[var(--soft)]">days</span>
            </p>
          </div>

          <div className="flex items-center justify-between border-b border-[var(--line)] py-4 pl-4 sm:border-b-0 sm:px-4">
            <div>
              <p className="text-[11px] text-[var(--muted)]">Active days</p>
              <p className="mt-2 font-mono text-2xl font-bold tracking-tight text-[var(--fg)]">
                {activeDays}
              </p>
            </div>
            <PixelCatIcon className="h-7 w-7 shrink-0 text-[var(--fg)] opacity-90" />
          </div>

          <div className="border-r border-[var(--line)] py-4 pr-4 sm:border-r-0 sm:px-4">
            <p className="text-[11px] text-[var(--muted)]">Busiest day</p>
            <p className="mt-2 font-mono text-2xl font-bold tracking-tight text-[var(--fg)]">
              {busiestDay}
            </p>
          </div>

          <div className="py-4 pl-4">
            <p className="text-[11px] text-[var(--muted)]">
              Total contributions
            </p>
            <p className="mt-2 font-mono text-2xl font-bold tracking-tight text-[var(--fg)]">
              {total.toLocaleString()}
            </p>
          </div>
        </div>

        {/* Blue Circular Numbered Contribution Heatmap */}
        <div className="mt-6 overflow-x-auto pb-2">
          <div className="min-w-[690px]">
            <div className="relative mb-2 h-4 font-mono text-[10px] text-[var(--soft)]">
              {monthMarkers.map((marker) => (
                <span
                  key={`${marker.label}-${marker.col}`}
                  style={{ left: `${(marker.col / totalWeeks) * 100}%` }}
                  className="absolute top-0"
                >
                  {marker.label}
                </span>
              ))}
            </div>

            <div
              role="img"
              aria-label={`GitHub contribution heatmap for ${PROFILE.github.username} showing ${total} contributions in the last year`}
              className="grid grid-flow-col grid-rows-7 gap-[3px]"
            >
              {cells.map((cell, index) => {
                if (cell === null) {
                  return <span key={`pad-${index}`} className="size-[13px]" />;
                }

                const isActive = cell.count > 0;
                const displayCount =
                  cell.count > 99 ? "99+" : isActive ? String(cell.count) : "";
                const tooltipText = isActive
                  ? `${cell.count} contribution${
                      cell.count === 1 ? "" : "s"
                    } on ${formatDateLabel(cell.date)}`
                  : `No contributions on ${formatDateLabel(cell.date)}`;

                return (
                  <button
                    key={`cell-${cell.date}-${index}`}
                    type="button"
                    title={tooltipText}
                    aria-label={tooltipText}
                    onMouseEnter={() => setHoveredCell(cell)}
                    onMouseLeave={() =>
                      setHoveredCell((prev) =>
                        prev?.date === cell.date ? null : prev
                      )
                    }
                    onFocus={() => setHoveredCell(cell)}
                    onBlur={() =>
                      setHoveredCell((prev) =>
                        prev?.date === cell.date ? null : prev
                      )
                    }
                    className={`flex size-[13px] cursor-default items-center justify-center rounded-full font-mono text-[6.5px] font-bold leading-none tabular-nums transition-transform duration-150 hover:z-10 hover:scale-125 focus-visible:z-10 focus-visible:scale-125 ${
                      LEVEL_STYLES[cell.level] ?? LEVEL_STYLES[0]
                    }`}
                  >
                    {displayCount}
                  </button>
                );
              })}
            </div>

            {/* Footer status / interactive hover readout + blue circle legend */}
            <div className="mt-3 flex items-center justify-between gap-4 font-mono text-[11px] text-[var(--muted)]">
              <span aria-live="polite" className="truncate">
                {hoveredCell
                  ? hoveredCell.count > 0
                    ? `${hoveredCell.count} contribution${
                        hoveredCell.count === 1 ? "" : "s"
                      } on ${formatDateLabel(hoveredCell.date)}`
                    : `No contributions on ${formatDateLabel(hoveredCell.date)}`
                  : isLoading
                    ? `${total.toLocaleString()} contributions in the last year (syncing...)`
                    : live
                      ? `${total.toLocaleString()} contributions in the last year`
                      : `${total.toLocaleString()} contributions in the last year (verified snapshot)`}
              </span>

              <span
                className="flex shrink-0 items-center gap-1.5"
                aria-hidden="true"
              >
                <span>Less</span>
                {[0, 1, 2, 3, 4].map((lvl) => (
                  <span
                    key={lvl}
                    className={`size-[10px] rounded-full ${LEVEL_STYLES[lvl]}`}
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
