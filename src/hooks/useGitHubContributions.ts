import { useEffect, useState } from "react";
import {
  GITHUB_SNAPSHOT_ENTRIES,
  GITHUB_SNAPSHOT_TOTAL,
  GITHUB_SNAPSHOT_USERNAME,
} from "../data/githubSnapshot";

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

function buildStateFromEntries(
  entries: readonly ContributionCell[],
  reportedTotal?: number
): Omit<GitHubContributionsState, "live" | "isLoading" | "error"> {
  if (entries.length === 0) {
    return {
      cells: [],
      total: 0,
      longestStreak: 0,
      activeDays: 0,
      busiestDay: 0,
    };
  }

  const firstDay = new Date(`${entries[0].date}T00:00:00`).getDay();
  const leadingPad = Number.isNaN(firstDay)
    ? []
    : Array<null>(firstDay).fill(null);

  const stats = computeStats(entries);
  return {
    cells: [...leadingPad, ...entries],
    total: typeof reportedTotal === "number" ? reportedTotal : stats.sumTotal,
    longestStreak: stats.longestStreak,
    activeDays: stats.activeDays,
    busiestDay: stats.busiestDay,
  };
}

function getVerifiedSnapshot(
  username: string
): Omit<GitHubContributionsState, "live" | "isLoading" | "error"> {
  if (username.toLowerCase() !== GITHUB_SNAPSHOT_USERNAME.toLowerCase()) {
    return buildStateFromEntries([]);
  }

  const entries: ContributionCell[] = GITHUB_SNAPSHOT_ENTRIES.map(
    ([date, count, level]) => ({ date, count, level })
  );
  return buildStateFromEntries(entries, GITHUB_SNAPSHOT_TOTAL);
}

export function useGitHubContributions(
  username: string
): GitHubContributionsState {
  const [state, setState] = useState<GitHubContributionsState>(() => {
    const snapshot = getVerifiedSnapshot(username);
    return {
      ...snapshot,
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
          const count =
            typeof item.count === "number" ? Math.max(0, item.count) : 0;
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

        const built = buildStateFromEntries(normalized, json.total?.lastYear);

        if (!cancelled) {
          setState({
            ...built,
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
