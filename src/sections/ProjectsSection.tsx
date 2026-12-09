import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, RotateCcw, Search, X } from "lucide-react";
import { Container } from "../components/layout/Container";
import { SectionBand } from "../components/layout/SectionBand";
import { ProjectCard } from "../components/interactive/ProjectCard";
import { ProjectModal } from "../components/interactive/ProjectModal";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { PROJECT_CATEGORIES, PROJECTS } from "../data/projects";
import type { Project, ProjectCategory } from "../types/portfolio";

interface ProjectsSectionProps {
  isSearchable?: boolean;
  limit?: number;
}

export function ProjectsSection({
  isSearchable = false,
  limit,
}: ProjectsSectionProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const urlSearch = isSearchable ? (searchParams.get("search") ?? "") : "";
  const reducedMotion = useReducedMotion();

  const [category, setCategory] = useState<ProjectCategory>("All");
  const [searchQuery, setSearchQuery] = useState<string>(urlSearch);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Keep search input synchronized with URL ?search= parameter
  useEffect(() => {
    if (!isSearchable) return;
    setSearchQuery(urlSearch);
  }, [isSearchable, urlSearch]);

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    if (!isSearchable) return;
    const next = new URLSearchParams(searchParams);
    if (value.trim()) {
      next.set("search", value);
    } else {
      next.delete("search");
    }
    setSearchParams(next, { replace: true });
  };

  const handleResetFilters = () => {
    setCategory("All");
    handleSearchChange("");
  };

  const categoryCounts = useMemo(() => {
    const counts: Record<ProjectCategory, number> = {
      All: PROJECTS.length,
      Fullstack: 0,
      Backend: 0,
      AIML: 0,
      DevOps: 0,
    };
    for (const project of PROJECTS) {
      for (const cat of project.categories) {
        counts[cat] = (counts[cat] ?? 0) + 1;
      }
    }
    return counts;
  }, []);

  const filteredProjects = useMemo(() => {
    let list = PROJECTS.filter((project) => {
      if (category === "All") return true;
      return project.categories.includes(category);
    });

    if (isSearchable && searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      list = list.filter(
        (project) =>
          project.title.toLowerCase().includes(q) ||
          project.blurb.toLowerCase().includes(q) ||
          project.stack.some((tech) => tech.toLowerCase().includes(q))
      );
    }

    return list;
  }, [category, isSearchable, searchQuery]);

  const visibleProjects = useMemo(() => {
    if (typeof limit === "number") {
      return filteredProjects.slice(0, limit);
    }
    return filteredProjects;
  }, [filteredProjects, limit]);

  const tabLayoutId = isSearchable
    ? "projects-active-tab-page"
    : "projects-active-tab-home";

  const hasActiveFilter = category !== "All" || Boolean(searchQuery.trim());

  return (
    <section id="projects" aria-label="Projects">
      <SectionBand
        title="Projects"
        aside={
          <span className="font-mono text-[10.5px] uppercase tracking-wider text-[var(--soft)] tabular-nums">
            {visibleProjects.length === filteredProjects.length
              ? `${filteredProjects.length} ${filteredProjects.length === 1 ? "project" : "projects"}`
              : `${visibleProjects.length} of ${filteredProjects.length}`}
          </span>
        }
      />

      <Container className="px-6 py-7 sm:px-8 sm:py-8">
        {/* Filter & Search Toolbar */}
        <div className="mb-6 flex flex-col gap-3 border-b border-[var(--line)] pb-5 sm:flex-row sm:items-center sm:justify-between">
          {isSearchable && (
            <div className="relative w-full sm:max-w-[260px]">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-[var(--soft)]"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(event) => handleSearchChange(event.target.value)}
                placeholder="Search projects, stack..."
                aria-label="Search projects and technologies"
                className="w-full rounded-lg border border-[var(--line)] bg-[var(--chip)] py-2 pl-9 pr-9 text-[12.5px] text-[var(--fg)] outline-none transition-colors placeholder:text-[var(--soft)] focus:border-[var(--line-active)]"
              />
              {searchQuery && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => handleSearchChange("")}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer rounded p-0.5 text-[var(--soft)] transition-colors hover:text-[var(--fg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--fg)]"
                >
                  <X className="size-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          )}

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-[var(--line)] bg-[var(--chip)] p-1"
          >
            {PROJECT_CATEGORIES.map((cat) => {
              const active = category === cat;
              const count = categoryCounts[cat];
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(cat)}
                  className={`relative flex cursor-pointer items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[11.5px] font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--fg)] ${
                    active
                      ? "text-[var(--bg)]"
                      : "text-[var(--muted)] hover:text-[var(--fg)]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId={reducedMotion ? undefined : tabLayoutId}
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-lg bg-[var(--fg)] shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                  <span
                    className={`relative z-10 font-mono text-[10px] tabular-nums ${
                      active ? "text-[var(--bg)]/75" : "text-[var(--soft)]"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {!isSearchable && (
            <Link
              to="/projects"
              className="group hidden items-center gap-1 font-mono text-[11px] text-[var(--muted)] transition-colors hover:text-[var(--fg)] sm:inline-flex"
            >
              <span>All {PROJECTS.length}</span>
              <ArrowUpRight
                aria-hidden="true"
                className="size-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          )}
        </div>

        {/* Project Grid or Empty State */}
        {visibleProjects.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[var(--line)] bg-[var(--card)]/50 px-6 py-12 text-center">
            <p className="font-mono text-[13px] text-[var(--muted)]">
              No projects match your current filter.
            </p>
            {hasActiveFilter && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="mt-4 inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--line)] bg-[var(--chip)] px-3.5 py-2 font-mono text-[11.5px] text-[var(--fg)] transition-colors hover:border-[var(--line-active)] hover:bg-[var(--hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--fg)]"
              >
                <RotateCcw className="size-3.5" aria-hidden="true" />
                <span>Reset filters</span>
              </button>
            )}
          </div>
        ) : (
          <div
            data-cursor-label="click to view project details"
            className="grid grid-cols-1 gap-4 sm:grid-cols-2"
          >
            <AnimatePresence mode="popLayout">
              {visibleProjects.map((project) => (
                <motion.div
                  key={project.title}
                  layout={!reducedMotion}
                  initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full"
                >
                  <ProjectCard
                    project={project}
                    onSelect={setSelectedProject}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}

        {/* Footer CTA when limited on Home */}
        {typeof limit === "number" && (
          <div className="mt-7 flex justify-center">
            <Link
              to="/projects"
              className="group inline-flex items-center gap-2 rounded-lg border border-[var(--line)] bg-[var(--chip)] px-5 py-2.5 text-[12.5px] font-medium text-[var(--fg)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--line-active)] hover:bg-[var(--hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--fg)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)]"
            >
              <span>View All {PROJECTS.length} Projects</span>
              <ArrowUpRight
                aria-hidden="true"
                className="size-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        )}
      </Container>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
