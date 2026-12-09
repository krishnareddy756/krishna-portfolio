import { useEffect, useMemo, useState, type KeyboardEvent } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Search, X } from "lucide-react";
import { Container } from "../components/layout/Container";
import { SectionBand } from "../components/layout/SectionBand";
import { ProjectCard } from "../components/interactive/ProjectCard";
import { ProjectModal } from "../components/interactive/ProjectModal";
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
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const urlSearch = isSearchable ? (searchParams.get("search") ?? "") : "";

  const [category, setCategory] = useState<ProjectCategory>("All");
  const [searchQuery, setSearchQuery] = useState<string>(urlSearch);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Keep search input synchronized with URL ?search= parameter (fixes live-site Command Palette quirk)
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

  const visibleProjects = useMemo(() => {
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

    if (typeof limit === "number") {
      return list.slice(0, limit);
    }
    return list;
  }, [category, isSearchable, searchQuery, limit]);

  const handleCardKeyDown = (
    event: KeyboardEvent<HTMLDivElement>,
    project: Project
  ) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setSelectedProject(project);
    }
  };

  const inlineFilterPills = (
    <div
      role="tablist"
      aria-label="Filter projects by category"
      className="flex flex-wrap gap-1 rounded-lg border border-[var(--line)] bg-[var(--chip)] p-0.5"
    >
      {PROJECT_CATEGORIES.map((cat) => {
        const active = category === cat;
        return (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => setCategory(cat)}
            className={`flex cursor-pointer items-center justify-center rounded-md px-2.5 py-1 text-center text-[11px] font-medium transition-all duration-200 ${
              active
                ? "bg-[var(--fg)] font-semibold text-[var(--bg)] shadow-sm"
                : "text-[var(--muted)] hover:text-[var(--fg)]"
            }`}
          >
            {cat}
          </button>
        );
      })}
    </div>
  );

  return (
    <section id="projects">
      <SectionBand
        title="Projects"
        aside={!isSearchable ? inlineFilterPills : undefined}
      />

      <Container className="px-6 py-6 sm:px-8">
        {isSearchable && (
          <div className="mb-6 flex flex-col gap-4 border-b border-[var(--line)] pb-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative w-full sm:max-w-xs">
              <Search
                aria-hidden="true"
                className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[var(--soft)]"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(event) => handleSearchChange(event.target.value)}
                placeholder="Search projects, technologies..."
                aria-label="Search projects and technologies"
                className="w-full rounded-lg border border-[var(--line)] bg-[var(--chip)] py-2 pl-9 pr-10 text-[12.5px] text-[var(--fg)] outline-none transition-all placeholder:text-[var(--soft)] focus:border-[var(--soft)]"
              />
              {searchQuery && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => handleSearchChange("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-[var(--soft)] hover:text-[var(--fg)]"
                >
                  <X className="size-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex flex-wrap gap-1.5 rounded-lg border border-[var(--line)] bg-[var(--chip)] p-0.5"
            >
              {PROJECT_CATEGORIES.map((cat) => {
                const active = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setCategory(cat)}
                    className={`flex cursor-pointer items-center justify-center rounded-md px-2.5 py-1 text-center text-[11px] font-medium transition-all duration-200 ${
                      active
                        ? "bg-[var(--fg)] font-semibold text-[var(--bg)] shadow-sm"
                        : "text-[var(--muted)] hover:text-[var(--fg)]"
                    }`}
                  >
                    <span>{cat}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {visibleProjects.length === 0 ? (
          <p className="py-12 text-center font-mono text-[13.5px] text-[var(--muted)]">
            No projects match your current filter.
          </p>
        ) : (
          <div
            data-cursor-label="click to view project details"
            className="grid gap-4 sm:grid-cols-2"
          >
            <AnimatePresence mode="popLayout">
              {visibleProjects.map((project) => (
                <motion.div
                  key={project.title}
                  layout
                  role="button"
                  tabIndex={0}
                  aria-label={`View details for ${project.title}`}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  onClick={() => setSelectedProject(project)}
                  onKeyDown={(event) => handleCardKeyDown(event, project)}
                  className="cursor-pointer rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--fg)]"
                >
                  <ProjectCard project={project} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}

        {typeof limit === "number" && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => navigate("/projects")}
              className="group inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[var(--line)] bg-[var(--chip)] px-5 py-2.5 text-[12px] font-medium text-[var(--fg)] transition-all duration-200 hover:bg-[var(--hover)]"
            >
              View All Projects
              <ArrowUpRight
                aria-hidden="true"
                className="size-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </button>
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
