import { useEffect, useRef, type ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { FileText, Mail } from "lucide-react";
import {
  GitHubBrandIcon,
  LeetCodeBrandIcon,
  LinkedInBrandIcon,
} from "../icons/BrandIcons";
import { useTheme } from "../../context/ThemeContext";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { ASSETS } from "../../data/assets";
import { CONTACT_SOCIAL_LINKS } from "../../data/socials";
import { PROFILE } from "../../data/profile";
import type { SocialKey } from "../../types/portfolio";

const ROUTE_TAGS: Record<string, string> = {
  "/": "01 / INDEX",
  "/projects": "02 / PROJECTS",
  "/experience": "03 / EXPERIENCE",
  "/certifications": "04 / CREDENTIALS",
  "/writing": "05 / WRITING",
  "/experiments": "06 / EXPERIMENTS",
  "/contact": "07 / CONTACT",
};

function renderDockIcon(key: SocialKey): ReactNode {
  switch (key) {
    case "github":
      return <GitHubBrandIcon className="size-3.5" />;
    case "linkedin":
      return <LinkedInBrandIcon className="size-3.5" />;
    case "leetcode":
      return <LeetCodeBrandIcon className="size-3.5" />;
    case "email":
      return <Mail className="size-3.5" aria-hidden="true" />;
    case "resume":
      return <FileText className="size-3.5" aria-hidden="true" />;
  }
}

function RegistrationMark({ className }: { className: string }) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute select-none font-mono text-[11px] leading-none text-[var(--soft)]/45 ${className}`}
    >
      +
    </span>
  );
}

/**
 * Delicate vector star-chart / celestial atlas overlay.
 * Anchored in the margin art layer so it feels etched into the page architecture.
 */
function CelestialAtlasOverlay({
  side,
  isDark,
}: {
  side: "left" | "right";
  isDark: boolean;
}) {
  const lineColor = isDark
    ? "rgba(186, 214, 255, 0.16)"
    : "rgba(63, 86, 138, 0.18)";
  const arcColor = isDark
    ? "rgba(148, 184, 240, 0.11)"
    : "rgba(180, 132, 62, 0.18)";
  const nodeColor = isDark
    ? "rgba(226, 238, 255, 0.42)"
    : "rgba(59, 82, 134, 0.36)";
  const accentColor = isDark
    ? "rgba(125, 211, 252, 0.55)"
    : "rgba(192, 138, 56, 0.52)";

  if (side === "left") {
    return (
      <svg
        viewBox="0 0 300 900"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        {/* Concentric orbital astrolabe arcs framing upper spiral galaxy */}
        <circle
          cx="104"
          cy="288"
          r="92"
          fill="none"
          stroke={arcColor}
          strokeWidth="0.8"
          strokeDasharray="3 5"
        />
        <circle
          cx="104"
          cy="288"
          r="138"
          fill="none"
          stroke={lineColor}
          strokeWidth="0.6"
        />
        <line
          x1="104"
          y1="142"
          x2="104"
          y2="162"
          stroke={lineColor}
          strokeWidth="0.7"
        />
        <line
          x1="104"
          y1="414"
          x2="104"
          y2="434"
          stroke={lineColor}
          strokeWidth="0.7"
        />

        {/* Lower celestial constellation (Cassiopeia-inspired hairline) */}
        <polyline
          points="56,540 108,582 146,564 192,624 144,672"
          fill="none"
          stroke={lineColor}
          strokeWidth="0.85"
        />
        {[
          [56, 540, 2.2],
          [108, 582, 2.8],
          [146, 564, 2.0],
          [192, 624, 2.4],
          [144, 672, 3.0],
        ].map(([cx, cy, r], idx) => (
          <g key={idx}>
            <circle cx={cx} cy={cy} r={r} fill={idx === 4 ? accentColor : nodeColor} />
            <circle
              cx={cx}
              cy={cy}
              r={r + 4.5}
              fill="none"
              stroke={lineColor}
              strokeWidth="0.6"
            />
          </g>
        ))}

        {/* Sweeping meridian arc */}
        <path
          d="M -40 120 Q 170 460 -20 820"
          fill="none"
          stroke={arcColor}
          strokeWidth="0.75"
          strokeDasharray="2 6"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 300 900"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    >
      {/* Upper constellation (Lyra-inspired hairline) */}
      <polyline
        points="118,168 172,212 224,204 198,266 146,274 172,212"
        fill="none"
        stroke={lineColor}
        strokeWidth="0.85"
      />
      {[
        [118, 168, 2.2],
        [172, 212, 3.0],
        [224, 204, 2.0],
        [198, 266, 2.4],
        [146, 274, 2.1],
      ].map(([cx, cy, r], idx) => (
        <g key={idx}>
          <circle cx={cx} cy={cy} r={r} fill={idx === 1 ? accentColor : nodeColor} />
          <circle
            cx={cx}
            cy={cy}
            r={r + 4.5}
            fill="none"
            stroke={lineColor}
            strokeWidth="0.6"
          />
        </g>
      ))}

      {/* Lower orbital astrolabe rings framing lower-right spiral / dawn halo */}
      <circle
        cx="192"
        cy="560"
        r="96"
        fill="none"
        stroke={arcColor}
        strokeWidth="0.8"
        strokeDasharray="3 5"
      />
      <circle
        cx="192"
        cy="560"
        r="146"
        fill="none"
        stroke={lineColor}
        strokeWidth="0.6"
      />
      <line
        x1="192"
        y1="406"
        x2="192"
        y2="426"
        stroke={lineColor}
        strokeWidth="0.7"
      />
      <line
        x1="192"
        y1="694"
        x2="192"
        y2="714"
        stroke={lineColor}
        strokeWidth="0.7"
      />

      {/* Symmetrical sweeping meridian arc */}
      <path
        d="M 340 90 Q 130 450 320 830"
        fill="none"
        stroke={arcColor}
        strokeWidth="0.75"
        strokeDasharray="2 6"
      />
    </svg>
  );
}

export function SideMarginChrome() {
  const { pathname } = useLocation();
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const reducedMotion = useReducedMotion();

  const leftParallaxRef = useRef<HTMLDivElement | null>(null);
  const rightParallaxRef = useRef<HTMLDivElement | null>(null);

  const routeTag = ROUTE_TAGS[pathname] ?? "PORTFOLIO";

  // Subtle GPU-composited scroll parallax anchored to scroll progress (0 -> -72px)
  useEffect(() => {
    const leftEl = leftParallaxRef.current;
    const rightEl = rightParallaxRef.current;
    if (!leftEl || !rightEl) return undefined;

    if (reducedMotion) {
      leftEl.style.transform = "translate3d(0, 0, 0)";
      rightEl.style.transform = "translate3d(0, 0, 0)";
      return undefined;
    }

    let rafId = 0;

    const syncParallax = () => {
      rafId = 0;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      const leftOffset = -(progress * 68);
      const rightOffset = -(progress * 54);
      leftEl.style.transform = `translate3d(0, ${leftOffset.toFixed(1)}px, 0)`;
      rightEl.style.transform = `translate3d(0, ${rightOffset.toFixed(1)}px, 0)`;
    };

    const scheduleSync = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(syncParallax);
    };

    syncParallax();
    window.addEventListener("scroll", scheduleSync, { passive: true });
    window.addEventListener("resize", scheduleSync, { passive: true });

    return () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener("scroll", scheduleSync);
      window.removeEventListener("resize", scheduleSync);
    };
  }, [reducedMotion, pathname]);

  return (
    <>
      {/* Integrated Celestial Side Margins (Dark: Deep-Space Galaxy / Light: Daylight Sky Atlas) */}
      <div
        aria-hidden="true"
        data-preloader-ignore
        className="pointer-events-none fixed inset-0 z-0 hidden overflow-hidden xl:block"
      >
        {/* Left Margin Canvas */}
        <div className="fixed inset-y-0 left-0 w-[calc(50%-380px)] overflow-hidden">
          {/* Parallax Artwork + Star-Chart Layer */}
          <div
            ref={leftParallaxRef}
            className="absolute -top-[3vh] inset-x-0 h-[116vh] will-change-transform"
          >
            {/* Dark Mode: Deep-Space Galaxy */}
            <img
              src={ASSETS.margins.galaxyLeft}
              alt=""
              loading="lazy"
              decoding="async"
              className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700 ${
                isDark ? "opacity-90" : "opacity-0"
              }`}
            />

            {/* Light Mode: Daylight Sky & Golden-Blue Mist */}
            <img
              src={ASSETS.margins.daylightLeft}
              alt=""
              loading="lazy"
              decoding="async"
              className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700 ${
                isDark ? "opacity-0" : "opacity-95"
              }`}
            />

            {/* Hairline Star-Chart / Celestial Atlas Geometry */}
            <CelestialAtlasOverlay side="left" isDark={isDark} />
          </div>

          {/* Subtle Architectural Dot-Grid + Soft Inner Rail Feather */}
          <div className="bg-margin-dots absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_90%_72%_at_80%_50%,black_20%,transparent_100%)]" />
          <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[var(--bg)] via-[var(--bg)]/55 to-transparent" />

          {/* Architectural vertical ruler ticks hugging the 760px dashed rail */}
          <div className="bg-margin-ruler-minor absolute inset-y-0 right-0 w-1.5 opacity-60" />
          <div className="bg-margin-ruler-major absolute inset-y-0 right-0 w-3 opacity-80" />

          <RegistrationMark className="right-6 top-[20vh]" />
          <RegistrationMark className="right-6 top-[78vh]" />

          {/* Subtle rotated margin coordinates on extra-wide screens */}
          <div className="absolute left-4 top-1/2 hidden -translate-y-1/2 items-center gap-3 2xl:flex">
            <span
              className="select-none font-mono text-[9.5px] uppercase tracking-[0.26em] text-[var(--soft)]/60"
              style={{
                writingMode: "vertical-rl",
                transform: "rotate(180deg)",
              }}
            >
              {PROFILE.name} · 12.2958° N, 76.6394° E
            </span>
          </div>
        </div>

        {/* Right Margin Canvas */}
        <div className="fixed inset-y-0 right-0 w-[calc(50%-380px)] overflow-hidden">
          {/* Parallax Artwork + Star-Chart Layer */}
          <div
            ref={rightParallaxRef}
            className="absolute -top-[3vh] inset-x-0 h-[116vh] will-change-transform"
          >
            {/* Dark Mode: Deep-Space Galaxy */}
            <img
              src={ASSETS.margins.galaxyRight}
              alt=""
              loading="lazy"
              decoding="async"
              className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700 ${
                isDark ? "opacity-90" : "opacity-0"
              }`}
            />

            {/* Light Mode: Daylight Sky & Golden-Blue Mist */}
            <img
              src={ASSETS.margins.daylightRight}
              alt=""
              loading="lazy"
              decoding="async"
              className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700 ${
                isDark ? "opacity-0" : "opacity-95"
              }`}
            />

            {/* Hairline Star-Chart / Celestial Atlas Geometry */}
            <CelestialAtlasOverlay side="right" isDark={isDark} />
          </div>

          {/* Subtle Architectural Dot-Grid + Soft Inner Rail Feather */}
          <div className="bg-margin-dots absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_90%_72%_at_20%_50%,black_20%,transparent_100%)]" />
          <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[var(--bg)] via-[var(--bg)]/55 to-transparent" />

          {/* Symmetrical vertical ruler ticks hugging the 760px dashed rail */}
          <div className="bg-margin-ruler-minor absolute inset-y-0 left-0 w-1.5 opacity-60" />
          <div className="bg-margin-ruler-major absolute inset-y-0 left-0 w-3 opacity-80" />

          <RegistrationMark className="left-6 top-[20vh]" />
          <RegistrationMark className="left-6 top-[78vh]" />

          {/* Subtle rotated route index on extra-wide screens */}
          <div className="absolute right-4 top-1/2 hidden -translate-y-1/2 items-center gap-3 2xl:flex">
            <span
              className="select-none font-mono text-[9.5px] uppercase tracking-[0.26em] text-[var(--soft)]/60"
              style={{ writingMode: "vertical-rl" }}
            >
              PORTFOLIO · {routeTag}
            </span>
          </div>
        </div>
      </div>

      {/* Bottom-Left Vertical Social & Quick-Action Dock */}
      <aside
        aria-label="Quick social links"
        data-preloader-ignore
        className="fixed bottom-0 left-[calc(50%-436px)] z-30 hidden flex-col items-center xl:flex"
      >
        <nav className="flex flex-col items-center gap-1 rounded-xl border border-[var(--line)] bg-[var(--card)]/85 p-1.5 shadow-sm backdrop-blur-md">
          {CONTACT_SOCIAL_LINKS.map((item) => {
            const isMailto = item.href.startsWith("mailto:");
            return (
              <a
                key={item.key}
                href={item.href}
                target={isMailto ? undefined : "_blank"}
                rel={isMailto ? undefined : "noopener noreferrer"}
                aria-label={item.label}
                className="group relative grid size-8 place-items-center rounded-lg text-[var(--muted)] transition-colors duration-200 hover:bg-[var(--hover)] hover:text-[var(--fg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--fg)]"
              >
                {renderDockIcon(item.key)}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-full mr-2.5 whitespace-nowrap rounded-md border border-[var(--line)] bg-[var(--card)] px-2 py-1 font-mono text-[10px] text-[var(--fg)] opacity-0 shadow-sm transition-all duration-150 group-focus-visible:opacity-100 group-hover:-translate-x-0.5 group-hover:opacity-100"
                >
                  {item.label}
                </span>
              </a>
            );
          })}
        </nav>

        <span
          aria-hidden="true"
          className="h-7 w-px bg-gradient-to-b from-[var(--line-active)] to-transparent"
        />
      </aside>
    </>
  );
}
