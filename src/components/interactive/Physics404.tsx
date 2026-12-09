import { useEffect, useMemo, useRef, useState } from "react";
import Matter from "matter-js";
import { useReducedMotion } from "../../hooks/useReducedMotion";

interface DigitFlicker {
  opacity: number;
  glow: number;
  clip: string;
}

interface CablePoint {
  x: number;
  y: number;
  ox: number;
  oy: number;
}

interface HangingCable {
  anchorRatio: number;
  length: number;
  segments: number;
  sag: number;
  points: CablePoint[];
}

const DIGITS = ["4", "0", "4"] as const;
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

const CABLE_SPECS = [
  { anchorRatio: 0.06, length: 105, segments: 13, sag: 20 },
  { anchorRatio: 0.2, length: 68, segments: 9, sag: 15 },
  { anchorRatio: 0.8, length: 75, segments: 10, sag: 17 },
  { anchorRatio: 0.94, length: 112, segments: 14, sag: 25 },
] as const;

const INITIAL_ANGLES = [-0.035, 0.025, 0.045] as const;

function defaultFlickers(): DigitFlicker[] {
  return DIGITS.map(() => ({ opacity: 1, glow: 1, clip: FULL_CLIP }));
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

export function Physics404() {
  const reducedMotion = useReducedMotion();
  const [flickers, setFlickers] = useState<DigitFlicker[]>(defaultFlickers);

  const sectionRef = useRef<HTMLElement | null>(null);
  const bgCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const fgCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const signWrapperRef = useRef<HTMLDivElement | null>(null);
  const physicsBoxRef = useRef<HTMLDivElement | null>(null);
  const digitElsRef = useRef<(HTMLDivElement | null)[]>([null, null, null]);

  const indicatorOpacities = useMemo(
    () => [0.32, 0.58, 0.24, 0.66, 0.41, 0.52],
    []
  );

  // Per-digit neon flicker loop (disabled under prefers-reduced-motion)
  useEffect(() => {
    if (reducedMotion) {
      setFlickers(defaultFlickers());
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

    const runTick = () => {
      const first = Math.floor(Math.random() * DIGITS.length);
      const affected = [first];
      if (Math.random() < 0.18) {
        const others = [0, 1, 2].filter((idx) => idx !== first);
        affected.push(others[Math.floor(Math.random() * others.length)]);
      }

      const roll = Math.random();
      let state: DigitFlicker;
      if (roll < 0.24) {
        state = { opacity: 0.025, glow: 0.01, clip: FULL_CLIP };
      } else if (roll < 0.47) {
        state = { opacity: 0.2, glow: 0.13, clip: FULL_CLIP };
      } else if (roll < 0.82) {
        const clip =
          GLITCH_CLIPS[Math.floor(Math.random() * GLITCH_CLIPS.length)];
        state = { opacity: 0.95, glow: 0.82, clip };
      } else {
        state = { opacity: 0.55, glow: 0.48, clip: FULL_CLIP };
      }

      setFlickers((prev) =>
        prev.map((item, idx) => (affected.includes(idx) ? state : item))
      );

      schedule(() => {
        setFlickers((prev) =>
          prev.map((item, idx) =>
            affected.includes(idx)
              ? { opacity: 1, glow: 1, clip: FULL_CLIP }
              : item
          )
        );
      }, 45 + Math.random() * 130);

      schedule(runTick, 220 + Math.random() * 700);
    };

    schedule(runTick, 1200);

    return () => {
      cancelled = true;
      timers.forEach((id) => window.clearTimeout(id));
      timers.clear();
    };
  }, [reducedMotion]);

  // Matter.js rigid-body simulation for the "4" "0" "4" digits
  useEffect(() => {
    const box = physicsBoxRef.current;
    if (!box) return undefined;

    const placeStaticDigits = () => {
      const w = box.clientWidth || 720;
      const h = box.clientHeight || 470;
      const digitW = Math.min(170, w * 0.19);
      const digitH = Math.min(175, h * 0.58);
      const centersX = [w * 0.3, w * 0.5, w * 0.7];
      const centerY = h * 0.5;

      for (let i = 0; i < DIGITS.length; i += 1) {
        const el = digitElsRef.current[i];
        if (!el) continue;
        el.style.width = `${digitW}px`;
        el.style.height = `${digitH}px`;
        el.style.transform = `translate3d(${centersX[i] - digitW / 2}px, ${
          centerY - digitH / 2
        }px, 0) rotate(${INITIAL_ANGLES[i]}rad)`;
      }
    };

    if (reducedMotion) {
      placeStaticDigits();
      const ro = new ResizeObserver(placeStaticDigits);
      ro.observe(box);
      return () => ro.disconnect();
    }

    const { Engine, World, Bodies, Body, Mouse, MouseConstraint } = Matter;

    const engine = Engine.create({
      gravity: { x: 0, y: 0.55 },
    });

    let width = box.clientWidth || 720;
    let height = box.clientHeight || 470;
    let digitW = Math.min(170, width * 0.19);
    let digitH = Math.min(175, height * 0.58);

    const wallThick = 30;
    const wallOpts: Matter.IChamferableBodyDefinition = {
      isStatic: true,
      restitution: 0.72,
      friction: 0.65,
    };

    const createWalls = (w: number, h: number) => [
      Bodies.rectangle(w / 2, -wallThick / 2 + 2, w + wallThick * 2, wallThick, wallOpts),
      Bodies.rectangle(w / 2, h + wallThick / 2 - 2, w + wallThick * 2, wallThick, wallOpts),
      Bodies.rectangle(-wallThick / 2 + 2, h / 2, wallThick, h + wallThick * 2, wallOpts),
      Bodies.rectangle(w + wallThick / 2 - 2, h / 2, wallThick, h + wallThick * 2, wallOpts),
    ];

    let walls = createWalls(width, height);

    const initialX = [width * 0.3, width * 0.5, width * 0.7];
    const initialY = [height * 0.38, height * 0.38 - 15, height * 0.38 + 8];

    const digitBodies = DIGITS.map((_, idx) => {
      const body = Bodies.rectangle(
        initialX[idx],
        initialY[idx],
        digitW,
        digitH,
        {
          restitution: 0.78,
          friction: 0.45,
          frictionAir: 0.018,
          density: 0.0012,
          chamfer: { radius: 18 },
        }
      );
      Body.setAngle(body, INITIAL_ANGLES[idx]);
      return body;
    });

    for (let i = 0; i < DIGITS.length; i += 1) {
      const el = digitElsRef.current[i];
      if (el) {
        el.style.width = `${digitW}px`;
        el.style.height = `${digitH}px`;
      }
    }

    const mouse = Mouse.create(box);
    const mouseConstraint = MouseConstraint.create(engine, {
      mouse,
      constraint: {
        stiffness: 0.22,
        damping: 0.12,
        render: { visible: false },
      },
    });

    // Prevent Matter.js from capturing wheel events so page scroll isn't broken
    const wheelEvents = ["mousewheel", "DOMMouseScroll", "wheel"] as const;
    const rawMouse = mouse as unknown as {
      mousewheel?: EventListener;
      element?: HTMLElement;
    };
    if (rawMouse.mousewheel && rawMouse.element) {
      for (const evt of wheelEvents) {
        rawMouse.element.removeEventListener(evt, rawMouse.mousewheel);
      }
    }

    World.add(engine.world, [...walls, ...digitBodies, mouseConstraint]);

    const handleResize = () => {
      const nextW = box.clientWidth || 720;
      const nextH = box.clientHeight || 470;
      if (Math.abs(nextW - width) < 2 && Math.abs(nextH - height) < 2) return;

      width = nextW;
      height = nextH;

      World.remove(engine.world, walls);
      walls = createWalls(width, height);
      World.add(engine.world, walls);

      const padX = Math.min(digitW / 2 + 8, width * 0.45);
      const padY = Math.min(digitH / 2 + 8, height * 0.45);
      for (const body of digitBodies) {
        Body.setPosition(body, {
          x: clamp(body.position.x, padX, Math.max(padX, width - padX)),
          y: clamp(body.position.y, padY, Math.max(padY, height - padY)),
        });
      }
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(box);

    let rafId = 0;
    let lastNow = performance.now();

    const step = (now: number) => {
      const dtMs = Math.min(now - lastNow, 33.33);
      lastNow = now;
      Engine.update(engine, dtMs > 0 ? dtMs : 16.67);

      for (let i = 0; i < digitBodies.length; i += 1) {
        const el = digitElsRef.current[i];
        const body = digitBodies[i];
        if (!el) continue;
        el.style.transform = `translate3d(${body.position.x - digitW / 2}px, ${
          body.position.y - digitH / 2
        }px, 0) rotate(${body.angle}rad)`;
      }

      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      Mouse.clearSourceEvents(mouse);
      World.clear(engine.world, false);
      Engine.clear(engine);
    };
  }, [reducedMotion]);

  // Background Verlet cables (z-0) + Foreground pendulum swing & suspension wires (z-[5])
  useEffect(() => {
    const section = sectionRef.current;
    const bgCanvas = bgCanvasRef.current;
    const fgCanvas = fgCanvasRef.current;
    const signWrapper = signWrapperRef.current;
    if (!section || !bgCanvas || !fgCanvas || !signWrapper) return undefined;

    const bgCtx = bgCanvas.getContext("2d");
    const fgCtx = fgCanvas.getContext("2d");
    if (!bgCtx || !fgCtx) return undefined;

    let width = section.clientWidth || window.innerWidth;
    let height = section.clientHeight || window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const pointer = { x: -9999, y: -9999 };
    let angle = 0;
    let angVel = 0;
    let cables: HangingCable[] = [];

    const buildCables = () => {
      cables = CABLE_SPECS.map((spec) => {
        const ax = width * spec.anchorRatio;
        const segLen = spec.length / spec.segments;
        const points: CablePoint[] = [];
        for (let i = 0; i <= spec.segments; i += 1) {
          const y = i * segLen;
          const x = ax + Math.sin((i / spec.segments) * Math.PI) * (spec.sag * 0.15);
          points.push({ x, y, ox: x, oy: y });
        }
        return {
          anchorRatio: spec.anchorRatio,
          length: spec.length,
          segments: spec.segments,
          sag: spec.sag,
          points,
        };
      });
    };

    const sizeCanvases = () => {
      width = section.clientWidth || window.innerWidth;
      height = section.clientHeight || window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      for (const canvas of [bgCanvas, fgCanvas]) {
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
      }

      buildCables();
    };

    const getFgStroke = () =>
      getComputedStyle(document.documentElement)
        .getPropertyValue("--fg")
        .trim() || "#f5f5f4";

    const drawBackgroundCables = (fgColor: string) => {
      bgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      bgCtx.clearRect(0, 0, width, height);

      bgCtx.save();
      bgCtx.strokeStyle = fgColor;
      bgCtx.lineCap = "round";
      bgCtx.lineJoin = "round";
      bgCtx.shadowColor = "rgba(255, 255, 255, 0.16)";
      bgCtx.shadowBlur = 3;

      cables.forEach((cable, idx) => {
        const pts = cable.points;
        if (pts.length < 2) return;
        bgCtx.globalAlpha = idx % 2 === 0 ? 0.22 : 0.15;
        bgCtx.lineWidth = idx % 2 === 0 ? 1.1 : 0.65;
        bgCtx.beginPath();
        bgCtx.moveTo(pts[0].x, pts[0].y);
        for (let i = 1; i < pts.length - 1; i += 1) {
          const mx = (pts[i].x + pts[i + 1].x) / 2;
          const my = (pts[i].y + pts[i + 1].y) / 2;
          bgCtx.quadraticCurveTo(pts[i].x, pts[i].y, mx, my);
        }
        const last = pts[pts.length - 1];
        bgCtx.lineTo(last.x, last.y);
        bgCtx.stroke();
      });

      bgCtx.restore();
    };

    const drawSuspensionWires = (fgColor: string) => {
      fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      fgCtx.clearRect(0, 0, width, height);

      const secRect = section.getBoundingClientRect();
      const signRect = signWrapper.getBoundingClientRect();
      const cx = signRect.left - secRect.left + signRect.width / 2;
      const cy = signRect.top - secRect.top + signRect.height / 2;
      const halfW = signWrapper.offsetWidth / 2;
      const halfH = signWrapper.offsetHeight / 2;

      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      const rotateCorner = (lx: number, ly: number): [number, number] => [
        cx + lx * cos - ly * sin,
        cy + lx * sin + ly * cos,
      ];

      const leftTarget = rotateCorner(-halfW + 18, -halfH);
      const rightTarget = rotateCorner(halfW - 18, -halfH);
      const topOfSign = signRect.top - secRect.top;
      const anchorY = Math.max(18, topOfSign - 125);

      const pairs: [[number, number], [number, number]][] = [
        [[width * 0.27, anchorY], leftTarget],
        [[width * 0.73, anchorY], rightTarget],
      ];

      fgCtx.save();
      fgCtx.strokeStyle = fgColor;
      fgCtx.fillStyle = fgColor;
      fgCtx.lineCap = "round";

      for (const [[ax, ay], [tx, ty]] of pairs) {
        const len = Math.hypot(tx - ax, ty - ay);
        const sag = Math.min(42, len * 0.16);
        const ctrlX = (ax + tx) / 2;
        const ctrlY = (ay + ty) / 2 + sag;

        // Main wire
        fgCtx.globalAlpha = 0.32;
        fgCtx.lineWidth = 1.15;
        fgCtx.shadowColor = "rgba(255, 255, 255, 0.2)";
        fgCtx.shadowBlur = 4;
        fgCtx.beginPath();
        fgCtx.moveTo(ax, ay);
        fgCtx.quadraticCurveTo(ctrlX, ctrlY, tx, ty);
        fgCtx.stroke();

        // Thin secondary wire highlight
        fgCtx.globalAlpha = 0.12;
        fgCtx.lineWidth = 0.55;
        fgCtx.shadowBlur = 0;
        fgCtx.beginPath();
        fgCtx.moveTo(ax + 1.5, ay);
        fgCtx.quadraticCurveTo(ctrlX + 1.5, ctrlY + 1, tx + 1.5, ty);
        fgCtx.stroke();

        // Sign attachment dot
        fgCtx.globalAlpha = 0.35;
        fgCtx.beginPath();
        fgCtx.arc(tx, ty, 2.2, 0, Math.PI * 2);
        fgCtx.fill();

        // Ceiling anchor dot & outer ring
        fgCtx.globalAlpha = 0.35;
        fgCtx.beginPath();
        fgCtx.arc(ax, ay, 2.8, 0, Math.PI * 2);
        fgCtx.fill();

        fgCtx.globalAlpha = 0.08;
        fgCtx.beginPath();
        fgCtx.arc(ax, ay, 5.5, 0, Math.PI * 2);
        fgCtx.fill();
      }

      fgCtx.restore();
    };

    sizeCanvases();

    if (reducedMotion) {
      signWrapper.style.transform = "rotate(0rad)";
      const fgColor = getFgStroke();
      drawBackgroundCables(fgColor);
      drawSuspensionWires(fgColor);

      const handleStaticResize = () => {
        sizeCanvases();
        const color = getFgStroke();
        drawBackgroundCables(color);
        drawSuspensionWires(color);
      };
      window.addEventListener("resize", handleStaticResize, { passive: true });
      return () => window.removeEventListener("resize", handleStaticResize);
    }

    let gustTimer = 0;
    const scheduleGust = (delayMs: number) => {
      gustTimer = window.setTimeout(() => {
        angVel += (Math.random() < 0.5 ? -1 : 1) * 0.00025;
        scheduleGust(2500 + Math.random() * 4500);
      }, delayMs);
    };
    scheduleGust(1800 + Math.random() * 3000);

    const handlePointerMove = (event: PointerEvent) => {
      const rect = section.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
    };

    const handlePointerLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };

    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    window.addEventListener("pointerleave", handlePointerLeave);
    window.addEventListener("resize", sizeCanvases, { passive: true });

    let rafId = 0;
    let lastNow = performance.now();

    const stepAll = (now: number) => {
      const dtFrames = Math.min((now - lastNow) / 16.667, 2.5);
      lastNow = now;

      // Update background Verlet cables
      for (const cable of cables) {
        const pts = cable.points;
        const segLen = cable.length / cable.segments;
        const ax = width * cable.anchorRatio;

        for (let i = 1; i < pts.length; i += 1) {
          const p = pts[i];
          const vx = (p.x - p.ox) * 0.985;
          const vy = (p.y - p.oy) * 0.985;
          p.ox = p.x;
          p.oy = p.y;
          p.x += vx;
          p.y += vy + 0.075;

          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const d = Math.hypot(dx, dy);
          if (d > 0.001 && d < 60) {
            const push = Math.pow(1 - d / 60, 2) * 0.5;
            p.x += (dx / d) * push * 4;
            p.y += (dy / d) * push * 2;
          }
        }

        for (let iter = 0; iter < 5; iter += 1) {
          pts[0].x = ax;
          pts[0].y = 0;
          for (let i = 0; i < pts.length - 1; i += 1) {
            const a = pts[i];
            const b = pts[i + 1];
            const dx = b.x - a.x;
            const dy = b.y - a.y;
            const d = Math.hypot(dx, dy) || 0.0001;
            const diff = (d - segLen) / d;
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
      }

      // Pendulum sign swing physics
      const secRect = section.getBoundingClientRect();
      const signRect = signWrapper.getBoundingClientRect();
      const signCx = signRect.left - secRect.left + signRect.width / 2;
      const signCy = signRect.top - secRect.top + signRect.height / 2;
      const distToSign = Math.hypot(pointer.x - signCx, pointer.y - signCy);

      if (distToSign < 280) {
        const dir = pointer.x < signCx ? 1 : -1;
        angVel += dir * (1 - distToSign / 280) * 0.00035;
      }

      angVel += -Math.sin(angle) * 0.0012 * dtFrames;
      angVel *= Math.pow(0.975, dtFrames);
      angVel = clamp(angVel, -0.008, 0.008);
      angle += angVel * dtFrames;

      signWrapper.style.transform = `rotate(${angle}rad)`;

      const fgColor = getFgStroke();
      drawBackgroundCables(fgColor);
      drawSuspensionWires(fgColor);

      rafId = window.requestAnimationFrame(stepAll);
    };

    rafId = window.requestAnimationFrame(stepAll);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(gustTimer);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
      window.removeEventListener("resize", sizeCanvases);
      signWrapper.style.transform = "";
    };
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      aria-label="404 System Error interactive neon physics sign"
      className="relative flex min-h-[calc(100vh-80px)] w-full items-center justify-center overflow-hidden px-5 py-24 sm:px-8 lg:px-12"
    >
      {/* Foreground suspension wires */}
      <canvas
        ref={fgCanvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[5] h-full w-full"
      />

      {/* Background hanging Verlet cables */}
      <canvas
        ref={bgCanvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full"
      />

      {/* Ambient neon glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[980px] max-w-[90vw] -translate-x-1/2 -translate-y-1/2 rounded-[30px] bg-[var(--neon-color)] opacity-[0.018] blur-[70px]"
      />

      {/* Swinging Neon Sign Frame */}
      <div ref={signWrapperRef} className="relative z-10 w-full max-w-[1080px]">
        {/* Upper decorative hanger lines */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-[28px] left-[9%] h-[30px] w-px bg-[var(--fg)]/[0.18]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-[45px] right-[12%] h-[47px] w-px bg-[var(--fg)]/[0.14]"
        />

        {/* Sign Cabinet */}
        <div className="relative rounded-[10px] border border-[var(--fg)]/[0.14] bg-[var(--bg)] p-[10px] shadow-[0_0_0_1px_rgba(255,255,255,0.02),0_0_70px_rgba(255,255,255,0.025),inset_0_0_60px_rgba(255,255,255,0.025)]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-[5px] rounded-[6px] border border-[var(--fg)]/[0.06]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-[11px] rounded-[4px] border border-dashed border-[var(--fg)]/[0.055]"
          />

          {/* 4 glowing corner screws */}
          <span
            aria-hidden="true"
            className="absolute left-[15px] top-[15px] z-30 h-[5px] w-[5px] rounded-full bg-[var(--fg)]/[0.20] shadow-[0_0_5px_var(--neon-glow)]"
          />
          <span
            aria-hidden="true"
            className="absolute right-[15px] top-[15px] z-30 h-[5px] w-[5px] rounded-full bg-[var(--fg)]/[0.20] shadow-[0_0_5px_var(--neon-glow)]"
          />
          <span
            aria-hidden="true"
            className="absolute bottom-[15px] left-[15px] z-30 h-[5px] w-[5px] rounded-full bg-[var(--fg)]/[0.20] shadow-[0_0_5px_var(--neon-glow)]"
          />
          <span
            aria-hidden="true"
            className="absolute bottom-[15px] right-[15px] z-30 h-[5px] w-[5px] rounded-full bg-[var(--fg)]/[0.20] shadow-[0_0_5px_var(--neon-glow)]"
          />

          {/* SYSTEM ERROR header label */}
          <span className="pointer-events-none absolute left-1/2 top-[22px] z-30 -translate-x-1/2 whitespace-nowrap font-mono text-[8px] uppercase tracking-[0.48em] text-[var(--fg)]/[0.30]">
            SYSTEM ERROR
          </span>

          {/* Matter.js Interactive Physics Box */}
          <div
            ref={physicsBoxRef}
            data-lenis-prevent
            className="relative h-[470px] w-full cursor-grab overflow-hidden rounded-[4px] active:cursor-grabbing"
            style={{
              touchAction: "none",
              userSelect: "none",
              WebkitUserSelect: "none",
            }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 h-[300px] w-[700px] max-w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--neon-color)] opacity-[0.012] blur-[80px]"
            />

            {DIGITS.map((digit, idx) => {
              const st = flickers[idx] ?? {
                opacity: 1,
                glow: 1,
                clip: FULL_CLIP,
              };
              const g = st.glow;

              return (
                <div
                  key={idx}
                  ref={(node) => {
                    digitElsRef.current[idx] = node;
                  }}
                  className="pointer-events-none absolute left-0 top-0 z-20 flex h-[175px] w-[170px] select-none items-center justify-center will-change-transform"
                >
                  <span
                    className="font-display relative text-[180px] font-normal leading-none tracking-[-0.12em] sm:text-[260px] md:text-[340px] lg:text-[400px]"
                    style={{
                      opacity: st.opacity,
                      color: "var(--neon-color)",
                      textShadow: `0 0 2px var(--neon-color), 0 0 5px color-mix(in srgb, var(--neon-color) ${Math.round(
                        80 * g
                      )}%, transparent), 0 0 12px color-mix(in srgb, var(--neon-color) ${Math.round(
                        70 * g
                      )}%, transparent), 0 0 25px color-mix(in srgb, var(--neon-color) ${Math.round(
                        48 * g
                      )}%, transparent), 0 0 45px color-mix(in srgb, var(--neon-color) ${Math.round(
                        25 * g
                      )}%, transparent)`,
                    }}
                  >
                    {digit}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{
                        color: "var(--neon-color)",
                        clipPath: st.clip,
                        WebkitClipPath: st.clip,
                        textShadow: `0 0 2px var(--neon-color), 0 0 6px var(--neon-color), 0 0 15px color-mix(in srgb, var(--neon-color) ${Math.round(
                          90 * g
                        )}%, transparent), 0 0 30px color-mix(in srgb, var(--neon-color) ${Math.round(
                          65 * g
                        )}%, transparent)`,
                      }}
                    >
                      {digit}
                    </span>
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 text-transparent"
                      style={{
                        clipPath: st.clip,
                        WebkitClipPath: st.clip,
                        textShadow: "0 0 2px var(--neon-color)",
                      }}
                    >
                      {digit}
                    </span>
                  </span>
                </div>
              );
            })}

            {/* 6 status indicator bars */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-[22px] top-[28px] flex gap-[3px] opacity-30"
            >
              {indicatorOpacities.map((op, i) => (
                <span
                  key={i}
                  className="h-[3px] w-[7px] bg-[var(--neon-color)]"
                  style={{ opacity: op }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Lower decorative hanger lines */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-[42px] left-[15%] h-[48px] w-px rotate-[8deg] bg-[var(--fg)]/[0.13]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-[30px] right-[20%] h-[36px] w-px -rotate-[7deg] bg-[var(--fg)]/[0.12]"
        />
      </div>
    </section>
  );
}
