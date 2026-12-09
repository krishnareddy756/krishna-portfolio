import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Container } from "./Container";
import { SectionBand } from "./SectionBand";
import { StripedSpacer } from "./StripedSpacer";
import { useSmoothScroll } from "../../context/SmoothScrollContext";
import { useISTClock } from "../../hooks/useISTClock";
import { FOOTER_QUOTES } from "../../data/quotes";
import { PROFILE } from "../../data/profile";

export function Footer() {
  const [quoteIndex, setQuoteIndex] = useState(0);
  const { pathname } = useLocation();
  const { scrollTo } = useSmoothScroll();
  const istTime = useISTClock(PROFILE.timezone, "IST");

  useEffect(() => {
    const interval = window.setInterval(() => {
      setQuoteIndex((prev) => (prev + 1) % FOOTER_QUOTES.length);
    }, 6000);
    return () => window.clearInterval(interval);
  }, []);

  const activeQuote = FOOTER_QUOTES[quoteIndex] ?? FOOTER_QUOTES[0];
  const currentYear = new Date().getFullYear();

  const handleLetsTalkClick = () => {
    if (pathname === "/contact") {
      scrollTo(0, { immediate: false });
    }
  };

  return (
    <footer className="w-full">
      <StripedSpacer h="h-12" />
      <SectionBand title="Scrolled Too Far" />

      <Container className="px-6 py-10 text-center sm:px-8">
        <p className="text-[14px] text-[var(--muted)]">
          If you&apos;ve read this far, you might be interested in collaborating
          or building something great.
        </p>
        <Link
          to="/contact"
          onClick={handleLetsTalkClick}
          className="group mt-5 inline-flex items-center gap-2 rounded-lg bg-[var(--fg)] px-5 py-2.5 text-[13px] font-semibold text-[var(--bg)] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--fg)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)]"
        >
          Let&apos;s Talk
          <ArrowRight
            className="size-3.5 transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>
      </Container>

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
