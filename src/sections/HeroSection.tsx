import { useEffect, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowUpRight,
  Briefcase,
  Eye,
  FileText,
  Mail,
  MapPin,
  RotateCw,
  Search,
} from "lucide-react";
import { Container } from "../components/layout/Container";
import { useVisitor } from "../context/VisitorContext";
import { useSmoothScroll } from "../context/SmoothScrollContext";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { PROFILE } from "../data/profile";

interface HeroSectionProps {
  onOpenPalette?: () => void;
  floatingSlot?: ReactNode;
}

export function HeroSection({ onOpenPalette, floatingSlot }: HeroSectionProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [imageIndex, setImageIndex] = useState(0);
  const [bannerIndex, setBannerIndex] = useState(0);
  const { count, isLoading } = useVisitor();
  const { scrollTo } = useSmoothScroll();
  const reducedMotion = useReducedMotion();

  const banners = PROFILE.bannerImages;

  useEffect(() => {
    if (reducedMotion || PROFILE.rotatingRoles.length <= 1) return undefined;
    const interval = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.rotatingRoles.length);
    }, 3200);
    return () => window.clearInterval(interval);
  }, [reducedMotion]);

  useEffect(() => {
    if (reducedMotion || banners.length <= 1) return undefined;
    const interval = window.setInterval(() => {
      setBannerIndex((prev) => (prev + 1) % banners.length);
    }, 5000);
    return () => window.clearInterval(interval);
  }, [reducedMotion, banners.length, bannerIndex]);

  const switchProfileImage = () => {
    const next = (imageIndex + 1) % PROFILE.profileImages.length;
    setImageIndex(next);
    window.dispatchEvent(
      new CustomEvent("profileImageChanged", { detail: next })
    );
  };

  const handleScrollToProjects = () => {
    const target = document.getElementById("projects");
    if (target) {
      scrollTo(target, { offset: -72 });
    }
  };

  const currentRole =
    PROFILE.rotatingRoles[roleIndex] ?? PROFILE.rotatingRoles[0];
  const currentImage =
    PROFILE.profileImages[imageIndex] ?? PROFILE.profileImages[0];
  const currentBanner = banners[bannerIndex] ?? {
    src: PROFILE.bannerImage,
    alt: "Developer desk banner",
    label: "Sleeping",
  };

  return (
    <section aria-label="Introduction" className="relative">
      {floatingSlot}

      {/* Cycling Pixel-Art Developer Banner with smooth crossfade */}
      <Container className="z-10">
        <div className="relative h-40 overflow-hidden border-b border-[var(--line)] bg-neutral-950 sm:h-48">
          <AnimatePresence initial={false} mode="sync">
            <motion.img
              key={currentBanner.src}
              src={currentBanner.src}
              alt={currentBanner.alt}
              loading={bannerIndex === 0 ? "eager" : "lazy"}
              decoding="async"
              fetchPriority={bannerIndex === 0 ? "high" : "auto"}
              initial={reducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 0.92 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reducedMotion ? 0 : 0.7, ease: "easeInOut" }}
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
          </AnimatePresence>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[var(--bg)] via-[var(--bg)]/25 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 opacity-15 [background-image:repeating-linear-gradient(0deg,rgba(255,255,255,0.05)_0,rgba(255,255,255,0.05)_1px,transparent_1px,transparent_5px)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 opacity-20 [background-image:repeating-linear-gradient(90deg,rgba(0,0,0,0.12)_0,rgba(0,0,0,0.12)_1px,transparent_1px,transparent_28px)]"
          />

          {/* Subtle scene cycle indicator */}
          {banners.length > 1 && (
            <div
              role="group"
              aria-label="Hero banner scenes"
              className="absolute bottom-2.5 right-3 z-20 flex items-center gap-2 rounded-full border border-white/15 bg-black/55 px-2.5 py-1 backdrop-blur-md"
            >
              <span className="font-mono text-[9.5px] uppercase tracking-wider text-white/80">
                {currentBanner.label}
              </span>
              <div className="flex items-center gap-1">
                {banners.map((slide, idx) => {
                  const active = idx === bannerIndex;
                  return (
                    <button
                      key={slide.src}
                      type="button"
                      onClick={() => setBannerIndex(idx)}
                      aria-label={`Show ${slide.label} banner scene`}
                      aria-pressed={active}
                      className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white ${
                        active
                          ? "w-4 bg-white"
                          : "w-1.5 bg-white/40 hover:bg-white/75"
                      }`}
                    />
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </Container>

      {/* Editorial Hero Content */}
      <Container className="z-20 px-6 pb-8 pt-0 sm:px-8 sm:pb-10">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Top Row: Overlapping Avatar + Availability Pill & Quick Search */}
          <div className="flex flex-wrap items-end justify-between gap-4">
            <button
              type="button"
              onClick={switchProfileImage}
              aria-label="Switch profile photo"
              data-cursor-label="click to switch profile image"
              className="group relative z-30 -mt-12 grid size-24 shrink-0 cursor-pointer select-none place-items-center overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--chip)] shadow-lg ring-4 ring-[var(--bg)] transition-transform duration-300 hover:scale-[1.02] sm:-mt-14 sm:size-[104px]"
            >
              <img
                src={currentImage}
                alt={PROFILE.name}
                loading="eager"
                decoding="async"
                fetchPriority="high"
                className="pointer-events-none h-full w-full object-cover"
              />
              {/* Softened CRT texture */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.22)_50%)] bg-[length:100%_4px] opacity-[0.07] transition-opacity duration-300 group-hover:opacity-[0.14]"
              >
                <span className="animate-scanline absolute inset-0 block h-1 bg-white/20 blur-[1px]" />
              </span>
              <span
                aria-hidden="true"
                className="absolute right-1.5 top-1.5 z-20 flex size-5 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--bg)]/85 text-[var(--muted)] opacity-0 shadow-sm backdrop-blur-sm transition-all duration-200 group-hover:scale-105 group-hover:opacity-100 group-hover:text-[var(--fg)] sm:opacity-80"
              >
                <RotateCw size={10} strokeWidth={2} />
              </span>
            </button>

            <div className="flex flex-wrap items-center gap-2 pt-3">
              {PROFILE.status.available && (
                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 font-mono text-[10.5px] font-medium text-emerald-600 dark:text-emerald-400">
                  <span className="relative flex size-1.5" aria-hidden="true">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex size-1.5 rounded-full bg-emerald-500" />
                  </span>
                  <span>Open to opportunities</span>
                </span>
              )}

              {onOpenPalette && (
                <button
                  type="button"
                  onClick={onOpenPalette}
                  data-cursor-label="open command palette"
                  aria-label="Open command palette"
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--chip)] px-3 py-1 font-mono text-[10.5px] text-[var(--muted)] transition-colors hover:border-[var(--soft)] hover:text-[var(--fg)]"
                >
                  <Search size={12} aria-hidden="true" />
                  <span>⌘K</span>
                </button>
              )}
            </div>
          </div>

          {/* Crisp Display Headline + Rotating Role */}
          <div className="mt-5">
            <h1 className="font-serif text-[36px] font-normal leading-[1.02] tracking-tight text-[var(--fg)] sm:text-[46px]">
              {PROFILE.name}
            </h1>

            <div className="mt-1.5 h-[22px] overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.p
                  key={roleIndex}
                  initial={reducedMotion ? false : { y: 12, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={reducedMotion ? { opacity: 0 } : { y: -12, opacity: 0 }}
                  transition={{ duration: 0.28, ease: "easeOut" }}
                  className="font-mono text-[13px] font-medium text-[var(--muted)] sm:text-[13.5px]"
                >
                  {currentRole}
                </motion.p>
              </AnimatePresence>
            </div>

            <p className="mt-3.5 max-w-[60ch] text-[14.5px] leading-relaxed text-[var(--muted)] sm:text-[15px]">
              {PROFILE.tagline}
            </p>
          </div>

          {/* Metadata Strip */}
          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-[11px] text-[var(--soft)]">
            <span className="inline-flex items-center gap-1.5">
              <Briefcase size={12} className="shrink-0" aria-hidden="true" />
              <span>Infosys · Specialist Programmer L1</span>
            </span>
            <span aria-hidden="true" className="opacity-50">
              ·
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={12} className="shrink-0" aria-hidden="true" />
              <span>{PROFILE.location}</span>
            </span>
            <span aria-hidden="true" className="opacity-50">
              ·
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Eye size={12} className="shrink-0" aria-hidden="true" />
              <span>
                {isLoading ? "..." : `${(count ?? 0).toLocaleString()} views`}
              </span>
            </span>
          </div>

          {/* Primary & Secondary Action Bar */}
          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleScrollToProjects}
              className="group inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[var(--fg)] px-4 py-2.5 text-[12.5px] font-semibold text-[var(--bg)] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:opacity-90"
            >
              <span>View Projects</span>
              <ArrowDownRight
                size={14}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
              />
            </button>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-lg border border-[var(--line)] bg-[var(--chip)] px-4 py-2.5 text-[12.5px] font-medium text-[var(--fg)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--soft)] hover:bg-[var(--hover)]"
            >
              <Mail size={13.5} aria-hidden="true" />
              <span>Get in Touch</span>
            </Link>

            {PROFILE.socials.resume && (
              <a
                href={PROFILE.socials.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 rounded-lg border border-[var(--line)] bg-transparent px-3.5 py-2.5 font-mono text-[12px] text-[var(--muted)] transition-all duration-200 hover:border-[var(--soft)] hover:text-[var(--fg)]"
              >
                <FileText size={13.5} aria-hidden="true" />
                <span>Resume</span>
                <ArrowUpRight
                  size={13}
                  aria-hidden="true"
                  className="text-[var(--soft)] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--fg)]"
                />
              </a>
            )}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
