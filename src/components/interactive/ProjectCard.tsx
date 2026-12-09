import { useState } from "react";
import { Globe } from "lucide-react";
import { GitHubBrandIcon } from "../icons/BrandIcons";
import type { Project } from "../../types/portfolio";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <article className="group flex h-full flex-col justify-between rounded-xl border border-[var(--line)] bg-[var(--card)] p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[var(--soft)] hover:shadow-md">
      <div>
        <div className="relative mb-4 flex h-48 w-full flex-col justify-between overflow-hidden rounded-lg border border-[var(--line)] bg-gradient-to-br from-[var(--chip)] via-[var(--card)] to-[var(--bg)]/40 p-3">
          <div
            aria-hidden="true"
            className="bg-stripes pointer-events-none absolute inset-0 opacity-20"
          />

          {/* Camera viewfinder hover overlay */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 font-mono text-[9px] text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          >
            <span className="absolute left-2.5 top-2.5 h-2.5 w-2.5 border-l border-t border-white/70" />
            <span className="absolute right-2.5 top-2.5 h-2.5 w-2.5 border-r border-t border-white/70" />
            <span className="absolute bottom-2.5 left-2.5 h-2.5 w-2.5 border-b border-l border-white/70" />
            <span className="absolute bottom-2.5 right-2.5 h-2.5 w-2.5 border-b border-r border-white/70" />
            <span className="absolute left-7 top-2.5 flex items-center gap-1 text-[8px] font-semibold text-white/80">
              <span className="size-1.5 animate-pulse rounded-full bg-rose-500" />
              REC
            </span>
            <span className="absolute right-7 top-2.5 text-[8px] font-semibold text-white/80">
              ISO 400
            </span>
          </div>

          {/* Status & Featured badges */}
          <div className="relative z-20 flex items-center justify-between gap-2">
            {project.status ? (
              <span className="rounded border border-amber-500/40 bg-amber-500/20 px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wider text-amber-300 backdrop-blur-md">
                • {project.status}
              </span>
            ) : (
              <span className="flex items-center gap-1 rounded border border-emerald-500/40 bg-emerald-500/20 px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wider text-emerald-300 backdrop-blur-md">
                <span className="relative flex size-1.5" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative inline-flex size-1.5 rounded-full bg-emerald-500" />
                </span>
                Live
              </span>
            )}

            {project.featured && (
              <span className="rounded border border-amber-500/30 bg-amber-400/10 px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-amber-500">
                Featured
              </span>
            )}
          </div>

          {/* Skewed preview image or fallback serif title */}
          {project.image && !imageError ? (
            <div className="pointer-events-none absolute -bottom-3 -right-6 h-32 w-56 overflow-hidden rounded-lg border-4 border-[var(--bg)]/40 shadow-xl transition-all duration-300 group-hover:-bottom-1 group-hover:-right-4 sm:-bottom-5 sm:-right-12 sm:h-40 sm:w-72 sm:group-hover:-bottom-2 sm:group-hover:-right-9">
              <img
                src={project.image}
                alt={`${project.title} preview`}
                loading="lazy"
                decoding="async"
                onError={() => setImageError(true)}
                className="h-full w-full object-cover object-top"
              />
            </div>
          ) : (
            <span className="self-end font-serif text-2xl text-[var(--fg)] opacity-90">
              {project.title}
            </span>
          )}
        </div>

        <div className="flex items-start justify-between gap-2">
          <h3 className="text-[16px] font-semibold tracking-wide text-[var(--fg)] group-hover:text-[var(--fg)]">
            {project.title}
          </h3>
          <span className="font-mono text-xs text-[var(--soft)]">
            {project.year}
          </span>
        </div>

        <p className="mt-2 line-clamp-4 text-[13px] leading-relaxed text-[var(--muted)]">
          {project.blurb}
        </p>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3 border-t border-[var(--line)]/50 pt-3">
        <div className="flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded border border-[var(--line)]/30 bg-[var(--chip)] px-2 py-0.5 font-mono text-[10.5px] text-[var(--muted)]"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex shrink-0 items-center gap-2.5 text-[var(--soft)]">
          {project.links.live && (
            <a
              href={project.links.live}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} live site`}
              onClick={(event) => event.stopPropagation()}
              className="transition-all duration-200 hover:-translate-y-0.5 hover:text-[var(--fg)]"
            >
              <Globe className="size-4" aria-hidden="true" />
            </a>
          )}
          {project.links.source && (
            <a
              href={project.links.source}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} repository`}
              onClick={(event) => event.stopPropagation()}
              className="transition-all duration-200 hover:-translate-y-0.5 hover:text-[var(--fg)]"
            >
              <GitHubBrandIcon className="size-4" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
