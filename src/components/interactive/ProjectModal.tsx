import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, X } from "lucide-react";
import { GitHubBrandIcon } from "../icons/BrandIcons";
import { useBodyScrollLock } from "../../hooks/useBodyScrollLock";
import type { Project } from "../../types/portfolio";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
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
            onClick={onClose}
            className="fixed inset-0 cursor-default bg-black/50 backdrop-blur-sm"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0, y: 25, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 300, damping: 28 }}
            className="relative z-[10000] flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--bg)] shadow-2xl"
          >
            {/* Header */}
            <div className="flex shrink-0 items-center justify-between border-b border-[var(--line)] px-5 py-4 sm:px-7">
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em]">
                <span className="text-[var(--muted)]">Project</span>
                <span className="text-[var(--soft)]">/</span>
                <span className="text-[var(--muted)]">{project.year}</span>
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
                className="flex size-8 cursor-pointer items-center justify-center rounded-md border border-[var(--line)] text-[var(--muted)] transition-colors hover:bg-[var(--hover)] hover:text-[var(--fg)]"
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
                  <div className="relative aspect-[16/7] w-full overflow-hidden">
                    <img
                      src={project.image}
                      alt={`${project.title} preview`}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"
                    />
                  </div>
                </div>
              )}

              {/* Intro */}
              <div className="border-b border-[var(--line)] p-6 sm:p-8">
                <div className="mb-5 flex flex-wrap gap-2">
                  {project.categories.map((category) => (
                    <span
                      key={category}
                      className="rounded-md border border-[var(--line)] bg-[var(--chip)] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--muted)]"
                    >
                      {category}
                    </span>
                  ))}
                  {project.status && (
                    <span className="rounded-md border border-[var(--line)] bg-[var(--chip)] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--fg)]">
                      {project.status}
                    </span>
                  )}
                </div>

                <h2
                  id="project-modal-title"
                  className="text-3xl font-medium tracking-[-0.035em] text-[var(--fg)] sm:text-4xl"
                >
                  {project.title}
                </h2>

                <p className="mt-4 max-w-3xl text-[13.5px] leading-7 text-[var(--muted)] sm:text-[14px]">
                  {project.blurb}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.links.live && (
                    <a
                      href={project.links.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(event) => event.stopPropagation()}
                      className="inline-flex items-center gap-2 rounded-md bg-[var(--fg)] px-4 py-2.5 text-[12px] font-medium text-[var(--bg)] transition-opacity hover:opacity-80"
                    >
                      Live Demo
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </a>
                  )}
                  {project.links.source && (
                    <a
                      href={project.links.source}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(event) => event.stopPropagation()}
                      className="inline-flex items-center gap-2 rounded-md border border-[var(--line)] bg-[var(--chip)] px-4 py-2.5 text-[12px] font-medium text-[var(--fg)] transition-colors hover:bg-[var(--hover)]"
                    >
                      <GitHubBrandIcon className="size-3.5" />
                      Source
                      <ExternalLink className="size-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>

              {/* 2-Column About + Tech Stack */}
              <div className="grid sm:grid-cols-[1fr_260px]">
                <div className="border-b border-[var(--line)] sm:border-b-0 sm:border-r">
                  <div className="border-b border-[var(--line)] px-6 py-4 sm:px-8">
                    <h3 className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--muted)]">
                      About
                    </h3>
                  </div>
                  <div className="space-y-5 p-6 sm:p-8">
                    {paragraphs.map((para, idx) => (
                      <p
                        key={idx}
                        className="text-[13.5px] leading-7 text-[var(--muted)] sm:text-[14px]"
                      >
                        {para}
                      </p>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="border-b border-[var(--line)] px-6 py-4 sm:px-7">
                    <h3 className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--muted)]">
                      Tech Stack
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-2 p-6 sm:p-7">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[var(--line)] bg-[var(--chip)] px-2.5 py-2 text-[11px] text-[var(--fg)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between border-t border-[var(--line)] px-6 py-4 sm:px-8">
                <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-[var(--soft)]">
                  {project.title} · {project.year}
                </span>
                <button
                  type="button"
                  onClick={onClose}
                  className="cursor-pointer text-[11px] text-[var(--muted)] transition-colors hover:text-[var(--fg)]"
                >
                  Close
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
