import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Icon } from "@iconify/react";
import { Container } from "../components/layout/Container";
import { SectionBand } from "../components/layout/SectionBand";
import {
  SKILL_CATEGORIES,
  SKILL_ICONS,
  SKILL_TABS,
  SKILL_TAB_ICONS,
  SKILLS,
} from "../data/skills";
import type { SkillTab } from "../types/portfolio";

export function TechStackSection() {
  const [activeTab, setActiveTab] = useState<SkillTab>("All");

  const filteredSkills = useMemo(() => {
    if (activeTab === "All") return SKILLS;
    const allowed = SKILL_CATEGORIES[activeTab];
    return SKILLS.filter((skill) => allowed.includes(skill));
  }, [activeTab]);

  if (SKILLS.length === 0) return null;

  return (
    <section id="skills">
      <SectionBand
        title="Tech Stack"
        aside={
          <span className="hidden font-mono text-[10px] tracking-wider text-[var(--soft)] sm:inline">
            ( select tab to filter )
          </span>
        }
      />

      <Container className="px-6 py-6 sm:px-8">
        <div
          role="tablist"
          aria-label="Filter skills by category"
          className="flex flex-wrap gap-1.5 rounded-lg border border-[var(--line)] bg-[var(--chip)] p-1"
        >
          {SKILL_TABS.map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab)}
                className="relative flex cursor-pointer items-center gap-1.5 rounded-md px-3 py-1.5 text-[12px] font-medium"
              >
                {isActive && (
                  <motion.div
                    layoutId="active-category-pill"
                    className="absolute inset-0 rounded-md bg-[var(--fg)] shadow-sm"
                    transition={{
                      type: "spring",
                      stiffness: 400,
                      damping: 30,
                      mass: 0.8,
                    }}
                  />
                )}
                <span
                  className={`relative z-10 flex items-center gap-1.5 transition-colors duration-200 ${
                    isActive
                      ? "font-semibold text-[var(--bg)]"
                      : "text-[var(--muted)] hover:text-[var(--fg)]"
                  }`}
                >
                  <Icon
                    icon={SKILL_TAB_ICONS[tab] ?? "lucide:layers"}
                    width={14}
                    height={14}
                    className="size-3.5"
                    aria-hidden="true"
                  />
                  {tab}
                </span>
              </button>
            );
          })}
        </div>

        <motion.div layout className="mt-6 flex flex-wrap gap-2.5">
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => (
              <motion.span
                key={skill}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{
                  duration: 0.2,
                  type: "spring",
                  stiffness: 300,
                  damping: 25,
                }}
                className="group flex cursor-default items-center gap-2 rounded-md border border-[var(--line)] bg-[var(--card)] px-3 py-1.5 font-mono text-[12px] text-[var(--muted)] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--fg)] hover:bg-[var(--fg)] hover:text-[var(--bg)]"
              >
                <Icon
                  icon={SKILL_ICONS[skill] ?? "lucide:code-2"}
                  width={16}
                  height={16}
                  className="size-4 shrink-0 transition-colors group-hover:brightness-110 group-hover:filter"
                  aria-hidden="true"
                />
                {skill}
              </motion.span>
            ))}
          </AnimatePresence>
        </motion.div>
      </Container>
    </section>
  );
}
