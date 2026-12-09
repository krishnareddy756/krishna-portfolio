import type { ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { FileText, Mail } from "lucide-react";
import {
  GitHubBrandIcon,
  LeetCodeBrandIcon,
  LinkedInBrandIcon,
} from "../icons/BrandIcons";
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

export function SideMarginChrome() {
  const { pathname } = useLocation();
  const routeTag = ROUTE_TAGS[pathname] ?? "PORTFOLIO";

  return (
    <>
      {/* Architectural Side Margin Backdrop (purely decorative, xl+ viewports) */}
      <div
        aria-hidden="true"
        data-preloader-ignore
        className="pointer-events-none fixed inset-0 z-0 hidden overflow-hidden xl:block"
      >
        {/* Left Margin Canvas */}
        <div className="fixed inset-y-0 left-0 w-[calc(50%-380px)] overflow-hidden">
          <div className="bg-margin-dots absolute inset-0 [mask-image:radial-gradient(ellipse_90%_72%_at_80%_50%,black_25%,transparent_100%)]" />

          {/* Architectural vertical ruler ticks along the 760px rail */}
          <div className="bg-margin-ruler-minor absolute inset-y-0 right-0 w-1.5 opacity-60" />
          <div className="bg-margin-ruler-major absolute inset-y-0 right-0 w-3 opacity-80" />

          <RegistrationMark className="right-6 top-[20vh]" />
          <RegistrationMark className="right-6 top-[78vh]" />

          {/* Subtle rotated margin coordinates on extra-wide screens */}
          <div className="absolute left-4 top-1/2 hidden -translate-y-1/2 items-center gap-3 2xl:flex">
            <span
              className="select-none font-mono text-[9.5px] uppercase tracking-[0.26em] text-[var(--soft)]/55"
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
          <div className="bg-margin-dots absolute inset-0 [mask-image:radial-gradient(ellipse_90%_72%_at_20%_50%,black_25%,transparent_100%)]" />

          {/* Symmetrical vertical ruler ticks along the 760px rail */}
          <div className="bg-margin-ruler-minor absolute inset-y-0 left-0 w-1.5 opacity-60" />
          <div className="bg-margin-ruler-major absolute inset-y-0 left-0 w-3 opacity-80" />

          <RegistrationMark className="left-6 top-[20vh]" />
          <RegistrationMark className="left-6 top-[78vh]" />

          {/* Subtle rotated route index on extra-wide screens */}
          <div className="absolute right-4 top-1/2 hidden -translate-y-1/2 items-center gap-3 2xl:flex">
            <span
              className="select-none font-mono text-[9.5px] uppercase tracking-[0.26em] text-[var(--soft)]/55"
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
