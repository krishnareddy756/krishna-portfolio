import { useEffect, useMemo, useState, type MouseEvent } from "react";
import { useLocation } from "react-router-dom";
import {
  ArrowUp,
  BriefcaseBusiness,
  FolderKanban,
  Github,
  Mail,
  Search,
  User,
  Wrench,
} from "lucide-react";
import { HOME_SIDE_RAIL_ITEMS } from "../../data/navigation";
import { useScrollSpy } from "../../hooks/useScrollSpy";
import { useSmoothScroll } from "../../context/SmoothScrollContext";
import type { SideRailItem } from "../../types/portfolio";

interface OnThisPageRailProps {
  onOpenPalette?: () => void;
}

const RAIL_ICONS: Record<SideRailItem["icon"], typeof User> = {
  user: User,
  mail: Mail,
  folder: FolderKanban,
  briefcase: BriefcaseBusiness,
  wrench: Wrench,
  github: Github,
};

export function OnThisPageRail({ onOpenPalette }: OnThisPageRailProps) {
  const { pathname } = useLocation();
  const { scrollTo } = useSmoothScroll();
  const isHome = pathname === "/";

  const [scrollPercent, setScrollPercent] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);

  const sectionIds = useMemo(
    () => HOME_SIDE_RAIL_ITEMS.map((item) => item.id),
    []
  );

  const activeId = useScrollSpy(sectionIds, 180, isHome);

  useEffect(() => {
    let rafId = 0;

    const updateScrollMetrics = () => {
      rafId = 0;
      const scrollY = window.scrollY;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const nextPercent = Math.min(
        100,
        Math.max(0, Math.round((scrollY / maxScroll) * 100))
      );

      setScrollPercent((prev) => (prev === nextPercent ? prev : nextPercent));
      setShowBackToTop((prev) => {
        const next = scrollY > 280;
        return prev === next ? prev : next;
      });
    };

    const scheduleUpdate = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(updateScrollMetrics);
    };

    updateScrollMetrics();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    return () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [pathname]);

  const handleAnchorClick = (
    event: MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    const target = document.getElementById(id);
    if (!target) return;
    event.preventDefault();
    scrollTo(target, { offset: -72 });
    if (window.history?.replaceState) {
      window.history.replaceState(null, "", `/#${id}`);
    }
  };

  const handleScrollToTop = () => {
    scrollTo(0, { immediate: false });
  };

  // Symmetrical compact reading-progress & utility dock for sub-pages
  if (!isHome) {
    return (
      <aside
        aria-label="Page reading progress and controls"
        data-preloader-ignore
        className="fixed bottom-0 left-[calc(50%+396px)] z-30 hidden flex-col items-center xl:flex"
      >
        <div className="flex flex-col items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--card)]/85 p-1.5 shadow-sm backdrop-blur-md">
          {/* Vertical reading progress indicator */}
          <div
            aria-label={`Page scroll progress: ${scrollPercent}%`}
            className="flex flex-col items-center gap-1.5 py-1"
          >
            <div className="relative h-16 w-[2px] overflow-hidden rounded-full bg-[var(--line)]">
              <div
                className="absolute inset-x-0 top-0 h-full origin-top rounded-full bg-[var(--fg)] transition-transform duration-150 ease-out"
                style={{ transform: `scaleY(${scrollPercent / 100})` }}
              />
            </div>
            <span className="font-mono text-[9px] text-[var(--soft)] tabular-nums">
              {String(scrollPercent).padStart(2, "0")}%
            </span>
          </div>

          {onOpenPalette && (
            <button
              type="button"
              onClick={onOpenPalette}
              aria-label="Open command palette"
              title="Command Palette (⌘K)"
              className="grid size-8 cursor-pointer place-items-center rounded-lg border-t border-[var(--line)]/60 text-[var(--muted)] transition-colors duration-200 hover:bg-[var(--hover)] hover:text-[var(--fg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--fg)]"
            >
              <Search size={14} aria-hidden="true" />
            </button>
          )}

          <button
            type="button"
            onClick={handleScrollToTop}
            disabled={!showBackToTop}
            aria-label="Back to top"
            title="Back to top"
            className={`grid size-8 place-items-center rounded-lg transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--fg)] ${
              showBackToTop
                ? "cursor-pointer text-[var(--muted)] hover:bg-[var(--hover)] hover:text-[var(--fg)]"
                : "cursor-default text-[var(--soft)]/40"
            }`}
          >
            <ArrowUp size={14} aria-hidden="true" />
          </button>
        </div>

        <span
          aria-hidden="true"
          className="h-7 w-px bg-gradient-to-b from-[var(--line-active)] to-transparent"
        />
      </aside>
    );
  }

  // Home page: Upgraded On-This-Page scroll-spy rail + live scroll progress + Back to top
  return (
    <aside
      aria-label="On this page"
      data-preloader-ignore
      className="group fixed left-[calc(50%+396px)] top-[22vh] z-30 hidden w-[46px] transition-[width] duration-300 ease-out focus-within:w-[176px] hover:w-[176px] xl:block"
    >
      <div className="relative overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--card)]/85 p-1.5 shadow-sm backdrop-blur-md">
        {/* Hairline scroll progress bar along left edge */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-2 left-0 w-[2px] overflow-hidden rounded-full bg-[var(--line)]/70"
        >
          <div
            className="h-full w-full origin-top bg-[var(--fg)] transition-transform duration-150 ease-out"
            style={{ transform: `scaleY(${scrollPercent / 100})` }}
          />
        </div>

        {/* Header with live percentage */}
        <div className="mb-1 flex h-6 items-center justify-between overflow-hidden whitespace-nowrap px-1.5">
          <span className="font-mono text-[9.5px] font-medium text-[var(--soft)] tabular-nums">
            {String(scrollPercent).padStart(2, "0")}%
          </span>
          <span className="font-mono text-[9.5px] font-medium uppercase tracking-[0.12em] text-[var(--soft)] opacity-0 transition-opacity duration-200 group-focus-within:opacity-100 group-hover:opacity-100">
            On this page
          </span>
        </div>

        {/* Section links */}
        <nav className="flex flex-col gap-0.5">
          {HOME_SIDE_RAIL_ITEMS.map((item) => {
            const IconComponent = RAIL_ICONS[item.icon];
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`/#${item.id}`}
                title={item.label}
                aria-current={isActive ? "location" : undefined}
                onClick={(event) => handleAnchorClick(event, item.id)}
                className={`group/item flex h-8 w-full items-center gap-2.5 overflow-hidden whitespace-nowrap rounded-lg px-2 font-sans text-[12px] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--fg)] ${
                  isActive
                    ? "bg-[var(--hover)] font-medium text-[var(--fg)]"
                    : "text-[var(--soft)] hover:bg-[var(--hover)] hover:text-[var(--fg)]"
                }`}
              >
                <IconComponent
                  size={15}
                  strokeWidth={1.7}
                  aria-hidden="true"
                  className={`shrink-0 transition-colors duration-200 ${
                    isActive
                      ? "text-[var(--fg)]"
                      : "text-[var(--soft)] group-hover/item:text-[var(--fg)]"
                  }`}
                />
                <span className="max-w-0 overflow-hidden opacity-0 transition-all duration-300 ease-out group-focus-within:max-w-[120px] group-focus-within:opacity-100 group-hover:max-w-[120px] group-hover:opacity-100">
                  {item.label}
                </span>
              </a>
            );
          })}
        </nav>

        {/* Back to top control */}
        <div className="mt-1 border-t border-[var(--line)]/70 pt-1">
          <button
            type="button"
            onClick={handleScrollToTop}
            disabled={!showBackToTop}
            aria-label="Back to top"
            title="Back to top"
            className={`flex h-8 w-full items-center gap-2.5 overflow-hidden whitespace-nowrap rounded-lg px-2 font-mono text-[11px] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--fg)] ${
              showBackToTop
                ? "cursor-pointer text-[var(--muted)] hover:bg-[var(--hover)] hover:text-[var(--fg)]"
                : "cursor-default text-[var(--soft)]/40"
            }`}
          >
            <ArrowUp size={14} aria-hidden="true" className="shrink-0" />
            <span className="max-w-0 overflow-hidden opacity-0 transition-all duration-300 ease-out group-focus-within:max-w-[120px] group-focus-within:opacity-100 group-hover:max-w-[120px] group-hover:opacity-100">
              Back to top
            </span>
          </button>
        </div>
      </div>
    </aside>
  );
}
