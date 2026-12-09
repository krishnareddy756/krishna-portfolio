import { useEffect, useState } from "react";

export interface GitHubContributionsState {
  cells: (number | null)[];
  total: number;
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

function buildFallbackContributions(username: string): {
  cells: number[];
  total: number;
} {
  let hash = 5381;
  for (let i = 0; i < username.length; i += 1) {
    hash = ((hash * 33) ^ username.charCodeAt(i)) >>> 0;
  }

  let seed = hash || 1;
  const cells: number[] = [];
  let total = 0;

  for (let i = 0; i < 371; i += 1) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const bucket = seed % 100;
    const level =
      bucket < 34 ? 0 : bucket < 60 ? 1 : bucket < 80 ? 2 : bucket < 93 ? 3 : 4;
    cells.push(level);
    total += level * 2;
  }

  return { cells, total };
}

export function useGitHubContributions(
  username: string
): GitHubContributionsState {
  const [state, setState] = useState<GitHubContributionsState>(() => {
    const fallback = buildFallbackContributions(username);
    return {
      cells: fallback.cells,
      total: fallback.total,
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

        const firstDay = new Date(contributions[0].date).getDay();
        const leadingPad = Number.isNaN(firstDay)
          ? []
          : Array<null>(firstDay).fill(null);

        const levels = contributions.map((item) => {
          const lvl = typeof item.level === "number" ? item.level : 0;
          return Math.max(0, Math.min(4, lvl));
        });

        const total =
          typeof json.total?.lastYear === "number"
            ? json.total.lastYear
            : contributions.reduce(
                (sum, item) =>
                  sum + (typeof item.count === "number" ? item.count : 0),
                0
              );

        if (!cancelled) {
          setState({
            cells: [...leadingPad, ...levels],
            total,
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
