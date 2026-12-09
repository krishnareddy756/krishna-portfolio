import { useEffect, useState } from "react";

export interface ContributionCell {
  date: string;
  count: number;
  level: number;
}

export interface GitHubContributionsState {
  cells: (ContributionCell | null)[];
  total: number;
  longestStreak: number;
  activeDays: number;
  busiestDay: number;
  live: boolean;
  isLoading: boolean;
  error: boolean;
}

interface ContributionEntry {
  date: string;
  count: number;
  level: number;
}

interface ContributionsApiResponse {
  total?: {
    lastYear?: number;
  };
  contributions?: ContributionEntry[];
}

function computeStats(entries: readonly ContributionCell[]): {
  longestStreak: number;
  activeDays: number;
  busiestDay: number;
  sumTotal: number;
} {
  let longestStreak = 0;
  let currentStreak = 0;
  let activeDays = 0;
  let busiestDay = 0;
  let sumTotal = 0;

  for (const item of entries) {
    sumTotal += item.count;
    if (item.count > busiestDay) {
      busiestDay = item.count;
    }
    if (item.count > 0) {
      activeDays += 1;
      currentStreak += 1;
      if (currentStreak > longestStreak) {
        longestStreak = currentStreak;
      }
    } else {
      currentStreak = 0;
    }
  }

  return { longestStreak, activeDays, busiestDay, sumTotal };
}

function buildFallbackContributions(username: string): {
  cells: (ContributionCell | null)[];
  total: number;
  longestStreak: number;
  activeDays: number;
  busiestDay: number;
} {
  let hash = 5381;
  for (let i = 0; i < username.length; i += 1) {
    hash = ((hash * 33) ^ username.charCodeAt(i)) >>> 0;
  }

  let seed = hash || 1;
  const entries: ContributionCell[] = [];
  const today = new Date();
  const totalDays = 365;

  for (let i = totalDays - 1; i >= 0; i -= 1) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const isoDate = d.toISOString().slice(0, 10);

    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const bucket = seed % 100;
    const level =
      bucket < 46 ? 0 : bucket < 68 ? 1 : bucket < 84 ? 2 : bucket < 94 ? 3 : 4;

    let count = 0;
    if (level === 1) count = 1 + (seed % 2);
    else if (level === 2) count = 3 + (seed % 3);
    else if (level === 3) count = 6 + (seed % 4);
    else if (level === 4) count = 10 + (seed % 8);

    entries.push({ date: isoDate, count, level });
  }

  const firstDay = new Date(`${entries[0].date}T00:00:00`).getDay();
  const leadingPad = Number.isNaN(firstDay)
    ? []
    : Array<null>(firstDay).fill(null);

  const stats = computeStats(entries);
  return {
    cells: [...leadingPad, ...entries],
    total: stats.sumTotal,
    longestStreak: stats.longestStreak,
    activeDays: stats.activeDays,
    busiestDay: stats.busiestDay,
  };
}

export function useGitHubContributions(
  username: string
): GitHubContributionsState {
  const [state, setState] = useState<GitHubContributionsState>(() => {
    const fallback = buildFallbackContributions(username);
    return {
      cells: fallback.cells,
      total: fallback.total,
      longestStreak: fallback.longestStreak,
      activeDays: fallback.activeDays,
      busiestDay: fallback.busiestDay,
      live: false,
      isLoading: true,
      error: false,
    };
  });

  useEffect(() => {
    let cancelled = false;
    const controller = new AbortController();

    async function load() {
      try {
        const response = await fetch(
          `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(
            username
          )}?y=last`,
          { signal: controller.signal }
        );
        if (!response.ok) {
          throw new Error(`GitHub contributions HTTP ${response.status}`);
        }
        const json: ContributionsApiResponse = await response.json();
        const contributions = json.contributions;
        if (!Array.isArray(contributions) || contributions.length === 0) {
          throw new Error("Empty contribution payload");
        }

        const normalized: ContributionCell[] = contributions.map((item) => {
          const count = typeof item.count === "number" ? Math.max(0, item.count) : 0;
          const level =
            typeof item.level === "number"
              ? Math.max(0, Math.min(4, item.level))
              : count === 0
                ? 0
                : Math.min(4, Math.ceil(count / 3));
          return {
            date: String(item.date ?? ""),
            count,
            level,
          };
        });

        const firstDay = new Date(`${normalized[0].date}T00:00:00`).getDay();
        const leadingPad = Number.isNaN(firstDay)
          ? []
          : Array<null>(firstDay).fill(null);

        const stats = computeStats(normalized);
        const total =
          typeof json.total?.lastYear === "number"
            ? json.total.lastYear
            : stats.sumTotal;

        if (!cancelled) {
          setState({
            cells: [...leadingPad, ...normalized],
            total,
            longestStreak: stats.longestStreak,
            activeDays: stats.activeDays,
            busiestDay: stats.busiestDay,
            live: true,
            isLoading: false,
            error: false,
          });
        }
      } catch {
        if (!cancelled) {
          setState((prev) => ({
            ...prev,
            live: false,
            isLoading: false,
            error: true,
          }));
        }
      }
    }

    void load();

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [username]);

  return state;
}
