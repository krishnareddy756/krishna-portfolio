import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "../../hooks/useReducedMotion";

interface CharState {
  opacity: number;
  glow: number;
  clip: string;
}

interface RopePoint {
  x: number;
  y: number;
  oldX: number;
  oldY: number;
}

const SIGN_TEXT = "HIRE ME";
const SIGN_WIDTH = 205;
const SIGN_HEIGHT = 70;
const ROPE_LENGTH = 190;
const ROPE_POINTS = 22;
const SEGMENT_LEN = ROPE_LENGTH / (ROPE_POINTS - 1);
const GRAVITY = 0.22;
const DAMPING = 0.985;
const CONSTRAINT_ITERS = 5;
const REPEL_RADIUS = 170;
const REPEL_STRENGTH = 1;

const FULL_CLIP = "inset(0 0 0 0)";
const GLITCH_CLIPS = [
  "inset(0 0 50% 0)",
  "inset(50% 0 0 0)",
  "inset(0 50% 0 0)",
  "inset(0 0 0 50%)",
  "inset(0 0 35% 0)",
  "inset(35% 0 0 0)",
  "inset(0 35% 0 0)",
  "inset(0 0 0 35%)",
] as const;

const NON_SPACE_INDICES = Array.from(SIGN_TEXT)
  .map((ch, idx) => (ch === " " ? -1 : idx))
  .filter((idx) => idx >= 0);

function initialCharStates(): CharState[] {
  return Array.from(SIGN_TEXT, () => ({
    opacity: 1,
    glow: 1,
    clip: FULL_CLIP,
  }));
}

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

export function HireMeNeon() {
  const reducedMotion = useReducedMotion();
  const [chars, setChars] = useState<CharState[]>(initialCharStates);

  const rootRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const signRef = useRef<HTMLDivElement | null>(null);

  // Random neon character flicker loop (disabled when reduced motion is active)
  useEffect(() => {
    if (reducedMotion) {
      setChars(initialCharStates());
      return undefined;
    }

    let cancelled = false;
    const timers = new Set<number>();

    const schedule = (fn: () => void, ms: number) => {
      const id = window.setTimeout(() => {
        timers.delete(id);
        if (!cancelled) fn();
      }, ms);
      timers.add(id);
    };

    const runFlicker = () => {
      const primary =
        NON_SPACE_INDICES[
          Math.floor(Math.random() * NON_SPACE_INDICES.length)
        ];
      const targets = [primary];

      if (Math.random() < 0.18 && NON_SPACE_INDICES.length > 1) {
        const others = NON_SPACE_INDICES.filter((idx) => idx !== primary);
        targets.push(others[Math.floor(Math.random() * others.length)]);
      }

      const roll = Math.random();
      let glitchState: CharState;
      if (roll < 0.25) {
        glitchState = { opacity: 0.035, glow: 0.015, clip: FULL_CLIP };
      } else if (roll < 0.48) {
        glitchState = { opacity: 0.22, glow: 0.15, clip: FULL_CLIP };
      } else if (roll < 0.82) {
        const clip =
          GLITCH_CLIPS[Math.floor(Math.random() * GLITCH_CLIPS.length)];
        glitchState = { opacity: 0.95, glow: 0.85, clip };
      } else {
        glitchState = { opacity: 0.58, glow: 0.5, clip: FULL_CLIP };
      }

      setChars((prev) =>
        prev.map((item, idx) => (targets.includes(idx) ? glitchState : item))
      );

      schedule(() => {
        setChars((prev) =>
          prev.map((item, idx) =>
            targets.includes(idx)
              ? { opacity: 1, glow: 1, clip: FULL_CLIP }
              : item
          )
        );
      }, 45 + Math.random() * 130);

      schedule(runFlicker, 180 + Math.random() * 650);
    };

    schedule(runFlicker, 1000);

    return () => {
      cancelled = true;
      timers.forEach((id) => window.clearTimeout(id));
      timers.clear();
    };
  }, [reducedMotion]);

  // Verlet rope canvas simulation & sign positioning
  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    const signEl = signRef.current;
    if (!root || !canvas || !signEl) return undefined;

    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    let rafId = 0;
    let anchorX = 105;
    let anchorY = 200;
    let canvasWidth = 0;
    let canvasHeight = 0;
    let dpr = 1;

    const pointer = { x: -9999, y: -9999 };
    const points: RopePoint[] = [];

    const initRope = () => {
      const parent = root.parentElement;
      const parentHeight = parent ? parent.clientHeight : 260;
      const rect = root.getBoundingClientRect();

      anchorX = Math.max(105, window.innerWidth / 2 - 770);
      anchorY = parentHeight;
      canvasWidth = Math.max(rect.width, window.innerWidth);
      canvasHeight = parentHeight + ROPE_LENGTH + SIGN_HEIGHT + 100;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(canvasWidth * dpr);
      canvas.height = Math.round(canvasHeight * dpr);
      canvas.style.width = `${canvasWidth}px`;
      canvas.style.height = `${canvasHeight}px`;

      points.length = 0;
      for (let i = 0; i < ROPE_POINTS; i += 1) {
        const y = anchorY + i * SEGMENT_LEN;
        points.push({ x: anchorX, y, oldX: anchorX, oldY: y });
      }
    };

    const drawRope = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, canvasWidth, canvasHeight);

      if (points.length < 2) return;

      const fgColor =
        getComputedStyle(document.documentElement)
          .getPropertyValue("--fg")
          .trim() || "#f5f5f4";

      const traceCurve = (offsetX: number) => {
        ctx.beginPath();
        ctx.moveTo(points[0].x + offsetX, points[0].y);
        for (let i = 1; i < points.length - 1; i += 1) {
          const midX = (points[i].x + points[i + 1].x) / 2 + offsetX;
          const midY = (points[i].y + points[i + 1].y) / 2;
          ctx.quadraticCurveTo(
            points[i].x + offsetX,
            points[i].y,
            midX,
            midY
          );
        }
        const last = points[points.length - 1];
        ctx.lineTo(last.x + offsetX, last.y);
      };

      ctx.save();
      ctx.strokeStyle = fgColor;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      ctx.globalAlpha = 0.23;
      ctx.lineWidth = 1.35;
      ctx.shadowColor = "rgba(255, 255, 255, 0.22)";
      ctx.shadowBlur = 2;
      traceCurve(0);
      ctx.stroke();

      ctx.globalAlpha = 0.14;
      ctx.lineWidth = 0.55;
      ctx.shadowBlur = 0;
      traceCurve(1.5);
      ctx.stroke();
      ctx.restore();
    };

    const syncSignTransform = () => {
      const last = points[points.length - 1];
      const prev = points[points.length - 2];
      if (!last || !prev) return;
      const dx = last.x - prev.x;
      const dy = last.y - prev.y;
      const rawAngle = Math.atan2(dx, Math.max(dy, 1));
      const clampedRot = clamp(rawAngle * 0.04, -0.045, 0.045);
      signEl.style.transform = `translate3d(${last.x - SIGN_WIDTH / 2}px, ${
        last.y - 14
      }px, 0) rotate(${clampedRot}rad)`;
    };

    const stepPhysics = () => {
      const rootRect = root.getBoundingClientRect();
      const localPointerX = pointer.x - rootRect.left;
      const localPointerY = pointer.y - rootRect.top;

      for (let i = 1; i < points.length; i += 1) {
        const pt = points[i];
        const vx = (pt.x - pt.oldX) * DAMPING;
        const vy = (pt.y - pt.oldY) * DAMPING;
        pt.oldX = pt.x;
        pt.oldY = pt.y;
        pt.x += vx;
        pt.y += vy + GRAVITY;

        const dx = pt.x - localPointerX;
        const dy = pt.y - localPointerY;
        const dist = Math.hypot(dx, dy);
        if (dist > 0.001 && dist < REPEL_RADIUS) {
          const falloff = Math.pow(1 - dist / REPEL_RADIUS, 2) * REPEL_STRENGTH;
          pt.x += (dx / dist) * falloff * 3.5;
          pt.y += (dy / dist) * falloff * 1.8;
        }
      }

      for (let iter = 0; iter < CONSTRAINT_ITERS; iter += 1) {
        points[0].x = anchorX;
        points[0].y = anchorY;

        for (let i = 0; i < points.length - 1; i += 1) {
          const a = points[i];
          const b = points[i + 1];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const dist = Math.hypot(dx, dy) || 0.0001;
          const diff = (dist - SEGMENT_LEN) / dist;

          if (i === 0) {
            b.x -= dx * diff;
            b.y -= dy * diff;
          } else {
            a.x += dx * diff * 0.5;
            a.y += dy * diff * 0.5;
            b.x -= dx * diff * 0.5;
            b.y -= dy * diff * 0.5;
          }
        }
      }
    };

    initRope();
    drawRope();
    syncSignTransform();

    if (reducedMotion) {
      const handleStaticResize = () => {
        initRope();
        drawRope();
        syncSignTransform();
      };
      window.addEventListener("resize", handleStaticResize, { passive: true });
      return () => window.removeEventListener("resize", handleStaticResize);
    }

    const handlePointerMove = (event: PointerEvent) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
    };

    const handlePointerLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };

    const handleResize = () => {
      initRope();
    };

    const animate = () => {
      stepPhysics();
      drawRope();
      syncSignTransform();
      rafId = window.requestAnimationFrame(animate);
    };

    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    window.addEventListener("pointerleave", handlePointerLeave);
    window.addEventListener("resize", handleResize, { passive: true });
    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
      window.removeEventListener("resize", handleResize);
    };
  }, [reducedMotion]);

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 left-20 z-20 hidden overflow-visible xl:block"
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 w-full overflow-visible"
      />

      <div
        ref={signRef}
        className="absolute left-0 top-0 h-[70px] w-[205px] will-change-transform"
      >
        <div className="relative flex h-full w-full items-center justify-center">
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-[35px] w-[145px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/[0.018] blur-[18px]" />

          <div className="relative z-10 flex items-center justify-center whitespace-nowrap">
            {Array.from(SIGN_TEXT).map((ch, idx) => {
              if (ch === " ") {
                return <span key={idx} className="inline-block w-[12px]" />;
              }

              const st = chars[idx] ?? { opacity: 1, glow: 1, clip: FULL_CLIP };
              const g = st.glow;

              return (
                <span
                  key={idx}
                  className="font-display relative inline-block select-none text-[39px] font-normal leading-none tracking-[-0.06em]"
                  style={{
                    opacity: st.opacity,
                    transition: "opacity 35ms linear",
                  }}
                >
                  <span
                    className="relative z-10"
                    style={{
                      color: "var(--neon-color)",
                      textShadow: `0 0 2px var(--neon-color), 0 0 5px color-mix(in srgb, var(--neon-color) ${Math.round(
                        75 * g
                      )}%, transparent), 0 0 10px color-mix(in srgb, var(--neon-color) ${Math.round(
                        65 * g
                      )}%, transparent), 0 0 18px color-mix(in srgb, var(--neon-color) ${Math.round(
                        45 * g
                      )}%, transparent), 0 0 30px color-mix(in srgb, var(--neon-color) ${Math.round(
                        22 * g
                      )}%, transparent)`,
                    }}
                  >
                    {ch}
                  </span>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-20"
                    style={{
                      color: "var(--neon-color)",
                      clipPath: st.clip,
                      WebkitClipPath: st.clip,
                      textShadow: `0 0 2px var(--neon-color), 0 0 5px var(--neon-color), 0 0 12px color-mix(in srgb, var(--neon-color) ${Math.round(
                        85 * g
                      )}%, transparent), 0 0 22px color-mix(in srgb, var(--neon-color) ${Math.round(
                        65 * g
                      )}%, transparent), 0 0 38px color-mix(in srgb, var(--neon-color) ${Math.round(
                        35 * g
                      )}%, transparent)`,
                    }}
                  >
                    {ch}
                  </span>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-30 text-transparent"
                    style={{
                      clipPath: st.clip,
                      WebkitClipPath: st.clip,
                      textShadow: "0 0 2px var(--neon-color)",
                    }}
                  >
                    {ch}
                  </span>
                </span>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
