import {
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Fingerprint } from "lucide-react";
import { Container } from "./Container";
import { SectionBand } from "./SectionBand";
import { StripedSpacer } from "./StripedSpacer";
import { useISTClock } from "../../hooks/useISTClock";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { FOOTER_QUOTES, THUMBPRINT_URL } from "../../data/quotes";
import { PROFILE } from "../../data/profile";

interface ThumbprintStamp {
  id: number;
  x: number;
  y: number;
  rotation: number;
}

export function Footer() {
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [stamps, setStamps] = useState<ThumbprintStamp[]>([]);
  const lastPosRef = useRef<{ x: number; y: number } | null>(null);
  const timeoutsRef = useRef<Set<number>>(new Set());
  const thumbAreaRef = useRef<HTMLDivElement | null>(null);
  const istTime = useISTClock(PROFILE.timezone, "IST");
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const interval = window.setInterval(() => {
      setQuoteIndex((prev) => (prev + 1) % FOOTER_QUOTES.length);
    }, 6000);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    const activeTimeouts = timeoutsRef.current;
    return () => {
      activeTimeouts.forEach((id) => window.clearTimeout(id));
      activeTimeouts.clear();
    };
  }, []);

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (reducedMotion || event.pointerType !== "mouse") return;
    const container = thumbAreaRef.current;
    if (!container) return;

    const rect = container.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    if (lastPosRef.current) {
      const dist = Math.hypot(
        x - lastPosRef.current.x,
        y - lastPosRef.current.y
      );
      if (dist < 44) return;
    }

    lastPosRef.current = { x, y };
    const id = Date.now() + Math.random();
    const rotation = Math.random() * 28 - 14;

    setStamps((prev) => [...prev.slice(-14), { id, x, y, rotation }]);

    const timer = window.setTimeout(() => {
      setStamps((prev) => prev.filter((item) => item.id !== id));
      timeoutsRef.current.delete(timer);
    }, 1500);
    timeoutsRef.current.add(timer);
  };

  const handlePointerLeave = () => {
    lastPosRef.current = null;
  };

  const activeQuote = FOOTER_QUOTES[quoteIndex] ?? FOOTER_QUOTES[0];
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full">
      <StripedSpacer h="h-12" />
      <SectionBand title="Scrolled Too Far" />

      <Container className="px-6 py-10 text-center sm:px-8">
        <p className="text-[14px] text-[var(--muted)]">
          If you&apos;ve read this far, you might be interested in collaborating
          or building something great.
        </p>
        <a
          href={PROFILE.socials.email}
          className="group mt-5 inline-flex items-center gap-2 rounded-lg bg-[var(--fg)] px-5 py-2.5 text-[13px] font-semibold text-[var(--bg)] transition-transform duration-200 hover:-translate-y-0.5"
        >
          Let&apos;s Talk
          <ArrowRight
            className="size-3.5 transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </a>
      </Container>

      <div className="w-full border-t border-[var(--line)]">
        <Container className="px-6 sm:px-8">
          <div
            ref={thumbAreaRef}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            className="relative isolate overflow-hidden py-14 text-center"
          >
            <div
              className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
              aria-hidden="true"
            >
              <AnimatePresence>
                {stamps.map((stamp) => (
                  <motion.div
                    key={stamp.id}
                    className="absolute size-8 text-sky-400"
                    style={{
                      left: stamp.x,
                      top: stamp.y,
                      marginLeft: -16,
                      marginTop: -16,
                    }}
                    initial={{
                      opacity: 0,
                      scale: 0.72,
                      rotate: stamp.rotation - 6,
                    }}
                    animate={{
                      opacity: 0.34,
                      scale: 1,
                      rotate: stamp.rotation,
                    }}
                    exit={{ opacity: 0, scale: 1.08, y: -7 }}
                    transition={{ duration: 0.55, ease: "easeOut" }}
                  >
                    <Fingerprint className="size-full" strokeWidth={0.85} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            <div className="mt-4 flex justify-center">
              <a
                href={THUMBPRINT_URL}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 rounded-lg border border-[var(--line)] bg-[var(--bg)] px-4 py-2 text-[13px] font-semibold text-[var(--fg)] transition-colors duration-200 hover:border-sky-400/60 hover:text-sky-300"
              >
                <Fingerprint className="size-3.5" aria-hidden="true" />
                Leave your thumbprint
                <ArrowRight
                  className="size-3.5 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </Container>
      </div>

      <StripedSpacer className="border-t border-[var(--line)]" />

      <div className="w-full border-y border-[var(--line)]">
        <Container className="flex min-h-[160px] select-none flex-col items-center justify-center bg-[var(--bg)] px-8 py-12 text-center">
          <div className="flex min-h-[140px] w-full max-w-[580px] flex-col items-center justify-center overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={quoteIndex}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="flex flex-col items-center"
              >
                <span
                  aria-hidden="true"
                  className="font-serif text-4xl leading-none text-[var(--soft)]"
                >
                  &ldquo;
                </span>
                <p className="mx-auto -mt-2 max-w-md font-serif text-[20px] italic leading-snug text-[var(--fg)] sm:text-[22px]">
                  {activeQuote.text}
                </p>
                <p className="mt-4 font-mono text-[10px] font-bold uppercase tracking-[0.3em] text-[var(--soft)]">
                  — {activeQuote.author}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </Container>
      </div>

      <StripedSpacer h="h-5" />

      <div className="w-full border-t border-[var(--line)]">
        <Container className="border-b-0 px-6 py-8 text-center sm:px-8">
          <p className="text-[14.5px] text-[var(--muted)]">
            Designed &amp; Developed by{" "}
            <span className="font-semibold text-[var(--fg)]">
              {PROFILE.name}
            </span>
          </p>
          <p className="mt-1.5 font-mono text-[12px] text-[var(--soft)]">
            © {currentYear} All rights reserved.
          </p>
          <p className="mt-2.5 flex items-center justify-center gap-2 font-mono text-[12px] text-[var(--soft)]">
            <span className="relative flex size-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
            </span>
            {PROFILE.location} · {istTime}
          </p>
        </Container>
      </div>
    </footer>
  );
}
