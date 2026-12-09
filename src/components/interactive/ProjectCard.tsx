import { useState } from "react";
import { ArrowUpRight, Globe } from "lucide-react";
import { GitHubBrandIcon } from "../icons/BrandIcons";
import type { Project } from "../../types/portfolio";

interface ProjectCardProps {
  project: Project;
  onSelect: (project: Project) => void;
}

const MAX_VISIBLE_STACK = 4;

export function ProjectCard({ project, onSelect }: ProjectCardProps) {
  const [imageError, setImageError] = useState(false);

  const visibleStack = project.stack.slice(0, MAX_VISIBLE_STACK);
  const overflowCount = Math.max(0, project.stack.length - visibleStack.length);

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--card)] shadow-sm transition-all duration-300 focus-within:ring-2 focus-within:ring-[var(--fg)] focus-within:ring-offset-2 focus-within:ring-offset-[var(--bg)] hover:-translate-y-1 hover:border-[var(--line-active)] hover:shadow-md">
      {/* Full-bleed 16:9 Thumbnail Frame */}
      <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[var(--line)] bg-[var(--chip)]">
        {project.image && !imageError ? (
          <>
            <img
              src={project.image}
              alt={`${project.title} preview`}
              loading="lazy"
              decoding="async"
              onError={() => setImageError(true)}
              className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/35"
            />
          </>
        ) : (
          <div className="relative flex h-full w-full items-end p-4">
            <div
              aria-hidden="true"
              className="bg-stripes pointer-events-none absolute inset-0 opacity-25"
            />
            <span className="relative font-serif text-2xl text-[var(--fg)] opacity-90">
              {project.title}
            </span>
          </div>
        )}

        {/* Top Badges Overlay (high-contrast frosted pills in both themes) */}
        <div className="pointer-events-none absolute inset-x-3 top-3 z-10 flex items-center justify-between gap-2">
          {project.status ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/35 bg-black/70 px-2.5 py-0.5 font-mono text-[9.5px] font-medium uppercase tracking-wider text-amber-300 backdrop-blur-md">
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-amber-400"
              />
              {project.status}
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-black/70 px-2.5 py-0.5 font-mono text-[9.5px] font-medium uppercase tracking-wider text-emerald-300 backdrop-blur-md">
              <span className="relative flex size-1.5" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex size-1.5 rounded-full bg-emerald-400" />
              </span>
              Live
            </span>
          )}

          {project.featured && (
            <span className="rounded-full border border-white/20 bg-black/70 px-2.5 py-0.5 font-mono text-[9.5px] font-medium uppercase tracking-wider text-amber-200 backdrop-blur-md">
              Featured
            </span>
          )}
        </div>

        {/* Hover affordance pill */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-2.5 right-3 z-10 inline-flex items-center gap-1 rounded-full border border-white/20 bg-black/70 px-2.5 py-1 font-mono text-[9.5px] font-medium text-white opacity-0 backdrop-blur-md transition-all duration-200 group-hover:opacity-100"
        >
          <span>Details</span>
          <ArrowUpRight className="size-3" />
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div>
          <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider text-[var(--soft)]">
            <span className="truncate">{project.categories.join(" · ")}</span>
            <span className="shrink-0 tabular-nums">{project.year}</span>
          </div>

          <h3 className="mt-1.5 text-[16px] font-semibold leading-snug tracking-tight text-[var(--fg)]">
            <button
              type="button"
              onClick={() => onSelect(project)}
              aria-label={`View details for ${project.title}`}
              className="cursor-pointer text-left focus:outline-none after:absolute after:inset-0 after:z-10"
            >
              {project.title}
            </button>
          </h3>

          <p className="mt-2 line-clamp-3 text-[13px] leading-[1.6] text-[var(--muted)]">
            {project.blurb}
          </p>
        </div>

        {/* Footer: Balanced Tech Stack + Direct Links */}
        <div className="mt-4 flex items-center justify-between gap-3 border-t border-[var(--line)]/70 pt-3.5">
          <div className="flex min-w-0 flex-wrap gap-1.5">
            {visibleStack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-[var(--line)]/70 bg-[var(--chip)] px-2 py-0.5 font-mono text-[10px] text-[var(--muted)]"
              >
                {tech}
              </span>
            ))}
            {overflowCount > 0 && (
              <span
                aria-label={`${overflowCount} more technologies`}
                className="rounded-md border border-[var(--line)]/50 bg-transparent px-1.5 py-0.5 font-mono text-[10px] text-[var(--soft)] tabular-nums"
              >
                +{overflowCount}
              </span>
            )}
          </div>

          <div className="relative z-20 flex shrink-0 items-center gap-1.5">
            {project.links.live && (
              <a
                href={project.links.live}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} live site`}
                className="grid size-7 place-items-center rounded-md border border-[var(--line)] bg-[var(--chip)] text-[var(--muted)] transition-colors duration-200 hover:border-[var(--line-active)] hover:text-[var(--fg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--fg)]"
              >
                <Globe className="size-3.5" aria-hidden="true" />
              </a>
            )}
            {project.links.source && (
              <a
                href={project.links.source}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} GitHub repository`}
                className="grid size-7 place-items-center rounded-md border border-[var(--line)] bg-[var(--chip)] text-[var(--muted)] transition-colors duration-200 hover:border-[var(--line-active)] hover:text-[var(--fg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--fg)]"
              >
                <GitHubBrandIcon className="size-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
