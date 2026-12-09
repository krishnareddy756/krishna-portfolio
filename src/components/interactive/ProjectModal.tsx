import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, X } from "lucide-react";
import { GitHubBrandIcon } from "../icons/BrandIcons";
import { useBodyScrollLock } from "../../hooks/useBodyScrollLock";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import type { Project } from "../../types/portfolio";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const reducedMotion = useReducedMotion();
  const isOpen = project !== null;

  useBodyScrollLock(isOpen);

  useEffect(() => {
    if (isOpen) {
      previousFocusRef.current =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null;
      const timer = window.setTimeout(() => {
        closeButtonRef.current?.focus();
      }, 40);
      return () => window.clearTimeout(timer);
    }

    if (previousFocusRef.current) {
      previousFocusRef.current.focus();
      previousFocusRef.current = null;
    }
    return undefined;
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (typeof document === "undefined") return null;

  const paragraphs = project
    ? (project.story || project.blurb)
        .split(/\n\s*\n/)
        .map((p) => p.trim())
        .filter(Boolean)
    : [];

  return createPortal(
    <AnimatePresence>
      {project && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6">
          <motion.button
            type="button"
            aria-label="Close project details"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.2 }}
            onClick={onClose}
            className="fixed inset-0 cursor-default bg-black/60 backdrop-blur-sm"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={
              reducedMotion ? false : { opacity: 0, y: 20, scale: 0.98 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              reducedMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.98 }
            }
            transition={
              reducedMotion
                ? { duration: 0 }
                : { type: "spring", stiffness: 320, damping: 30 }
            }
            className="relative z-[10000] flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--bg)] shadow-2xl"
          >
            {/* Header */}
            <div className="flex shrink-0 items-center justify-between border-b border-[var(--line)] bg-[var(--card)]/70 px-5 py-3.5 sm:px-7">
              <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em]">
                <span className="text-[var(--muted)]">Project</span>
                <span className="text-[var(--soft)]">/</span>
                <span className="text-[var(--muted)] tabular-nums">
                  {project.year}
                </span>
                {project.featured && (
                  <>
                    <span className="text-[var(--soft)]">/</span>
                    <span className="text-[var(--fg)]">Featured</span>
                  </>
                )}
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                aria-label="Close project details"
                onClick={onClose}
                className="flex size-8 cursor-pointer items-center justify-center rounded-lg border border-[var(--line)] bg-[var(--chip)] text-[var(--muted)] transition-colors hover:border-[var(--line-active)] hover:bg-[var(--hover)] hover:text-[var(--fg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--fg)]"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div
              data-lenis-prevent
              className="min-h-0 overflow-y-auto overscroll-contain"
            >
              {project.image && (
                <div className="border-b border-[var(--line)] bg-[var(--chip)]">
                  <div className="relative aspect-[16/9] max-h-[340px] w-full overflow-hidden">
                    <img
                      src={project.image}
                      alt={`${project.title} preview`}
                      loading="eager"
                      decoding="async"
                      className="h-full w-full object-cover object-center"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"
                    />
                  </div>
                </div>
              )}

              {/* Intro */}
              <div className="border-b border-[var(--line)] p-6 sm:p-8">
                <div className="mb-4 flex flex-wrap items-center gap-2">
                  {project.status ? (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-amber-600 dark:text-amber-300">
                      <span
                        aria-hidden="true"
                        className="size-1.5 rounded-full bg-amber-500"
                      />
                      {project.status}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                      <span
                        aria-hidden="true"
                        className="size-1.5 rounded-full bg-emerald-500"
                      />
                      Live
                    </span>
                  )}

                  {project.categories.map((category) => (
                    <span
                      key={category}
                      className="rounded-full border border-[var(--line)] bg-[var(--chip)] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[var(--muted)]"
                    >
                      {category}
                    </span>
                  ))}
                </div>

                <h2
                  id="project-modal-title"
                  className="font-serif text-[32px] font-normal leading-[1.08] tracking-tight text-[var(--fg)] sm:text-[38px]"
                >
                  {project.title}
                </h2>

                <p className="mt-3 max-w-[64ch] text-[14px] leading-relaxed text-[var(--muted)]">
                  {project.blurb}
                </p>

                <div className="mt-6 flex flex-wrap gap-2.5">
                  {project.links.live && (
                    <a
                      href={project.links.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 rounded-lg bg-[var(--fg)] px-4 py-2.5 text-[12.5px] font-semibold text-[var(--bg)] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--fg)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)]"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight
                        className="size-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  )}
                  {project.links.source && (
                    <a
                      href={project.links.source}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border border-[var(--line)] bg-[var(--chip)] px-4 py-2.5 text-[12.5px] font-medium text-[var(--fg)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--line-active)] hover:bg-[var(--hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--fg)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)]"
                    >
                      <GitHubBrandIcon className="size-3.5" />
                      <span>View Source</span>
                      <ExternalLink
                        className="size-3.5 text-[var(--soft)]"
                        aria-hidden="true"
                      />
                    </a>
                  )}
                </div>
              </div>

              {/* 2-Column Overview + Tech Stack */}
              <div className="grid sm:grid-cols-[1fr_240px]">
                <div className="border-b border-[var(--line)] sm:border-b-0 sm:border-r">
                  <div className="border-b border-[var(--line)] bg-[var(--card)]/40 px-6 py-3.5 sm:px-8">
                    <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">
                      Overview
                    </h3>
                  </div>
                  <div className="space-y-4 p-6 sm:p-8">
                    {paragraphs.map((para, idx) => (
                      <p
                        key={idx}
                        className="text-[13.5px] leading-[1.75] text-[var(--muted)] sm:text-[14px]"
                      >
                        {para}
                      </p>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between border-b border-[var(--line)] bg-[var(--card)]/40 px-6 py-3.5 sm:px-6">
                    <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">
                      Tech Stack
                    </h3>
                    <span className="font-mono text-[10px] text-[var(--soft)] tabular-nums">
                      {project.stack.length}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5 p-6">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[var(--line)] bg-[var(--chip)] px-2.5 py-1.5 font-mono text-[11px] text-[var(--fg)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between border-t border-[var(--line)] bg-[var(--card)]/40 px-6 py-3.5 sm:px-8">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--soft)]">
                  {project.title} · {project.year}
                </span>
                <button
                  type="button"
                  onClick={onClose}
                  className="cursor-pointer rounded-md px-2.5 py-1 font-mono text-[11px] text-[var(--muted)] transition-colors hover:bg-[var(--hover)] hover:text-[var(--fg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--fg)]"
                >
                  Close (Esc)
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}
