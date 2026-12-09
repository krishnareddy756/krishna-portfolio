import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { useSmoothScroll } from "../../context/SmoothScrollContext";
import {
  scanViewportDom,
  type ColumnBounds,
  type ScannedBox,
} from "./domScanner";
import "../../styles/preloader.css";

interface BlueprintPreloaderProps {
  duration?: number;
  accentColor?: string;
  backgroundColor?: string;
  onComplete?: () => void;
  onDone?: () => void;
  oncePerSession?: boolean;
}

type PreloaderPhase = "load" | "wipe" | "done";

const TEXT_REVEAL_THRESHOLD = 90;
const BOX_REVEAL_END = 76;
const BOX_REVEAL_START = 4;
const HOLD_AT_100_MS = 350;
const WIPE_DURATION_MS = 1100;
const WIPE_SETTLE_BUFFER_MS = 150;
const SCAN_DELAYS_MS = [250, 700, 1300, 2000, 2800] as const;
const BLOCKED_SCROLL_KEYS = new Set([
  " ",
  "ArrowUp",
  "ArrowDown",
  "PageUp",
  "PageDown",
  "Home",
  "End",
]);
const SESSION_KEY = "pl-seen";

function shouldSkipPreloader(oncePerSession: boolean): boolean {
  if (typeof window === "undefined") return true;
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
    return true;
  }
  if (oncePerSession) {
    try {
      if (window.sessionStorage.getItem(SESSION_KEY) === "1") return true;
    } catch {
      // Ignore sessionStorage restrictions
    }
  }
  return false;
}

function easeInOutQuad(k: number): number {
  return k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
}

export function BlueprintPreloader({
  duration = 3600,
  accentColor = "#ffffff",
  backgroundColor = "#0a0a0a",
  onComplete,
  onDone,
  oncePerSession = false,
}: BlueprintPreloaderProps) {
  const skipped = shouldSkipPreloader(oncePerSession);
  const [progress, setProgress] = useState<number>(0);
  const [phase, setPhase] = useState<PreloaderPhase>(skipped ? "done" : "load");
  const [boxes, setBoxes] = useState<ScannedBox[]>([]);
  const [column, setColumn] = useState<ColumnBounds | null>(null);

  const freezeScanRef = useRef<boolean>(false);
  const callbacksRef = useRef({ onComplete, onDone });
  callbacksRef.current = { onComplete, onDone };

  const { stop: stopLenis, start: startLenis } = useSmoothScroll();

  const finishCallbacks = useCallback(() => {
    callbacksRef.current.onComplete?.();
    callbacksRef.current.onDone?.();
  }, []);

  // Immediately notify parent when skipped (e.g. prefers-reduced-motion)
  useEffect(() => {
    if (skipped) {
      finishCallbacks();
    }
  }, [skipped, finishCallbacks]);

  // Lock scroll & hide scrollbars while preloader is active
  useLayoutEffect(() => {
    if (phase === "done") return undefined;

    stopLenis();

    const styleEl = document.createElement("style");
    styleEl.setAttribute("data-pl-scrollbar", "true");
    styleEl.textContent = `
      html { scrollbar-color: ${backgroundColor} ${backgroundColor} !important; }
      html::-webkit-scrollbar-thumb,
      html::-webkit-scrollbar-track,
      html::-webkit-scrollbar-corner,
      body::-webkit-scrollbar-thumb,
      body::-webkit-scrollbar-track,
      body::-webkit-scrollbar-corner {
        background: ${backgroundColor} !important;
        border-color: ${backgroundColor} !important;
        box-shadow: none !important;
      }
    `;
    document.head.appendChild(styleEl);

    const forceTop = () => {
      if (window.scrollY !== 0) {
        window.scrollTo(0, 0);
      }
    };

    const blockPointerScroll = (event: Event) => {
      event.preventDefault();
      event.stopPropagation();
    };

    const blockKeyScroll = (event: KeyboardEvent) => {
      if (BLOCKED_SCROLL_KEYS.has(event.key)) {
        event.preventDefault();
        event.stopPropagation();
      }
    };

    forceTop();
    window.addEventListener("scroll", forceTop, { passive: true });
    window.addEventListener("wheel", blockPointerScroll, {
      passive: false,
      capture: true,
    });
    window.addEventListener("touchmove", blockPointerScroll, {
      passive: false,
      capture: true,
    });
    window.addEventListener("keydown", blockKeyScroll, { capture: true });

    return () => {
      window.removeEventListener("scroll", forceTop);
      window.removeEventListener("wheel", blockPointerScroll, { capture: true });
      window.removeEventListener("touchmove", blockPointerScroll, {
        capture: true,
      });
      window.removeEventListener("keydown", blockKeyScroll, { capture: true });
      styleEl.remove();
      startLenis();
    };
  }, [phase, backgroundColor, stopLenis, startLenis]);

  // Live DOM scanning at scheduled timestamps, resize, and load
  useEffect(() => {
    if (phase !== "load") return undefined;

    const runScan = () => {
      if (freezeScanRef.current) return;
      const result = scanViewportDom();
      setBoxes(result.boxes);
      setColumn(result.column);
    };

    runScan();
    const timers = SCAN_DELAYS_MS.map((ms) => window.setTimeout(runScan, ms));
    window.addEventListener("resize", runScan, { passive: true });
    window.addEventListener("load", runScan);

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
      window.removeEventListener("resize", runScan);
      window.removeEventListener("load", runScan);
    };
  }, [phase]);

  // Freeze scanning once progress reaches 86% (TEXT_REVEAL_THRESHOLD - 4)
  useEffect(() => {
    if (progress >= TEXT_REVEAL_THRESHOLD - 4) {
      freezeScanRef.current = true;
    }
  }, [progress]);

  // 3600ms ease-in-out-quad counter -> 350ms hold -> wipe phase
  useEffect(() => {
    if (phase !== "load") return undefined;

    let rafId = 0;
    let holdTimer = 0;
    let lastReported = -1;
    let pageLoaded = document.readyState === "complete";
    const startTime = performance.now();
    // Failsafe so slow/blocked third-party resources can never lock out the site
    const maxLoadWaitMs = duration + 1800;

    const handleLoad = () => {
      pageLoaded = true;
    };
    window.addEventListener("load", handleLoad);

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const k = Math.min(elapsed / duration, 1);
      const eased = easeInOutQuad(k) * 100;
      const readyToComplete = pageLoaded || elapsed >= maxLoadWaitMs;

      const raw = readyToComplete
        ? Math.min(Math.floor(eased + (k >= 1 ? 1 : 0)), 100)
        : Math.min(Math.floor(eased), 92);

      if (raw !== lastReported) {
        lastReported = raw;
        setProgress(raw);
      }

      if (raw >= 100) {
        holdTimer = window.setTimeout(() => {
          setPhase("wipe");
        }, HOLD_AT_100_MS);
        return;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("load", handleLoad);
      if (rafId) window.cancelAnimationFrame(rafId);
      if (holdTimer) window.clearTimeout(holdTimer);
    };
  }, [phase, duration]);

  // Wipe phase -> 1250ms cleanup & unmount
  useEffect(() => {
    if (phase !== "wipe") return undefined;

    const doneTimer = window.setTimeout(() => {
      if (oncePerSession) {
        try {
          window.sessionStorage.setItem(SESSION_KEY, "1");
        } catch {
          // Ignore storage restrictions
        }
      }
      setPhase("done");
      finishCallbacks();
    }, WIPE_DURATION_MS + WIPE_SETTLE_BUFFER_MS);

    return () => window.clearTimeout(doneTimer);
  }, [phase, oncePerSession, finishCallbacks]);

  if (phase === "done") return null;

  const isWiping = phase === "wipe";
  const showGhostText = progress >= TEXT_REVEAL_THRESHOLD;
  const maxIndex = Math.max(boxes.length - 1, 1);
  const columnWidth = column ? Math.round(column.r - column.l) : 0;

  return (
    <div
      className={`pl-root ${isWiping ? "pl-wipe" : ""} ${
        showGhostText ? "pl-text" : ""
      }`}
      style={
        {
          "--pl-bg": backgroundColor,
          "--pl-ink": accentColor,
        } as CSSProperties
      }
      aria-hidden="true"
    >
      <div className="pl-sheet">
        {column && (
          <>
            <div className="pl-guide-v" style={{ left: column.l }} />
            <div className="pl-guide-v" style={{ left: column.r }} />
          </>
        )}

        <span className="pl-note" style={{ left: 18, bottom: 16 }}>
          sheet 01 · sai krishna · setting out
        </span>
        <span className="pl-note" style={{ right: 18, bottom: 16 }}>
          issue 01 · {columnWidth}px column
        </span>

        {boxes.map((box, index) => {
          const threshold =
            BOX_REVEAL_START +
            (index / maxIndex) * (BOX_REVEAL_END - BOX_REVEAL_START);
          const isOn = progress >= threshold;
          const showLabel = box.w >= 56 && box.h >= 14;
          const showDimension =
            box.kind === "text" && box.w >= 300 && box.h >= 20;
          const pad = box.pad ?? { l: 0, t: 0, r: 0 };
          const renderWidth = box.boxW ?? box.w;

          return (
            <div key={`${index}-${box.label}`}>
              <div
                className={`pl-box ${box.kind} ${isOn ? "on" : ""}`}
                style={
                  {
                    left: box.x,
                    top: box.y,
                    width: renderWidth,
                    height: box.h,
                    "--r": box.radius ?? "0px",
                  } as CSSProperties
                }
              >
                <div className="fill" />

                {box.kind === "media" && (
                  <svg
                    className="cross"
                    preserveAspectRatio="none"
                    viewBox="0 0 100 100"
                  >
                    <path
                      d="M0 0 L100 100 M100 0 L0 100"
                      vectorEffect="non-scaling-stroke"
                    />
                  </svg>
                )}

                {showLabel && <span className="pl-chip lab">{box.label}</span>}

                {box.text && (
                  <div
                    className={`ghost ${box.kind === "btn" ? "center" : ""}`}
                    style={{
                      ...box.textStyle,
                      left: pad.l,
                      top: pad.t,
                      width: Math.max(0, box.w - pad.l - pad.r),
                      height:
                        box.kind === "btn"
                          ? Math.max(0, box.h - pad.t * 2)
                          : undefined,
                    }}
                  >
                    {box.text}
                  </div>
                )}
              </div>

              {showDimension && (
                <div
                  className={`pl-dim ${isOn ? "on" : ""}`}
                  style={{
                    left: box.x,
                    top: box.y + box.h + 7,
                    width: renderWidth,
                  }}
                >
                  <span className="pl-chip">{Math.round(renderWidth)}</span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="pl-edge" />
    </div>
  );
}
