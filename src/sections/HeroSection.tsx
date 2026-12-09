import { useEffect, useState, type KeyboardEvent, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Eye, MapPin, RotateCw, Search } from "lucide-react";
import { Container } from "../components/layout/Container";
import { useVisitor } from "../context/VisitorContext";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { PROFILE } from "../data/profile";

interface HeroSectionProps {
  onOpenPalette?: () => void;
  floatingSlot?: ReactNode;
}

export function HeroSection({ onOpenPalette, floatingSlot }: HeroSectionProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [imageIndex, setImageIndex] = useState(0);
  const { count, isLoading } = useVisitor();
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || PROFILE.rotatingRoles.length <= 1) return undefined;
    const interval = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.rotatingRoles.length);
    }, 3200);
    return () => window.clearInterval(interval);
  }, [reducedMotion]);

  const switchProfileImage = () => {
    const next = (imageIndex + 1) % PROFILE.profileImages.length;
    setImageIndex(next);
    window.dispatchEvent(
      new CustomEvent("profileImageChanged", { detail: next })
    );
  };

  const handleAvatarKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      switchProfileImage();
    }
  };

  const currentRole =
    PROFILE.rotatingRoles[roleIndex] ?? PROFILE.rotatingRoles[0];
  const currentImage =
    PROFILE.profileImages[imageIndex] ?? PROFILE.profileImages[0];

  return (
    <section className="relative">
      {floatingSlot}

      {/* Starry Night GIF Banner */}
      <Container>
        <div className="relative h-36 overflow-hidden border border-[var(--line)] bg-neutral-950 sm:h-44">
          <img
            src={PROFILE.bannerImage}
            alt="Starry Night banner"
            loading="eager"
            decoding="async"
            className="h-full w-full object-cover object-center opacity-90 transition-opacity duration-300 hover:opacity-100"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--bg)]/40 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-20 [background-image:repeating-linear-gradient(0deg,rgba(255,255,255,0.05)_0,rgba(255,255,255,0.05)_1px,transparent_1px,transparent_5px)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-30 [background-image:repeating-linear-gradient(90deg,rgba(0,0,0,0.12)_0,rgba(0,0,0,0.12)_1px,transparent_1px,transparent_28px)]"
          />
        </div>
      </Container>

      {/* Profile Header Row */}
      <Container className="px-6 py-6 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="flex flex-col items-center justify-between gap-6 text-center sm:flex-row sm:items-center sm:text-left"
        >
          <div className="flex flex-col items-center gap-5 text-center sm:flex-row sm:items-center sm:text-left">
            {/* Dual-Avatar Switcher with CRT Scanline */}
            <div
              role="button"
              tabIndex={0}
              aria-label="Switch profile image"
              data-cursor-label="click to switch profile image"
              onClick={switchProfileImage}
              onKeyDown={handleAvatarKeyDown}
              className="group relative grid size-20 shrink-0 cursor-pointer select-none place-items-center overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--chip)] shadow-md animate-fade-up"
            >
              <img
                src={currentImage}
                alt={PROFILE.name}
                loading="eager"
                decoding="async"
                className="pointer-events-none h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 overflow-hidden rounded-xl bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%)] bg-[length:100%_4px] opacity-[0.18] transition-opacity group-hover:opacity-30"
              >
                <div className="animate-scanline absolute inset-0 h-1 bg-white/20 blur-[1px]" />
              </div>
              <button
                type="button"
                aria-label="Switch profile image"
                onClick={(event) => {
                  event.stopPropagation();
                  switchProfileImage();
                }}
                className="absolute right-1 top-1 z-20 cursor-pointer rounded-full border border-[var(--line)] bg-[var(--chip)] p-1 text-[var(--muted)] opacity-0 shadow-sm transition-all hover:scale-110 hover:text-[var(--fg)] group-hover:opacity-100 sm:opacity-100"
              >
                <RotateCw size={10} strokeWidth={2} aria-hidden="true" />
              </button>
            </div>

            {/* Identity, Rotating Role & Live Metadata */}
            <div>
              <h1 className="text-glitch font-serif text-3xl leading-none tracking-tight text-[var(--fg)] sm:text-[38px]">
                {PROFILE.name}
              </h1>

              <div className="mt-1 h-[20px] overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={roleIndex}
                    initial={{ y: 12, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -12, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className="font-mono text-[13px] text-[var(--muted)]"
                  >
                    {currentRole}
                  </motion.p>
                </AnimatePresence>
              </div>

              <p className="mt-1 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 font-mono text-[11px] text-[var(--soft)] sm:justify-start">
                <span className="flex items-center gap-1">
                  <MapPin size={12} className="shrink-0" aria-hidden="true" />
                  {PROFILE.location}
                </span>
                <span aria-hidden="true">·</span>
                <span className="flex items-center gap-1">
                  <Eye size={12} className="shrink-0" aria-hidden="true" />
                  {isLoading
                    ? "..."
                    : `${(count ?? 0).toLocaleString()} views`}
                </span>
              </p>
            </div>
          </div>

          {onOpenPalette && (
            <button
              type="button"
              onClick={onOpenPalette}
              data-cursor-label="open command palette"
              aria-label="Open command palette"
              className="flex cursor-pointer items-center gap-2 rounded-lg border border-[var(--line)] bg-[var(--chip)] px-3 py-1.5 font-mono text-[11px] text-[var(--muted)] shadow-sm transition-colors hover:border-[var(--soft)] hover:text-[var(--fg)]"
            >
              <Search size={14} aria-hidden="true" />
              <span>⌘K</span>
            </button>
          )}
        </motion.div>
      </Container>
    </section>
  );
}
