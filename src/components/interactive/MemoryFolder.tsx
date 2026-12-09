import {
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { MemoryBoard } from "./MemoryBoard";
import { useBodyScrollLock } from "../../hooks/useBodyScrollLock";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { FOLDER_CARDS } from "../../data/memories";
import type { FolderCardItem } from "../../types/portfolio";

type FolderColor = "black" | "white" | "blue";
type FolderSize = "sm" | "md" | "lg";

interface MemoryFolderProps {
  color?: FolderColor;
  size?: FolderSize;
  className?: string;
  "data-cursor-label"?: string;
}

const BASE_WIDTH = 321;
const BASE_HEIGHT = 270;

const FLAP_PATH =
  "M0 25C0 11.1929 11.1929 0 25 0H136.084C143.044 0 149.689 2.90139 154.42 8.00608L178.08 33.5343C182.811 38.639 189.456 41.5404 196.416 41.5404H296C309.807 41.5404 321 52.7333 321 66.5404V216C321 229.807 309.807 241 296 241H25C11.1929 241 0 229.807 0 216V25Z";

const SIZE_SCALES: Record<FolderSize, number> = {
  sm: 0.65,
  md: 1,
  lg: 1.35,
};

const FOLDER_THEMES: Record<
  FolderColor,
  {
    backFill: string;
    backInsetShadow: string;
    flapFill: string;
    flapOpacity: number;
    flapStroke: string;
    filterMatrix: string;
  }
> = {
  black: {
    backFill: "black",
    backInsetShadow: "inset 0 0 6px 2px rgba(255,255,255,0.37)",
    flapFill: "#292929",
    flapOpacity: 0.25,
    flapStroke: "#979797",
    filterMatrix: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.08 0",
  },
  white: {
    backFill: "#ffffff",
    backInsetShadow: "inset 0 0 6px 2px rgba(178,178,178,0.25)",
    flapFill: "#f5f5f5",
    flapOpacity: 0.85,
    flapStroke: "#d4d4d4",
    filterMatrix: "0 0 0 0 0.6 0 0 0 0 0.6 0 0 0 0 0.6 0 0 0 0.15 0",
  },
  blue: {
    backFill: "#50B1FD",
    backInsetShadow: "inset 0 0 6px 2px rgba(255,255,255,0.35)",
    flapFill: "#3a9ae8",
    flapOpacity: 0.45,
    flapStroke: "#7ec8ff",
    filterMatrix: "0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.12 0",
  },
};

const CARD_TRANSFORMS = [
  {
    y: { open: -160, hover: -30, rest: -10 },
    x: { open: 70, rest: 40 },
    rotate: { open: 18, hover: 14, rest: 10 },
    delay: { open: 0.1, hover: 0.12, rest: 0 },
  },
  {
    y: { open: -180, hover: -35, rest: -20 },
    x: { open: 0, rest: 3 },
    rotate: { open: -3, hover: -1, rest: 2 },
    delay: { open: 0.05, hover: 0.06, rest: 0 },
  },
  {
    y: { open: -170, hover: -44, rest: -22 },
    x: { open: -65, rest: -40 },
    rotate: { open: -14, hover: -9, rest: -5 },
    delay: { open: 0, hover: 0, rest: 0 },
  },
] as const;

function FolderPolaroidCard({ card }: { card: FolderCardItem }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="relative"
      style={{ width: 164, height: 214 }}
    >
      <div className="relative h-full w-full overflow-hidden rounded-[20px] bg-[#f7f5ef] p-[9px] shadow-[0_8px_20px_rgba(0,0,0,0.18)]">
        <div className="relative h-[150px] w-full overflow-hidden rounded-[13px]">
          <img
            src={card.image}
            alt={card.title}
            draggable={false}
            loading="lazy"
            decoding="async"
            className="h-full w-full select-none object-cover"
          />
          <div className="absolute inset-0 bg-black/[0.08]" />
          <div className="absolute left-3 top-3 flex h-7 w-7 items-center justify-center rounded-full bg-white/75 shadow-sm backdrop-blur">
            <svg
              width={13}
              height={13}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-black/60"
              aria-hidden="true"
            >
              <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
              <circle cx="9" cy="9" r="2" />
              <path d="m21 15-5-5L5 21" />
            </svg>
          </div>
          <div className="pointer-events-none absolute inset-0 opacity-20">
            <div className="absolute -left-8 top-10 h-24 w-32 rotate-[-20deg] rounded-full bg-white/40 blur-xl" />
            <div className="absolute right-[-20px] top-[-10px] h-32 w-32 rounded-full bg-white/30 blur-2xl" />
            <div className="absolute bottom-[-20px] left-[-10px] h-24 w-40 rounded-full bg-black/20 blur-xl" />
          </div>
          <div className="pointer-events-none absolute bottom-5 left-1/2 -translate-x-1/2">
            <div className="relative h-16 w-16 rounded-full bg-white/30 blur-[1px]" />
            <div className="absolute bottom-[-12px] left-1/2 h-12 w-24 -translate-x-1/2 rounded-t-full bg-black/20 blur-[2px]" />
          </div>
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.12] mix-blend-overlay"
            style={{
              backgroundImage:
                "radial-gradient(circle, #000 0.6px, transparent 0.7px)",
              backgroundSize: "4px 4px",
            }}
          />
        </div>

        <div className="px-1.5 pt-2">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[8px] font-medium uppercase tracking-[0.12em] text-black/55">
              {card.title}
            </span>
            <span className="font-mono text-[7px] uppercase tracking-[0.08em] text-black/35">
              {card.date}
            </span>
          </div>
          <div className="mt-1.5 h-[3px] w-12 rounded-full bg-black/10" />
          <div className="mt-1 h-[3px] w-20 rounded-full bg-black/[0.06]" />
        </div>
      </div>
    </motion.div>
  );
}

export function MemoryFolder({
  color = "black",
  size = "md",
  className = "",
  "data-cursor-label": cursorLabel,
}: MemoryFolderProps) {
  const [hovered, setHovered] = useState(false);
  const [open, setOpen] = useState(false);
  const filterId = useId();
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const reducedMotion = useReducedMotion();

  useBodyScrollLock(open);

  useEffect(() => {
    if (open) {
      previousFocusRef.current =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null;
      const t = window.setTimeout(() => closeBtnRef.current?.focus(), 60);
      return () => window.clearTimeout(t);
    }

    if (previousFocusRef.current) {
      previousFocusRef.current.focus();
      previousFocusRef.current = null;
    }
    return undefined;
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event: KeyboardEvent | globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const scale = SIZE_SCALES[size];
  const theme = FOLDER_THEMES[color];

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setOpen(true);
    }
  };

  return (
    <>
      <div
        data-slot="folder"
        data-cursor-label={cursorLabel}
        role="button"
        tabIndex={0}
        aria-label="Open Memory Box"
        aria-expanded={open}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        onClick={() => setOpen(true)}
        onKeyDown={handleKeyDown}
        className={`absolute cursor-pointer select-none ${className}`}
        style={{
          width: BASE_WIDTH * scale,
          height: BASE_HEIGHT * scale,
          touchAction: "manipulation",
          WebkitTapHighlightColor: "transparent",
        }}
      >
        <div
          className="absolute left-1/2 top-1/2"
          style={{
            width: BASE_WIDTH,
            height: BASE_HEIGHT,
            transform: `translate(-50%, -50%) scale(${scale})`,
            perspective: `${800 * scale}px`,
          }}
        >
          {/* Back Panel */}
          <div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
            style={{
              width: BASE_WIDTH,
              height: BASE_HEIGHT,
              borderRadius: 25,
              backgroundColor: theme.backFill,
              boxShadow: theme.backInsetShadow,
            }}
          />

          {/* Three Polaroid Cards */}
          {FOLDER_CARDS.map((card, idx) => {
            const cfg = CARD_TRANSFORMS[idx] ?? CARD_TRANSFORMS[0];
            const y = open
              ? cfg.y.open
              : hovered
                ? cfg.y.hover
                : cfg.y.rest;
            const x = open ? cfg.x.open : cfg.x.rest;
            const rotate = open
              ? cfg.rotate.open
              : hovered
                ? cfg.rotate.hover
                : cfg.rotate.rest;
            const delay = open
              ? cfg.delay.open
              : hovered
                ? cfg.delay.hover
                : cfg.delay.rest;

            return (
              <motion.div
                key={card.id}
                className="absolute left-1/2 top-1/2 -ml-[82px] -mt-[107px]"
                animate={{ x, y, rotate }}
                transition={
                  reducedMotion
                    ? { duration: 0 }
                    : {
                        type: "spring",
                        stiffness: 120,
                        damping: 13,
                        delay,
                      }
                }
              >
                <FolderPolaroidCard card={card} />
              </motion.div>
            );
          })}

          {/* Front 3D Flap */}
          <motion.div
            className="absolute left-1 top-4 mt-4"
            style={{
              width: 321,
              height: 241,
              transformOrigin: "bottom center",
              transformStyle: "preserve-3d",
            }}
            animate={{ rotateX: open ? -55 : hovered ? -45 : -15 }}
            transition={
              reducedMotion
                ? { duration: 0 }
                : { type: "spring", stiffness: 120, damping: 14 }
            }
          >
            <div
              className="pointer-events-none absolute inset-0 backdrop-blur-[6px]"
              style={{ clipPath: `path('${FLAP_PATH}')` }}
            />
            <svg
              width={321}
              height={241}
              viewBox="0 0 321 241"
              fill="none"
              className="relative h-full w-full"
              aria-hidden="true"
            >
              <defs>
                <filter
                  id={filterId}
                  x="0"
                  y="0"
                  width="321"
                  height="241"
                  filterUnits="userSpaceOnUse"
                  colorInterpolationFilters="sRGB"
                >
                  <feFlood floodOpacity="0" result="BackgroundImageFix" />
                  <feBlend
                    mode="normal"
                    in="SourceGraphic"
                    in2="BackgroundImageFix"
                    result="shape"
                  />
                  <feColorMatrix
                    in="SourceAlpha"
                    type="matrix"
                    values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                    result="hardAlpha"
                  />
                  <feOffset dy="2" />
                  <feGaussianBlur stdDeviation="2.65" />
                  <feComposite
                    in2="hardAlpha"
                    operator="arithmetic"
                    k2="-1"
                    k3="1"
                  />
                  <feColorMatrix type="matrix" values={theme.filterMatrix} />
                  <feBlend
                    mode="normal"
                    in2="shape"
                    result="effect1_innerShadow"
                  />
                </filter>
              </defs>
              <g filter={`url(#${filterId})`}>
                <path
                  d={FLAP_PATH}
                  fill={theme.flapFill}
                  fillOpacity={theme.flapOpacity}
                />
              </g>
              <path
                d={FLAP_PATH}
                stroke={theme.flapStroke}
                strokeOpacity={0.75}
                strokeWidth={1}
              />
            </svg>
          </motion.div>
        </div>
      </div>

      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence mode="wait">
            {open && (
              <>
                <motion.div
                  key="memory-backdrop"
                  initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
                  animate={{ opacity: 1, backdropFilter: "blur(6px)" }}
                  exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => setOpen(false)}
                  className="fixed inset-0 z-[999998] bg-black/45 backdrop-blur-[6px]"
                  aria-hidden="true"
                />

                <motion.div
                  key="memory-modal"
                  role="dialog"
                  aria-modal="true"
                  aria-label="Memory Box"
                  initial={{
                    opacity: 0,
                    scale: 0.96,
                    filter: "blur(14px)",
                  }}
                  animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                  exit={{ opacity: 0, scale: 0.96, filter: "blur(14px)" }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => setOpen(false)}
                  className="fixed inset-x-0 bottom-0 z-[999999] flex h-[94vh] items-end justify-center px-3 pb-3 sm:px-5 sm:pb-5"
                >
                  <motion.div
                    data-memory-board-modal="true"
                    initial={{ y: 30, scale: 0.985, filter: "blur(8px)" }}
                    animate={{ y: 0, scale: 1, filter: "blur(0px)" }}
                    exit={{ y: 30, scale: 0.985, filter: "blur(8px)" }}
                    transition={{
                      type: "spring",
                      stiffness: 220,
                      damping: 27,
                      mass: 0.8,
                    }}
                    onClick={(event) => event.stopPropagation()}
                    className="relative h-full w-full max-w-[1600px] overflow-hidden rounded-[24px] border border-black/10 bg-white shadow-[0_25px_100px_rgba(0,0,0,0.35)]"
                  >
                    <motion.button
                      ref={closeBtnRef}
                      type="button"
                      aria-label="Close memory board"
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.25, duration: 0.25 }}
                      onClick={() => setOpen(false)}
                      className="absolute right-4 top-4 z-[1000000] flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-black/10 bg-white/90 text-black/60 shadow-md backdrop-blur transition hover:bg-white hover:text-black"
                    >
                      <svg
                        width={16}
                        height={16}
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M6 6l12 12" />
                        <path d="M18 6L6 18" />
                      </svg>
                    </motion.button>

                    <div
                      data-lenis-prevent
                      data-lenis-prevent-wheel
                      className="h-full w-full"
                    >
                      <MemoryBoard />
                    </div>
                  </motion.div>
                </motion.div>
              </>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}
