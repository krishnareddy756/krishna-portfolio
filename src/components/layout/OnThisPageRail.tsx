import { useMemo, type MouseEvent } from "react";
import { useLocation } from "react-router-dom";
import {
  BriefcaseBusiness,
  FolderKanban,
  Github,
  Mail,
  User,
  Wrench,
} from "lucide-react";
import { HOME_SIDE_RAIL_ITEMS } from "../../data/navigation";
import { useScrollSpy } from "../../hooks/useScrollSpy";
import { useSmoothScroll } from "../../context/SmoothScrollContext";
import type { SideRailItem } from "../../types/portfolio";

const RAIL_ICONS: Record<SideRailItem["icon"], typeof User> = {
  user: User,
  mail: Mail,
  folder: FolderKanban,
  briefcase: BriefcaseBusiness,
  wrench: Wrench,
  github: Github,
};

export function OnThisPageRail() {
  const { pathname } = useLocation();
  const { scrollTo } = useSmoothScroll();
  const isHome = pathname === "/";

  const sectionIds = useMemo(
    () => HOME_SIDE_RAIL_ITEMS.map((item) => item.id),
    []
  );

  const activeId = useScrollSpy(sectionIds, 180, isHome);

  if (!isHome) return null;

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

  return (
    <aside
      aria-label="On this page"
      className="group fixed left-[calc(50%+400px)] top-[24vh] z-30 hidden w-10 transition-[width] duration-300 ease-out focus-within:w-[170px] hover:w-[170px] xl:block"
    >
      <div className="mb-2 h-6 overflow-hidden whitespace-nowrap px-2">
        <span className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-[var(--soft)] opacity-0 transition-opacity duration-200 group-focus-within:opacity-100 group-hover:opacity-100">
          On this page
        </span>
      </div>

      <nav className="flex flex-col gap-[2px]">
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
              className={`group/item flex h-8 w-full items-center gap-2.5 overflow-hidden whitespace-nowrap rounded-md px-2 font-sans text-[12px] transition-all duration-200 ${
                isActive
                  ? "bg-[var(--hover)] text-[var(--fg)]"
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
    </aside>
  );
}
