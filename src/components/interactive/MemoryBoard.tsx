import { useEffect, useRef } from "react";
import { MEMORY_ITEMS } from "../../data/memories";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import "../../styles/memory-board.css";

interface StringPoint {
  x: number;
  y: number;
  ox: number;
  oy: number;
}

class VerletString {
  points: StringPoint[] = [];
  windPhase: number;
  windAmp: number;

  constructor(count: number, windPhase: number) {
    this.windPhase = windPhase;
    this.windAmp = 0.005 + Math.random() * 0.01;
    for (let i = 0; i < count; i += 1) {
      this.points.push({ x: 0, y: 0, ox: 0, oy: 0 });
    }
  }

  reset(ax: number, ay: number, bx: number, by: number) {
    const n = this.points.length;
    for (let i = 0; i < n; i += 1) {
      const t = i / (n - 1);
      const x = ax + (bx - ax) * t;
      const y = ay + (by - ay) * t + Math.sin(t * Math.PI) * 18;
      this.points[i] = { x, y, ox: x, oy: y };
    }
  }

  update(
    ax: number,
    ay: number,
    bx: number,
    by: number,
    time: number,
    mouseX: number,
    mouseY: number
  ) {
    const n = this.points.length;
    const dist = Math.hypot(bx - ax, by - ay);
    const segLen = Math.max((dist / (n - 1)) * 1.05, 3);
    const wind = Math.sin(time / 150 + this.windPhase) * this.windAmp;
    const grav = 0.08 + Math.cos(time / 230 + this.windPhase) * 0.008;

    for (let i = 1; i < n - 1; i += 1) {
      const p = this.points[i];
      const vx = (p.x - p.ox) * 0.986;
      const vy = (p.y - p.oy) * 0.986;
      p.ox = p.x;
      p.oy = p.y;
      p.x += vx + wind;
      p.y += vy + grav;

      const dx = p.x - mouseX;
      const dy = p.y - mouseY;
      const md = Math.hypot(dx, dy);
      if (md > 0.001 && md < 70) {
        const push = Math.pow(1 - md / 70, 2) * 20;
        p.x += (dx / md) * push * 0.08;
        p.y += (dy / md) * push * 0.08;
      }
    }

    for (let iter = 0; iter < 4; iter += 1) {
      this.points[0].x = ax;
      this.points[0].y = ay;
      this.points[n - 1].x = bx;
      this.points[n - 1].y = by;

      for (let i = 0; i < n - 1; i += 1) {
        const p1 = this.points[i];
        const p2 = this.points[i + 1];
        const dx = p2.x - p1.x;
        const dy = p2.y - p1.y;
        const d = Math.hypot(dx, dy) || 0.0001;
        const diff = (d - segLen) / d;
        if (i === 0) {
          p2.x -= dx * diff;
          p2.y -= dy * diff;
        } else if (i === n - 2) {
          p1.x += dx * diff;
          p1.y += dy * diff;
        } else {
          p1.x += dx * diff * 0.5;
          p1.y += dy * diff * 0.5;
          p2.x -= dx * diff * 0.5;
          p2.y -= dy * diff * 0.5;
        }
      }
    }
  }

  draw(ctx: CanvasRenderingContext2D, highlighted: boolean) {
    const n = this.points.length;
    if (n < 2) return;
    ctx.beginPath();
    ctx.moveTo(this.points[0].x, this.points[0].y);
    for (let i = 1; i < n - 1; i += 1) {
      const mx = (this.points[i].x + this.points[i + 1].x) / 2;
      const my = (this.points[i].y + this.points[i + 1].y) / 2;
      ctx.quadraticCurveTo(this.points[i].x, this.points[i].y, mx, my);
    }
    ctx.lineTo(this.points[n - 1].x, this.points[n - 1].y);
    ctx.strokeStyle = highlighted
      ? "rgba(224, 85, 156, 0.85)"
      : "rgba(224, 85, 156, 0.55)";
    ctx.lineWidth = highlighted ? 2.2 : 1.5;
    ctx.lineCap = "round";
    ctx.stroke();
  }
}

interface BoardNode {
  id: string;
  caption: string;
  image: string;
  audio: string;
  blobUrl: string | null;
  px: number;
  py: number;
  w: number;
  h: number;
  x: number;
  y: number;
  rot: number;
  inFrame: boolean;
  el: HTMLDivElement;
  capEl: HTMLDivElement;
}

export function MemoryBoard() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const board = root.querySelector<HTMLDivElement>(".mb-board");
    const canvas = root.querySelector<HTMLCanvasElement>(".mb-strings");
    const frame = root.querySelector<HTMLDivElement>(".mb-frame");
    const placeholder = root.querySelector<HTMLDivElement>(
      ".mb-frame-placeholder"
    );
    const frameImg = root.querySelector<HTMLImageElement>(".mb-frame-img");
    const frameCaption =
      root.querySelector<HTMLDivElement>(".mb-frame-caption");
    const frameCaptionText = root.querySelector<HTMLSpanElement>(
      ".mb-frame-caption-text"
    );
    const ejectBtn =
      root.querySelector<HTMLButtonElement>(".mb-frame-eject");
    const toast = root.querySelector<HTMLDivElement>(".mb-toast");
    const audio = root.querySelector<HTMLAudioElement>(".mb-player");

    if (
      !board ||
      !canvas ||
      !frame ||
      !placeholder ||
      !frameImg ||
      !frameCaption ||
      !frameCaptionText ||
      !ejectBtn ||
      !toast ||
      !audio
    ) {
      return undefined;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    let width = board.clientWidth || window.innerWidth;
    let height = board.clientHeight || window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let frameCenterX = width / 2;
    let frameCenterY = height / 2;
    let framedNode: BoardNode | null = null;
    let rafId = 0;
    let startRopeTimer = 0;
    let toastTimer = 0;
    const loadTimers: number[] = [];
    const returnRafs = new Map<string, number>();

    const mouse = { x: -9999, y: -9999 };
    const nodes: BoardNode[] = [];
    let chainStrings: VerletString[] = [];
    const anchorString = new VerletString(16, 12);

    const setNodeTransform = (node: BoardNode, dragging = false) => {
      const angle = dragging ? 0 : node.rot;
      node.el.style.transform = `translate(${node.x}px, ${node.y}px) rotate(${angle}deg)`;
    };

    const getAnchor = (node: BoardNode): [number, number] => {
      if (node.inFrame) return [frameCenterX, frameCenterY];
      return [node.x + node.w / 2, node.y + 8];
    };

    const showToast = () => {
      toast.classList.add("show");
      window.clearTimeout(toastTimer);
      toastTimer = window.setTimeout(() => {
        toast.classList.remove("show");
      }, 2600);
    };

    const sizeBoard = () => {
      width = board.clientWidth || window.innerWidth;
      height = board.clientHeight || window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      const fRect = frame.getBoundingClientRect();
      const bRect = board.getBoundingClientRect();
      frameCenterX = fRect.left - bRect.left + fRect.width / 2;
      frameCenterY = fRect.top - bRect.top + fRect.height / 2;

      const scaleFactor = width < 640 ? 0.68 : 1;
      for (const node of nodes) {
        const w = Math.round(node.w * scaleFactor);
        const h = Math.round(node.h * scaleFactor);
        node.el.style.width = `${w}px`;
        node.el.style.height = `${h}px`;
        const clampedX = Math.max(
          12,
          Math.min(width - w - 12, (node.px / 100) * width - w / 2)
        );
        const clampedY = Math.max(
          64,
          Math.min(height - h - 28, (node.py / 100) * height - h / 2)
        );
        node.x = clampedX;
        node.y = clampedY;
        setNodeTransform(node);
      }

      rebuildStrings();
    };

    const rebuildStrings = () => {
      chainStrings = [];
      for (let i = 0; i < nodes.length - 1; i += 1) {
        const rope = new VerletString(16, i * 1.7);
        const [ax, ay] = getAnchor(nodes[i]);
        const [bx, by] = getAnchor(nodes[i + 1]);
        rope.reset(ax, ay, bx, by);
        chainStrings.push(rope);
      }
      if (nodes.length > 0) {
        const mid = nodes[Math.floor(nodes.length / 2)];
        const [mx, my] = getAnchor(mid);
        anchorString.reset(frameCenterX, frameCenterY, mx, my);
      }
    };

    const animateReturnHome = (node: BoardNode, targetX: number, targetY: number) => {
      const prevRaf = returnRafs.get(node.id);
      if (prevRaf) window.cancelAnimationFrame(prevRaf);

      if (reducedMotion) {
        node.x = targetX;
        node.y = targetY;
        setNodeTransform(node);
        return;
      }

      const startX = node.x;
      const startY = node.y;
      const start = performance.now();
      const step = (now: number) => {
        const t = Math.min((now - start) / 480, 1);
        const eased = 1 - Math.pow(1 - t, 3);
        node.x = startX + (targetX - startX) * eased;
        node.y = startY + (targetY - startY) * eased;
        setNodeTransform(node);
        if (t < 1) {
          returnRafs.set(node.id, window.requestAnimationFrame(step));
        } else {
          returnRafs.delete(node.id);
        }
      };
      returnRafs.set(node.id, window.requestAnimationFrame(step));
    };

    const ejectFrame = () => {
      if (framedNode) {
        framedNode.inFrame = false;
        framedNode.el.classList.remove("in-frame");
        framedNode = null;
      }
      frame.classList.remove("playing");
      frameImg.classList.remove("show");
      frameCaption.classList.remove("show");
      placeholder.style.display = "";
      audio.pause();
      audio.currentTime = 0;
    };

    const selectIntoFrame = (node: BoardNode) => {
      if (framedNode && framedNode !== node) {
        const prev = framedNode;
        prev.inFrame = false;
        prev.el.classList.remove("in-frame");
        const homeX = Math.max(
          12,
          Math.min(width - prev.el.offsetWidth - 12, (prev.px / 100) * width - prev.el.offsetWidth / 2)
        );
        const homeY = Math.max(
          64,
          Math.min(height - prev.el.offsetHeight - 28, (prev.py / 100) * height - prev.el.offsetHeight / 2)
        );
        animateReturnHome(prev, homeX, homeY);
      }

      framedNode = node;
      node.inFrame = true;
      node.el.classList.add("in-frame");

      placeholder.style.display = "none";
      frameImg.src = node.image;
      frameImg.alt = node.caption;
      frameImg.classList.add("show");
      frameCaptionText.textContent = node.caption || "untitled";
      frameCaption.classList.add("show");

      if (node.audio) {
        const resolvedUrl = new URL(node.audio, window.location.origin).href;
        if (audio.src !== resolvedUrl) {
          audio.src = node.audio;
        }
        audio
          .play()
          .then(() => {
            frame.classList.add("playing");
          })
          .catch(() => {
            frame.classList.remove("playing");
          });
      } else {
        audio.pause();
        frame.classList.remove("playing");
        showToast();
      }
    };

    // Build all 11 memory photo cards
    MEMORY_ITEMS.forEach((item, idx) => {
      const el = document.createElement("div");
      el.className = "mb-node";
      el.tabIndex = 0;
      el.setAttribute("role", "button");
      el.setAttribute(
        "aria-label",
        `Memory: ${item.caption}. Click or drag into center frame to play.`
      );

      const tools = document.createElement("div");
      tools.className = "mb-tools";

      const audioBtn = document.createElement("button");
      audioBtn.type = "button";
      audioBtn.className = "mb-tool";
      audioBtn.dataset.act = "audio";
      audioBtn.title = "attach a song";
      audioBtn.textContent = "🎵";

      const renameBtn = document.createElement("button");
      renameBtn.type = "button";
      renameBtn.className = "mb-tool";
      renameBtn.dataset.act = "rename";
      renameBtn.title = "rename";
      renameBtn.textContent = "✎";

      const deleteBtn = document.createElement("button");
      deleteBtn.type = "button";
      deleteBtn.className = "mb-tool";
      deleteBtn.dataset.act = "delete";
      deleteBtn.title = "remove";
      deleteBtn.textContent = "✕";

      tools.append(audioBtn, renameBtn, deleteBtn);

      const img = document.createElement("img");
      img.src = item.image;
      img.alt = item.caption;
      img.draggable = false;
      img.loading = "lazy";
      img.decoding = "async";

      const capEl = document.createElement("div");
      capEl.className = "mb-cap";
      capEl.contentEditable = "false";
      capEl.spellcheck = false;
      capEl.textContent = item.caption || "untitled";

      const fileInput = document.createElement("input");
      fileInput.type = "file";
      fileInput.accept = "audio/*";
      fileInput.className = "mb-audio-input";

      el.append(tools, img, capEl, fileInput);
      board.appendChild(el);

      const node: BoardNode = {
        id: item.id,
        caption: item.caption,
        image: item.image,
        audio: item.audio,
        blobUrl: null,
        px: item.px,
        py: item.py,
        w: item.width,
        h: item.height,
        x: 0,
        y: 0,
        rot: Math.random() * 14 - 7,
        inFrame: false,
        el,
        capEl,
      };
      nodes.push(node);

      // Tool actions
      audioBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        fileInput.click();
      });

      fileInput.addEventListener("change", () => {
        const file = fileInput.files?.[0];
        if (!file) return;
        if (node.blobUrl) URL.revokeObjectURL(node.blobUrl);
        const url = URL.createObjectURL(file);
        node.blobUrl = url;
        node.audio = url;
        if (framedNode === node) {
          selectIntoFrame(node);
        }
      });

      renameBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        capEl.contentEditable = "true";
        capEl.focus();
        const range = document.createRange();
        range.selectNodeContents(capEl);
        range.collapse(false);
        const sel = window.getSelection();
        sel?.removeAllRanges();
        sel?.addRange(range);
      });

      capEl.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          capEl.blur();
        }
      });

      capEl.addEventListener("blur", () => {
        capEl.contentEditable = "false";
        const nextCap = (capEl.textContent ?? "").trim() || "untitled";
        capEl.textContent = nextCap;
        node.caption = nextCap;
        if (framedNode === node) {
          frameCaptionText.textContent = nextCap;
        }
      });

      deleteBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (node.blobUrl) URL.revokeObjectURL(node.blobUrl);
        if (framedNode === node) ejectFrame();
        el.remove();
        const removeIdx = nodes.indexOf(node);
        if (removeIdx >= 0) nodes.splice(removeIdx, 1);
        rebuildStrings();
      });

      // Keyboard activation on card
      el.addEventListener("keydown", (e) => {
        if (capEl.contentEditable === "true") return;
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectIntoFrame(node);
        }
      });

      // Drag / click interaction
      el.addEventListener("pointerdown", (startEvent) => {
        const target = startEvent.target as HTMLElement | null;
        if (
          target?.closest(".mb-tool") ||
          target?.closest(".mb-cap") ||
          target?.closest(".mb-audio-input")
        ) {
          return;
        }

        el.setPointerCapture(startEvent.pointerId);
        const startX = startEvent.clientX;
        const startY = startEvent.clientY;
        const origX = node.x;
        const origY = node.y;
        let dragged = false;

        const onMove = (moveEvent: PointerEvent) => {
          const dx = moveEvent.clientX - startX;
          const dy = moveEvent.clientY - startY;
          if (!dragged && Math.hypot(dx, dy) > 5) {
            dragged = true;
            el.classList.add("dragging");
          }
          if (!dragged) return;

          node.x = origX + dx;
          node.y = origY + dy;
          setNodeTransform(node, true);

          const fRect = frame.getBoundingClientRect();
          const nRect = el.getBoundingClientRect();
          const cx = nRect.left + nRect.width / 2;
          const cy = nRect.top + nRect.height / 2;
          const over =
            cx >= fRect.left &&
            cx <= fRect.right &&
            cy >= fRect.top &&
            cy <= fRect.bottom;
          frame.classList.toggle("drag-over", over);
        };

        const onUp = () => {
          el.removeEventListener("pointermove", onMove);
          el.removeEventListener("pointerup", onUp);
          el.removeEventListener("pointercancel", onUp);
          el.classList.remove("dragging");
          frame.classList.remove("drag-over");

          const fRect = frame.getBoundingClientRect();
          const nRect = el.getBoundingClientRect();
          const cx = nRect.left + nRect.width / 2;
          const cy = nRect.top + nRect.height / 2;
          const droppedInFrame =
            cx >= fRect.left &&
            cx <= fRect.right &&
            cy >= fRect.top &&
            cy <= fRect.bottom;

          if (!dragged || droppedInFrame) {
            selectIntoFrame(node);
            if (droppedInFrame) {
              const homeX = Math.max(
                12,
                Math.min(
                  width - el.offsetWidth - 12,
                  (node.px / 100) * width - el.offsetWidth / 2
                )
              );
              const homeY = Math.max(
                64,
                Math.min(
                  height - el.offsetHeight - 28,
                  (node.py / 100) * height - el.offsetHeight / 2
                )
              );
              animateReturnHome(node, homeX, homeY);
            }
          } else {
            node.px = ((node.x + el.offsetWidth / 2) / width) * 100;
            node.py = ((node.y + el.offsetHeight / 2) / height) * 100;
            setNodeTransform(node, false);
          }
        };

        el.addEventListener("pointermove", onMove);
        el.addEventListener("pointerup", onUp);
        el.addEventListener("pointercancel", onUp);
      });

      // Stagger blur-in reveal after double rAF (instant under reduced motion)
      if (reducedMotion) {
        el.classList.add("loaded");
      } else {
        window.requestAnimationFrame(() => {
          window.requestAnimationFrame(() => {
            const t = window.setTimeout(() => {
              el.classList.add("loaded");
            }, idx * 45);
            loadTimers.push(t);
          });
        });
      }
    });

    const handleFrameClick = (e: MouseEvent) => {
      if ((e.target as HTMLElement | null)?.closest(".mb-frame-eject")) return;
      if (!framedNode || !framedNode.audio) return;
      if (audio.paused) {
        audio
          .play()
          .then(() => frame.classList.add("playing"))
          .catch(() => {});
      } else {
        audio.pause();
        frame.classList.remove("playing");
      }
    };

    const handleEjectClick = (e: MouseEvent) => {
      e.stopPropagation();
      ejectFrame();
    };

    const handleAudioEnded = () => {
      frame.classList.remove("playing");
    };

    const handleBoardPointerMove = (e: PointerEvent) => {
      const rect = board.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const handleBoardPointerLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    frame.addEventListener("click", handleFrameClick);
    ejectBtn.addEventListener("click", handleEjectClick);
    audio.addEventListener("ended", handleAudioEnded);
    board.addEventListener("pointermove", handleBoardPointerMove, {
      passive: true,
    });
    board.addEventListener("pointerleave", handleBoardPointerLeave);
    window.addEventListener("resize", sizeBoard, { passive: true });

    sizeBoard();

    const drawStringsFrame = (now: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < chainStrings.length; i += 1) {
        const a = nodes[i];
        const b = nodes[i + 1];
        if (!a || !b) continue;
        const [ax, ay] = getAnchor(a);
        const [bx, by] = getAnchor(b);
        chainStrings[i].update(ax, ay, bx, by, now, mouse.x, mouse.y);
        chainStrings[i].draw(ctx, a.inFrame || b.inFrame);
      }

      if (nodes.length > 0) {
        const mid = nodes[Math.floor(nodes.length / 2)];
        if (!mid.inFrame) {
          const [mx, my] = getAnchor(mid);
          anchorString.update(
            frameCenterX,
            frameCenterY,
            mx,
            my,
            now,
            mouse.x,
            mouse.y
          );
          anchorString.draw(ctx, false);
        }
      }

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(drawStringsFrame);
      }
    };

    if (reducedMotion) {
      drawStringsFrame(0);
    } else {
      startRopeTimer = window.setTimeout(() => {
        rafId = window.requestAnimationFrame(drawStringsFrame);
      }, 350);
    }

    return () => {
      window.clearTimeout(startRopeTimer);
      window.clearTimeout(toastTimer);
      loadTimers.forEach((id) => window.clearTimeout(id));
      returnRafs.forEach((id) => window.cancelAnimationFrame(id));
      returnRafs.clear();
      if (rafId) window.cancelAnimationFrame(rafId);

      frame.removeEventListener("click", handleFrameClick);
      ejectBtn.removeEventListener("click", handleEjectClick);
      audio.removeEventListener("ended", handleAudioEnded);
      board.removeEventListener("pointermove", handleBoardPointerMove);
      board.removeEventListener("pointerleave", handleBoardPointerLeave);
      window.removeEventListener("resize", sizeBoard);

      audio.pause();
      audio.removeAttribute("src");
      audio.load();

      for (const node of nodes) {
        if (node.blobUrl) URL.revokeObjectURL(node.blobUrl);
        node.el.remove();
      }
    };
  }, [reducedMotion]);

  return (
    <div ref={rootRef} className="mb-root">
      <div className="mb-board">
        <canvas className="mb-strings" aria-hidden="true" />
        <div className="mb-topbar">
          <div className="mb-brand">
            the board
            <small>memories, on a string</small>
          </div>
        </div>
        <div className="mb-frame-wrap">
          <div className="mb-frame">
            <div className="mb-frame-placeholder">
              drop a memory here
              <br />
              see what it sounds like
            </div>
            <img className="mb-frame-img" alt="" />
            <div className="mb-frame-caption">
              <span className="mb-frame-caption-text" />
              <div className="mb-eq" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <button
                type="button"
                className="mb-frame-eject"
                title="put it back"
                aria-label="Put memory back"
              >
                ✕
              </button>
            </div>
          </div>
          <div className="mb-toast" role="status" aria-live="polite">
            no song linked yet — tap 🎵 on the photo to add one
          </div>
        </div>
      </div>
      {/* Deferred on-demand audio: preload="none" ensures zero automatic audio downloads */}
      <audio className="mb-player" preload="none" />
    </div>
  );
}
