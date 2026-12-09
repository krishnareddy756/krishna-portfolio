import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  Award,
  BookOpen,
  Briefcase,
  Check,
  Compass,
  Copy,
  ExternalLink,
  GitMerge,
  Globe,
  Mail,
  Moon,
  Search,
  Sun,
  Terminal,
} from "lucide-react";
import { useTheme } from "../../context/ThemeContext";
import { useBodyScrollLock } from "../../hooks/useBodyScrollLock";
import { PROFILE } from "../../data/profile";
import { PROJECTS } from "../../data/projects";
import { OPEN_SOURCE_CONTRIBUTIONS } from "../../data/experience";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

type CommandCategory = "navigation" | "projects" | "actions";

interface PaletteCommand {
  id: string;
  category: CommandCategory;
  title: string;
  subtitle: string;
  icon: ReactNode;
  action: () => void;
}

const CATEGORY_ORDER: readonly CommandCategory[] = [
  "navigation",
  "projects",
  "actions",
];

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  useBodyScrollLock(open);

  const closePalette = useCallback(() => {
    onClose();
  }, [onClose]);

  const handleCopyEmail = useCallback(() => {
    if (navigator.clipboard?.writeText) {
      void navigator.clipboard.writeText(PROFILE.email).catch(() => {});
    }
    setCopied(true);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopied(false);
      copyTimerRef.current = null;
      closePalette();
    }, 1000);
  }, [closePalette]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  // Reset state, capture previous focus, and focus search input when opening
  useEffect(() => {
    if (open) {
      previousFocusRef.current =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null;
      setQuery("");
      setActiveIndex(0);
      setCopied(false);
      const focusTimer = window.setTimeout(() => {
        inputRef.current?.focus();
      }, 50);
      return () => window.clearTimeout(focusTimer);
    }

    if (previousFocusRef.current) {
      previousFocusRef.current.focus();
      previousFocusRef.current = null;
    }
    return undefined;
  }, [open]);

  const commands = useMemo<PaletteCommand[]>(() => {
    const go = (target: string) => {
      navigate(target);
      closePalette();
    };

    const navCommands: PaletteCommand[] = [
      {
        id: "nav-home",
        category: "navigation",
        title: "Go to Home",
        subtitle: "Overview, highlights, and recent code",
        icon: <Compass size={16} aria-hidden="true" />,
        action: () => go("/"),
      },
      {
        id: "nav-about",
        category: "navigation",
        title: "Go to About",
        subtitle: "Bio, experience, and full skills matrix",
        icon: <Terminal size={16} aria-hidden="true" />,
        action: () => go("/#about"),
      },
      {
        id: "nav-projects",
        category: "navigation",
        title: "Go to Projects",
        subtitle: "Browse all projects & live demos",
        icon: <Globe size={16} aria-hidden="true" />,
        action: () => go("/projects"),
      },
      {
        id: "nav-certifications",
        category: "navigation",
        title: "Go to Certifications & Education",
        subtitle: "Certifications, credentials, degrees, and academic records",
        icon: <Award size={16} aria-hidden="true" />,
        action: () => go("/certifications"),
      },
      {
        id: "nav-experience",
        category: "navigation",
        title: "Go to Experience",
        subtitle: "Engineering experience & freelance work",
        icon: <Briefcase size={16} aria-hidden="true" />,
        action: () => go("/experience"),
      },
    ];

    if (OPEN_SOURCE_CONTRIBUTIONS.length > 0) {
      navCommands.push({
        id: "nav-opensource",
        category: "navigation",
        title: "Go to Open Source",
        subtitle: `${OPEN_SOURCE_CONTRIBUTIONS.length}+ merged pull requests & contributions`,
        icon: <GitMerge size={16} aria-hidden="true" />,
        action: () => go("/#opensource"),
      });
    }

    navCommands.push(
      {
        id: "nav-writing",
        category: "navigation",
        title: "Go to Writing",
        subtitle: "Technical articles & blog posts",
        icon: <BookOpen size={16} aria-hidden="true" />,
        action: () => go("/writing"),
      },
      {
        id: "nav-contact",
        category: "navigation",
        title: "Go to Contact",
        subtitle: "Social links, email, and contact form",
        icon: <Mail size={16} aria-hidden="true" />,
        action: () => go("/contact"),
      }
    );

    const projectCommands: PaletteCommand[] = PROJECTS.map((project) => ({
      id: `project-${project.title.toLowerCase()}`,
      category: "projects",
      title: `View ${project.title}`,
      subtitle: project.blurb,
      icon: <Globe size={16} aria-hidden="true" />,
      action: () =>
        go(`/projects?search=${encodeURIComponent(project.title)}`),
    }));

    const isDark = theme === "dark";
    const actionCommands: PaletteCommand[] = [
      {
        id: "action-theme",
        category: "actions",
        title: isDark ? "Switch to Light Theme" : "Switch to Dark Theme",
        subtitle: isDark ? "Go light mode" : "Go dark mode",
        icon: isDark ? (
          <Sun size={16} aria-hidden="true" />
        ) : (
          <Moon size={16} aria-hidden="true" />
        ),
        action: () => {
          toggleTheme();
          closePalette();
        },
      },
      {
        id: "action-leetcode",
        category: "actions",
        title: "Open LeetCode Profile",
        subtitle: PROFILE.socials.leetcode,
        icon: <Globe size={16} aria-hidden="true" />,
        action: () => {
          window.open(PROFILE.socials.leetcode, "_blank", "noopener,noreferrer");
          closePalette();
        },
      },
    ];

    if (PROFILE.socials.resume) {
      actionCommands.push({
        id: "action-resume",
        category: "actions",
        title: "View Resume",
        subtitle: "Google Drive PDF",
        icon: <ExternalLink size={16} aria-hidden="true" />,
        action: () => {
          window.open(PROFILE.socials.resume, "_blank", "noopener,noreferrer");
          closePalette();
        },
      });
    }

    actionCommands.push({
      id: "action-copy-email",
      category: "actions",
      title: copied ? "Copied!" : "Copy Email Address",
      subtitle: PROFILE.email,
      icon: copied ? (
        <Check size={16} className="text-emerald-500" aria-hidden="true" />
      ) : (
        <Copy size={16} aria-hidden="true" />
      ),
      action: handleCopyEmail,
    });

    return [...navCommands, ...projectCommands, ...actionCommands];
  }, [theme, copied, navigate, toggleTheme, closePalette, handleCopyEmail]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (cmd) =>
        cmd.title.toLowerCase().includes(q) ||
        cmd.subtitle.toLowerCase().includes(q) ||
        cmd.category.toLowerCase().includes(q)
    );
  }, [commands, query]);

  const grouped = useMemo(() => {
    return CATEGORY_ORDER.map((category) => ({
      category,
      items: filtered.filter((item) => item.category === category),
    })).filter((group) => group.items.length > 0);
  }, [filtered]);

  // Flat list in rendered group order so keyboard index always matches visual order
  const flatOrdered = useMemo(
    () => grouped.flatMap((group) => group.items),
    [grouped]
  );

  useEffect(() => {
    if (activeIndex >= flatOrdered.length) {
      setActiveIndex(0);
    }
  }, [activeIndex, flatOrdered.length]);

  // Keyboard navigation while open
  useEffect(() => {
    if (!open) return undefined;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closePalette();
        return;
      }

      if (flatOrdered.length === 0) return;

      if (event.key === "ArrowDown") {
        event.preventDefault();
        setActiveIndex((prev) => (prev + 1) % flatOrdered.length);
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        setActiveIndex(
          (prev) => (prev - 1 + flatOrdered.length) % flatOrdered.length
        );
      } else if (event.key === "Home") {
        event.preventDefault();
        setActiveIndex(0);
      } else if (event.key === "End") {
        event.preventDefault();
        setActiveIndex(flatOrdered.length - 1);
      } else if (event.key === "Enter") {
        event.preventDefault();
        flatOrdered[activeIndex]?.action();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, flatOrdered, activeIndex, closePalette]);

  // Keep active command scrolled into view
  useEffect(() => {
    if (!open) return;
    const container = listRef.current;
    if (!container) return;
    const activeEl = container.querySelector<HTMLElement>('[data-active="true"]');
    activeEl?.scrollIntoView({ block: "nearest" });
  }, [open, activeIndex]);

  if (typeof document === "undefined") return null;

  let runningIndex = -1;

  return createPortal(
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[100] flex items-start justify-center px-4 pt-[15vh]"
          role="dialog"
          aria-modal="true"
          aria-label="Command Palette"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={closePalette}
            className="fixed inset-0 bg-neutral-950/80 backdrop-blur-md"
            aria-hidden="true"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="relative z-10 flex max-h-[60vh] w-full max-w-lg flex-col overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900/95 shadow-2xl backdrop-blur-xl"
          >
            <div className="flex items-center gap-2.5 border-b border-neutral-800 px-4 py-3.5">
              <Search
                className="shrink-0 text-neutral-400"
                size={18}
                aria-hidden="true"
              />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setActiveIndex(0);
                }}
                placeholder="Search pages, projects, or actions..."
                aria-label="Search commands"
                className="w-full border-none bg-transparent text-sm text-neutral-100 outline-none placeholder:text-neutral-500"
              />
              <kbd className="hidden rounded-md border border-neutral-700 bg-neutral-800 px-1.5 py-0.5 font-mono text-[10px] text-neutral-400 sm:inline-block">
                ESC
              </kbd>
            </div>

            <div
              ref={listRef}
              data-lenis-prevent
              className="flex-1 divide-y divide-neutral-800/40 overflow-y-auto overscroll-contain py-2"
            >
              {flatOrdered.length === 0 ? (
                <div className="px-4 py-8 text-center font-mono text-xs text-neutral-500">
                  No commands matched &ldquo;{query}&rdquo;
                </div>
              ) : (
                grouped.map((group) => (
                  <div
                    key={group.category}
                    className="py-2 first:pt-0 last:pb-0"
                  >
                    <h4 className="px-4 py-1.5 font-mono text-[9px] font-semibold uppercase tracking-wider text-neutral-500">
                      {group.category}
                    </h4>
                    <div className="mt-1 flex flex-col gap-0.5 px-2">
                      {group.items.map((item) => {
                        runningIndex += 1;
                        const itemIdx = runningIndex;
                        const isActive = itemIdx === activeIndex;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            data-active={isActive ? "true" : "false"}
                            onClick={item.action}
                            onMouseEnter={() => setActiveIndex(itemIdx)}
                            className={`flex w-full items-center gap-3.5 rounded-xl border px-3.5 py-2.5 text-left transition-all duration-150 ${
                              isActive
                                ? "border-neutral-700 bg-neutral-800 text-white shadow-sm"
                                : "border-transparent text-neutral-300 hover:bg-neutral-800/50"
                            }`}
                          >
                            <span
                              className={`shrink-0 ${
                                isActive ? "text-white" : "text-neutral-400"
                              }`}
                            >
                              {item.icon}
                            </span>
                            <div className="min-w-0 flex-1">
                              <p className="truncate text-xs font-semibold leading-tight">
                                {item.title}
                              </p>
                              <p
                                className={`mt-0.5 truncate text-[10px] leading-tight ${
                                  isActive
                                    ? "text-neutral-300"
                                    : "text-neutral-400"
                                }`}
                              >
                                {item.subtitle}
                              </p>
                            </div>
                            {isActive && (
                              <ExternalLink
                                size={12}
                                className="shrink-0 text-white opacity-60"
                                aria-hidden="true"
                              />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="flex items-center justify-between border-t border-neutral-800 bg-neutral-950/60 px-4 py-2.5 font-mono text-[9px] text-neutral-500">
              <div className="flex gap-2">
                <span>↑↓ navigate</span>
                <span>•</span>
                <span>Enter select</span>
              </div>
              <span>ESC close</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}
