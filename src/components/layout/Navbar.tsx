import { useEffect, useState, type MouseEvent } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Moon, Search, Sun, X } from "lucide-react";
import { Container } from "./Container";
import { useTheme } from "../../context/ThemeContext";
import { useScrolled } from "../../hooks/useScrolled";
import { PRIMARY_NAV_ITEMS } from "../../data/navigation";
import { PROFILE } from "../../data/profile";

interface NavbarProps {
  onOpenPalette?: () => void;
}

export function Navbar({ onOpenPalette }: NavbarProps) {
  const { theme, toggleTheme } = useTheme();
  const { pathname } = useLocation();
  const scrolled = useScrolled(10);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isDark = theme === "dark";

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen]);

  const handleThemeClick = (event: MouseEvent<HTMLButtonElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    toggleTheme({
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    });
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 mx-auto transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          scrolled
            ? "mt-2 w-[763px] max-w-[calc(100%-24px)] border border-[var(--line)] bg-[var(--bg)]/90 shadow-2xl backdrop-blur-md"
            : "mt-0 w-full rounded-none border-b border-[var(--line)] bg-[var(--bg)]/85 shadow-none backdrop-blur-md"
        }`}
      >
        <Container className="flex items-center justify-between px-6 py-4 sm:px-8">
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="font-serif text-xl tracking-wide text-[var(--fg)] transition-opacity hover:opacity-80"
          >
            {PROFILE.firstName}
          </Link>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-5 text-[13px] text-[var(--muted)] sm:flex"
          >
            {PRIMARY_NAV_ITEMS.map((item) => {
              const active = pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  aria-current={active ? "page" : undefined}
                  className={`group relative transition-colors hover:text-[var(--fg)] ${
                    active ? "font-semibold text-[var(--fg)]" : ""
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute -bottom-0.5 left-0 h-px w-full bg-current transition-transform duration-300 group-hover:origin-left group-hover:scale-x-100 ${
                      active
                        ? "origin-left scale-x-100"
                        : "origin-right scale-x-0"
                    }`}
                  />
                </Link>
              );
            })}

            {onOpenPalette && (
              <button
                type="button"
                aria-label="Search Command Palette"
                data-cursor-label="open command palette"
                onClick={onOpenPalette}
                className="grid size-7 cursor-pointer place-items-center rounded-full border border-[var(--line)] text-[var(--muted)] transition-all duration-300 hover:text-[var(--fg)]"
              >
                <Search className="size-3.5" aria-hidden="true" />
              </button>
            )}

            <button
              type="button"
              aria-label="Toggle theme"
              onClick={handleThemeClick}
              className="grid size-7 cursor-pointer place-items-center rounded-full border border-[var(--line)] text-[var(--muted)] transition-all duration-300 hover:rotate-45 hover:text-[var(--fg)]"
            >
              {isDark ? (
                <Sun className="size-3.5" aria-hidden="true" />
              ) : (
                <Moon className="size-3.5" aria-hidden="true" />
              )}
            </button>
          </nav>

          <div className="flex items-center gap-3 sm:hidden">
            {onOpenPalette && (
              <button
                type="button"
                aria-label="Search Command Palette"
                onClick={onOpenPalette}
                className="grid size-8 cursor-pointer place-items-center rounded-full border border-[var(--line)] text-[var(--muted)] hover:text-[var(--fg)]"
              >
                <Search className="size-4" aria-hidden="true" />
              </button>
            )}

            <button
              type="button"
              aria-label="Toggle theme"
              onClick={handleThemeClick}
              className="grid size-8 cursor-pointer place-items-center rounded-full border border-[var(--line)] text-[var(--muted)] hover:text-[var(--fg)]"
            >
              {isDark ? (
                <Sun className="size-4" aria-hidden="true" />
              ) : (
                <Moon className="size-4" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              aria-label="Toggle Mobile Menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="grid size-8 cursor-pointer place-items-center rounded-full border border-[var(--line)] text-[var(--muted)] hover:text-[var(--fg)]"
            >
              {mobileOpen ? (
                <X className="size-4" aria-hidden="true" />
              ) : (
                <Menu className="size-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </Container>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="absolute top-full left-0 z-50 w-full overflow-hidden border-b border-[var(--line)] bg-[var(--bg)] shadow-lg sm:hidden"
            >
              <nav
                aria-label="Mobile navigation"
                className="flex flex-col space-y-4 px-6 py-6 font-serif text-lg"
              >
                {PRIMARY_NAV_ITEMS.map((item) => {
                  const active = pathname === item.path;
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center gap-2 border-b border-dashed border-[var(--line)]/50 pb-2.5 transition-colors ${
                        active
                          ? "font-semibold text-[var(--fg)]"
                          : "text-[var(--muted)]"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`size-1.5 rounded-full bg-[var(--fg)] ${
                          active ? "opacity-100" : "opacity-0"
                        }`}
                      />
                      {item.label}
                    </Link>
                  );
                })}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
      <div className="h-[64px]" aria-hidden="true" />
    </>
  );
}
