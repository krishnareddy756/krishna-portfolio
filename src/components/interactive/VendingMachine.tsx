import { useEffect, useRef, type CSSProperties } from "react";
import { VendingAudioEngine } from "../../utils/vendingAudio";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import "../../styles/vending-machine.css";

export interface VendEvent {
  row: number;
  col: number;
  kind: "can" | "chips";
}

interface VendingMachineProps {
  sound?: boolean;
  onVend?: (event: VendEvent) => void;
  hint?: boolean;
  className?: string;
  style?: CSSProperties;
}

const SVG_NS = "http://www.w3.org/2000/svg";

const SHELF_Y = [100, 196, 292] as const;
const ITEM_Y = [96, 192, 288] as const;
const COL_X = [37, 86, 135] as const;
const TRAY_FLOOR_Y = 380;
const TRAY_REST_Y = 378;
const COIN_HOME: readonly [number, number] = [90, 625];

function iso(a: number, b: number): [number, number] {
  return [60 + 0.866 * a, 120 + 0.5 * a + b];
}

const SLOT_POS = iso(209, 44);

function easeInOutQuad(t: number): number {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

function createSvgEl<K extends keyof SVGElementTagNameMap>(
  tag: K,
  attrs?: Record<string, string | number>
): SVGElementTagNameMap[K] {
  const el = document.createElementNS(SVG_NS, tag);
  if (attrs) {
    for (const [key, value] of Object.entries(attrs)) {
      el.setAttribute(key, String(value));
    }
  }
  return el;
}

function buildCoilPath(cx: number, sy: number, phase: number): string {
  let d = "";
  for (let i = 0; i <= 16; i += 1) {
    const x = cx - 17 + (i * 34) / 16;
    const y = sy - 2 + 2.4 * Math.sin(phase + i * 0.9);
    d += `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  return d;
}

function buildItemGroup(row: number, col: number): SVGGElement {
  const g = createSvgEl("g", {
    transform: `translate(${COL_X[col]} ${ITEM_Y[row]})`,
  });

  if (row < 2) {
    const w = row === 0 ? 24 : 30;
    const h = row === 0 ? 52 : 38;
    g.appendChild(
      createSvgEl("rect", {
        class: "s",
        x: -w / 2,
        y: -h,
        width: w,
        height: h,
        rx: 4,
      })
    );
    g.appendChild(
      createSvgEl("path", {
        class: "dim",
        d: `M${-w / 2 + 2} ${-h + 7}H${w / 2 - 2}M${-w / 2 + 2} -6H${w / 2 - 2}`,
      })
    );

    if (col === 0) {
      g.appendChild(
        createSvgEl("path", {
          d: `M${-w / 2 + 4} ${-h / 2}H${w / 2 - 4}`,
        })
      );
    } else if (col === 1) {
      const step = (w - 8) / 4;
      const yMid = -h / 2;
      g.appendChild(
        createSvgEl("path", {
          d: `M${-w / 2 + 4} ${yMid}l${step} -5 ${step} 5 ${step} -5 ${step} 5`,
        })
      );
    } else {
      g.appendChild(
        createSvgEl("circle", { cx: 0, cy: -h / 2, r: 5 })
      );
      g.appendChild(
        createSvgEl("circle", { class: "dim", cx: 0, cy: -h / 2, r: 2.2 })
      );
    }
  } else {
    let zig = "M-17 -56";
    for (let i = 0; i < 16; i += 1) {
      zig += `l2.125 ${i % 2 === 0 ? -4 : 4}`;
    }
    g.appendChild(
      createSvgEl("path", {
        class: "s",
        d: "M-17 -56Q-21 -28 -16 -4H16Q21 -28 17 -56Z",
      })
    );
    g.appendChild(createSvgEl("path", { d: zig }));
    g.appendChild(createSvgEl("path", { class: "dim", d: "M-16.5 -9H16.5" }));

    if (col === 0) {
      g.appendChild(createSvgEl("circle", { cx: 0, cy: -30, r: 7 }));
    } else if (col === 1) {
      g.appendChild(
        createSvgEl("path", { d: "M-9 -30q4.5 -8 9 0t9 0" })
      );
    } else {
      g.appendChild(
        createSvgEl("path", { d: "M0 -39L8 -30L0 -21L-8 -30Z" })
      );
    }
  }

  g.appendChild(
    createSvgEl("rect", {
      class: "hit",
      x: -22,
      y: -62,
      width: 44,
      height: 62,
    })
  );

  return g;
}

const STATIC_MACHINE_SVG = `
<g class="M">
  <g transform="matrix(.866 -.5 0 1 285 250)">
    <rect class="s" width="120" height="400" rx="8"/>
    <path class="dim" d="M26 90h68M26 102h68M26 114h68M26 126h68M14 20v360"/>
  </g>
  <path class="s" d="M60 120L285 250L389 190L164 60Z"/>
  <path class="dim" d="M79.7 124.2L277.7 238.6L369.3 185.8L171.3 71.4Z"/>
  <g transform="matrix(.866 .5 0 1 60 120)">
    <rect class="s" width="260" height="400" rx="10"/>
    <rect class="s" x="12" y="12" width="148" height="290" rx="10"/>
    <path d="M16 100H156M16 196H156M16 292H156"/>
    <g class="coils"></g>
    <g class="shelf"></g>
    <path class="dim" d="M132 26l-26 40M144 26l-26 40M132 74l-14 22"/>
    <rect class="s" x="170" y="12" width="78" height="290" rx="10"/>
    <rect class="slot hi" x="206" y="26" width="6" height="36" rx="3"/>
    <circle cx="209" cy="100" r="6"/>
    <circle class="lamp dim" cx="209" cy="100" r="2.4"/>
    <rect class="kp dim" x="172" y="126" width="74" height="104" rx="8"/>
    <circle class="dim" cx="209" cy="262" r="11"/>
    <path class="dim" d="M190 282h38M190 289h38M190 296h38"/>
    <g class="btns"></g>
    <rect class="s dim" x="12" y="316" width="148" height="72" rx="8"/>
    <path class="dim" d="M22 323h128"/>
    <g class="trayL"></g>
  </g>
</g>
<g transform="translate(90 625) matrix(.866 .5 0 1 0 0)">
  <circle class="dim" r="21" stroke-dasharray="2 5"/>
</g>
<g class="coin">
  <g class="cs">
    <circle class="s" r="15"/>
    <circle class="dim" r="10"/>
    <circle r="2.2"/>
  </g>
  <circle class="hit" r="28"/>
</g>
`;

export function VendingMachine({
  sound = true,
  onVend,
  hint = true,
  className = "",
  style,
}: VendingMachineProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const onVendRef = useRef(onVend);
  onVendRef.current = onVend;
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const svg = root.querySelector<SVGSVGElement>("svg");
    const statusEl = root.querySelector<HTMLParagraphElement>(".hlv-read");
    const soundBtn = root.querySelector<HTMLButtonElement>(".hlv-snd");
    if (!svg || !statusEl || !soundBtn) return undefined;

    svg.innerHTML = STATIC_MACHINE_SVG;

    const machineG = svg.querySelector<SVGGElement>(".M");
    const coilsG = svg.querySelector<SVGGElement>(".coils");
    const shelfG = svg.querySelector<SVGGElement>(".shelf");
    const btnsG = svg.querySelector<SVGGElement>(".btns");
    const trayG = svg.querySelector<SVGGElement>(".trayL");
    const slotRect = svg.querySelector<SVGRectElement>(".slot");
    const lampEl = svg.querySelector<SVGCircleElement>(".lamp");
    const kpRect = svg.querySelector<SVGRectElement>(".kp");
    const coinG = svg.querySelector<SVGGElement>(".coin");
    const coinScaleG = svg.querySelector<SVGGElement>(".cs");

    if (
      !machineG ||
      !coilsG ||
      !shelfG ||
      !btnsG ||
      !trayG ||
      !slotRect ||
      !lampEl ||
      !kpRect ||
      !coinG ||
      !coinScaleG
    ) {
      return undefined;
    }

    const audio = new VendingAudioEngine(sound);
    const updateSoundBtn = () => {
      soundBtn.textContent = audio.isMuted() ? "sound off" : "sound on";
    };
    updateSoundBtn();

    let mounted = true;
    let rafId = 0;
    let lastTime = performance.now();
    let elapsedTotal = 0;
    const timeouts = new Set<number>();
    const ticks = new Set<(dt: number) => void>();

    let hasCredit = false;
    let busy = false;
    let draggingCoin = false;
    let coinVisible = true;
    let coinX = COIN_HOME[0];
    let coinY = COIN_HOME[1];

    const coilPaths: SVGPathElement[][] = [[], [], []];
    const buttonGroups: SVGGElement[][] = [[], [], []];
    const shelfItems: (SVGGElement | null)[][] = [
      [null, null, null],
      [null, null, null],
      [null, null, null],
    ];
    const traySlots: (SVGGElement | null)[] = [null, null, null];

    const setStatus = (text: string) => {
      statusEl.textContent = text;
    };

    const refreshDefaultStatus = () => {
      if (hasCredit) {
        setStatus("Choose");
      } else if (traySlots.some(Boolean)) {
        setStatus("Take it from the tray");
      } else {
        setStatus("Insert a coin");
      }
    };

    const setLampAndKeypad = (on: boolean) => {
      if (on) {
        lampEl.setAttribute("fill", "var(--h)");
        lampEl.setAttribute("stroke", "var(--h)");
        kpRect.setAttribute("stroke", "var(--h)");
      } else {
        lampEl.setAttribute("fill", "none");
        lampEl.setAttribute("stroke", "var(--d)");
        kpRect.setAttribute("stroke", "var(--d)");
      }
    };

    const setCoinPosition = (x: number, y: number, scaleX = 1, scaleY = 1) => {
      coinX = x;
      coinY = y;
      coinG.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
      coinScaleG.setAttribute(
        "transform",
        `scale(${scaleX.toFixed(3)} ${scaleY.toFixed(3)})`
      );
    };

    const wait = (ms: number): Promise<void> =>
      new Promise((resolve) => {
        const id = window.setTimeout(() => {
          timeouts.delete(id);
          resolve();
        }, ms);
        timeouts.add(id);
      });

    const tween = (
      ms: number,
      onProgress: (p: number) => void,
      ease: (t: number) => number = easeInOutQuad
    ): Promise<void> => {
      if (reducedMotion || ms <= 0) {
        onProgress(1);
        return Promise.resolve();
      }
      return new Promise((resolve) => {
        let elapsed = 0;
        const step = (dt: number) => {
          if (!mounted) {
            ticks.delete(step);
            resolve();
            return;
          }
          elapsed += dt * 1000;
          const raw = Math.min(elapsed / ms, 1);
          onProgress(ease(raw));
          if (raw >= 1) {
            ticks.delete(step);
            resolve();
          }
        };
        ticks.add(step);
      });
    };

    const shakeMachine = async () => {
      await tween(
        240,
        (p) => {
          const offsetX = Math.sin(p * 32) * (1 - p) * 2.6;
          machineG.setAttribute("transform", `translate(${offsetX.toFixed(2)} 0)`);
        },
        (t) => t
      );
      machineG.removeAttribute("transform");
    };

    const returnCoinHome = async () => {
      const startX = coinX;
      const startY = coinY;
      await tween(300, (p) => {
        const nx = startX + (COIN_HOME[0] - startX) * p;
        const ny = startY + (COIN_HOME[1] - startY) * p;
        setCoinPosition(nx, ny, 1, 1);
      });
    };

    const findFreeTraySlot = (preferredCol: number): number => {
      if (!traySlots[preferredCol]) return preferredCol;
      return traySlots.findIndex((slot) => slot === null);
    };

    const takeFromTray = async (slotIdx: number) => {
      const item = traySlots[slotIdx];
      if (!item || busy) return;
      traySlots[slotIdx] = null;
      audio.take();
      const baseTransform = item.getAttribute("transform") ?? "";
      await tween(280, (p) => {
        item.setAttribute(
          "transform",
          `${baseTransform} translate(0 ${(-34 * p).toFixed(1)})`
        );
        item.style.opacity = String(1 - p);
      });
      item.remove();
      refreshDefaultStatus();
    };

    const createShelfItem = (row: number, col: number): SVGGElement => {
      const g = buildItemGroup(row, col);
      const setHighlight = (on: boolean) => {
        g.classList.toggle("hi", on);
        buttonGroups[row][col]?.classList.toggle("hi", on);
      };
      g.addEventListener("pointerenter", () => setHighlight(true));
      g.addEventListener("pointerleave", () => setHighlight(false));
      g.addEventListener("pointerdown", (event) => {
        event.stopPropagation();
        const trayIdx = traySlots.indexOf(g);
        if (trayIdx !== -1) {
          void takeFromTray(trayIdx);
        } else {
          void selectItem(row, col);
        }
      });
      shelfG.appendChild(g);
      shelfItems[row][col] = g;
      return g;
    };

    const restockAll = async () => {
      if (!mounted) return;
      busy = true;
      setStatus("Restocking");
      for (let r = 0; r < 3; r += 1) {
        for (let c = 0; c < 3; c += 1) {
          if (!mounted) return;
          if (shelfItems[r][c]) continue;
          const item = createShelfItem(r, c);
          item.style.opacity = "0";
          audio.tick(330 + (r * 3 + c) * 55);
          await tween(90, (p) => {
            item.style.opacity = String(p);
          });
        }
      }
      busy = false;
      refreshDefaultStatus();
    };

    const dropWithPhysics = (
      item: SVGGElement,
      startX: number,
      startY: number,
      targetX: number,
      isChips: boolean
    ): Promise<void> => {
      if (reducedMotion) {
        item.setAttribute("transform", `translate(${targetX} ${TRAY_REST_Y})`);
        return Promise.resolve();
      }

      return new Promise((resolve) => {
        let y = startY;
        let x = startX;
        let vy = 0;
        let angle = 0;
        let spin = (Math.random() < 0.5 ? -1 : 1) * (isChips ? 22 : 30);
        let bounces = 0;

        const step = (dt: number) => {
          if (!mounted) {
            ticks.delete(step);
            resolve();
            return;
          }
          vy += 1000 * dt;
          y += vy * dt;
          x += (targetX - x) * Math.min(1, dt * 8);
          angle += spin * dt;

          if (y >= TRAY_FLOOR_Y) {
            y = TRAY_FLOOR_Y;
            audio.thud(bounces === 0 ? 1 : 0.35);
            bounces += 1;
            vy = -vy * 0.3;
            spin = -spin * 0.3;
            if (bounces >= 3 || Math.abs(vy) < 70) {
              ticks.delete(step);
              item.setAttribute(
                "transform",
                `translate(${targetX.toFixed(1)} ${TRAY_REST_Y}) rotate(${(
                  angle * 0.2
                ).toFixed(1)})`
              );
              resolve();
              return;
            }
          }

          item.setAttribute(
            "transform",
            `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${angle.toFixed(
              1
            )})`
          );
        };

        ticks.add(step);
      });
    };

    const insertCoin = async () => {
      if (busy || hasCredit) {
        audio.buzz();
        return;
      }

      if (traySlots.every(Boolean)) {
        busy = true;
        audio.buzz();
        setStatus("Tray is full, take something first");
        await shakeMachine();
        await returnCoinHome();
        busy = false;
        refreshDefaultStatus();
        return;
      }

      busy = true;
      const startX = coinX;
      const startY = coinY;
      await tween(460, (p) => {
        const nx = startX + (SLOT_POS[0] - startX) * p;
        const ny =
          startY + (SLOT_POS[1] - startY) * p - Math.sin(p * Math.PI) * 28;
        const sc = 1 - p * 0.88;
        setCoinPosition(nx, ny, sc, sc);
      });

      coinVisible = false;
      coinG.style.opacity = "0";
      coinG.style.pointerEvents = "none";
      audio.coin();
      await wait(240);
      if (!mounted) return;
      audio.drop();

      hasCredit = true;
      setLampAndKeypad(true);
      busy = false;
      refreshDefaultStatus();
    };

    const dispenseItem = async (row: number, col: number) => {
      const item = shelfItems[row][col];
      if (!item) return;

      const slotIdx = findFreeTraySlot(col);
      if (slotIdx === -1) {
        audio.buzz();
        setStatus("Tray is full, take something first");
        await shakeMachine();
        return;
      }

      busy = true;
      hasCredit = false;
      setLampAndKeypad(false);
      setStatus("Dispensing");
      shelfItems[row][col] = null;

      audio.motor(0.95);
      const coil = coilPaths[row][col];
      await tween(
        950,
        (p) => {
          coil.setAttribute(
            "d",
            buildCoilPath(COL_X[col], SHELF_Y[row], p * 38)
          );
          const jitter = Math.sin(p * 80) * 0.8;
          const forwardY = ITEM_Y[row] + p * 8;
          item.setAttribute(
            "transform",
            `translate(${(COL_X[col] + jitter).toFixed(2)} ${forwardY.toFixed(
              2
            )})`
          );
        },
        (t) => t
      );
      if (!mounted) return;

      trayG.appendChild(item);
      traySlots[slotIdx] = item;
      audio.rattle(row);

      await dropWithPhysics(
        item,
        COL_X[col],
        ITEM_Y[row] + 8,
        COL_X[slotIdx],
        row === 2
      );
      if (!mounted) return;

      onVendRef.current?.({ row, col, kind: row < 2 ? "can" : "chips" });

      // Respawn coin at home with 400ms fade-in
      setCoinPosition(COIN_HOME[0], COIN_HOME[1], 1, 1);
      coinVisible = true;
      coinG.style.pointerEvents = "";
      await tween(400, (p) => {
        coinG.style.opacity = String(p);
      });

      busy = false;
      refreshDefaultStatus();

      // Auto-restock if all 9 slots are now empty
      const allEmpty = shelfItems.every((r) => r.every((slot) => slot === null));
      if (allEmpty) {
        const restockTimer = window.setTimeout(() => {
          timeouts.delete(restockTimer);
          void restockAll();
        }, 1300);
        timeouts.add(restockTimer);
      }
    };

    const selectItem = async (row: number, col: number) => {
      audio.click();
      const btn = buttonGroups[row][col];
      if (btn) {
        void tween(
          150,
          (p) => {
            const dip = Math.sin(p * Math.PI) * 1.8;
            btn.setAttribute("transform", `translate(0 ${dip.toFixed(2)})`);
          },
          (t) => t
        ).then(() => btn.removeAttribute("transform"));
      }

      if (busy) {
        audio.buzz();
        return;
      }

      if (!hasCredit) {
        audio.buzz();
        setStatus("Insert a coin first");
        await shakeMachine();
        refreshDefaultStatus();
        return;
      }

      if (!shelfItems[row][col]) {
        audio.buzz();
        setStatus("Empty, choose another");
        await shakeMachine();
        refreshDefaultStatus();
        return;
      }

      await dispenseItem(row, col);
    };

    // Build 3×3 coils, keypad buttons, and shelf items
    for (let r = 0; r < 3; r += 1) {
      for (let c = 0; c < 3; c += 1) {
        const coil = createSvgEl("path", {
          class: "dim",
          d: buildCoilPath(COL_X[c], SHELF_Y[r], 0),
        });
        coilsG.appendChild(coil);
        coilPaths[r][c] = coil;

        const ox = 185 + c * 24;
        const oy = 148 + r * 30;
        const btnG = createSvgEl("g");
        btnG.appendChild(
          createSvgEl("rect", {
            class: "s",
            x: ox - 11,
            y: oy - 13,
            width: 22,
            height: 26,
            rx: 5,
          })
        );

        const glyphD =
          r < 2
            ? `M${ox - (r ? 3.5 : 2.5)} ${oy - 9 + (r ? 3 : 0)}h${
                r ? 7 : 5
              }v${r ? 8 : 12}h${-(r ? 7 : 5)}Z`
            : `M${ox - 4.5} ${oy - 9}h9l-1.5 11h-6Z`;
        btnG.appendChild(createSvgEl("path", { d: glyphD }));

        for (let dot = 0; dot <= c; dot += 1) {
          const offset = (dot - c / 2) * 3.2;
          btnG.appendChild(
            createSvgEl("circle", { cx: ox + offset, cy: oy + 9, r: 0.9 })
          );
        }

        const hit = createSvgEl("rect", {
          class: "hit",
          x: ox - 12,
          y: oy - 14,
          width: 24,
          height: 28,
        });
        btnG.appendChild(hit);

        btnG.addEventListener("pointerenter", () => {
          btnG.classList.add("hi");
          shelfItems[r][c]?.classList.add("hi");
        });
        btnG.addEventListener("pointerleave", () => {
          btnG.classList.remove("hi");
          shelfItems[r][c]?.classList.remove("hi");
        });
        btnG.addEventListener("pointerdown", (event) => {
          event.stopPropagation();
          void selectItem(r, c);
        });

        btnsG.appendChild(btnG);
        buttonGroups[r][c] = btnG;

        createShelfItem(r, c);
      }
    }

    setCoinPosition(COIN_HOME[0], COIN_HOME[1], 1, 1);
    setLampAndKeypad(false);
    refreshDefaultStatus();

    const clientToSvg = (clientX: number, clientY: number): [number, number] => {
      const rect = svg.getBoundingClientRect();
      const x = ((clientX - rect.left) / (rect.width || 1)) * 440;
      const y = ((clientY - rect.top) / (rect.height || 1)) * 700;
      return [x, y];
    };

    const handleCoinPointerDown = (event: PointerEvent) => {
      event.stopPropagation();
      if (busy || hasCredit || !coinVisible) {
        audio.buzz();
        return;
      }
      draggingCoin = true;
      coinG.classList.add("hi");
      coinG.setPointerCapture(event.pointerId);

      const [startSvgX, startSvgY] = clientToSvg(event.clientX, event.clientY);
      const origX = coinX;
      const origY = coinY;
      let maxMoved = 0;

      const onMove = (moveEvent: PointerEvent) => {
        const [mx, my] = clientToSvg(moveEvent.clientX, moveEvent.clientY);
        const dx = mx - startSvgX;
        const dy = my - startSvgY;
        maxMoved = Math.max(maxMoved, Math.hypot(dx, dy));

        const nx = origX + dx;
        const ny = origY + dy;
        const distToSlot = Math.hypot(nx - SLOT_POS[0], ny - SLOT_POS[1]);
        const scaleX = 0.45 + 0.55 * Math.min(1, distToSlot / 140);
        setCoinPosition(nx, ny, scaleX, 1);
      };

      const onUp = () => {
        coinG.removeEventListener("pointermove", onMove);
        coinG.removeEventListener("pointerup", onUp);
        coinG.removeEventListener("pointercancel", onUp);
        coinG.classList.remove("hi");
        draggingCoin = false;

        const distToSlot = Math.hypot(
          coinX - SLOT_POS[0],
          coinY - SLOT_POS[1]
        );
        if (maxMoved < 6 || distToSlot <= 50) {
          void insertCoin();
        } else {
          void returnCoinHome();
        }
      };

      coinG.addEventListener("pointermove", onMove);
      coinG.addEventListener("pointerup", onUp);
      coinG.addEventListener("pointercancel", onUp);
    };

    const handleRootPointerDown = () => {
      root.focus({ preventScroll: true });
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      const key = event.key.toLowerCase();
      if (key === "c" || event.key === " ") {
        event.preventDefault();
        void insertCoin();
      } else if (key === "t") {
        event.preventDefault();
        const firstIdx = traySlots.findIndex(Boolean);
        if (firstIdx !== -1) {
          void takeFromTray(firstIdx);
        }
      } else if (key >= "1" && key <= "9") {
        const num = Number(key) - 1;
        const row = Math.floor(num / 3);
        const col = num % 3;
        void selectItem(row, col);
      }
    };

    const handleSoundClick = (event: MouseEvent) => {
      event.stopPropagation();
      audio.toggleMute();
      updateSoundBtn();
    };

    coinG.addEventListener("pointerdown", handleCoinPointerDown);
    root.addEventListener("pointerdown", handleRootPointerDown);
    root.addEventListener("keydown", handleKeyDown);
    soundBtn.addEventListener("click", handleSoundClick);

    // Master rAF loop with dt capped at 0.05s
    const loop = (now: number) => {
      if (!mounted) return;
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsedTotal += dt;

      if (!reducedMotion && !draggingCoin && !busy && !hasCredit && coinVisible) {
        const bobY = COIN_HOME[1] + Math.sin(elapsedTotal * 2.2) * 2.5;
        setCoinPosition(COIN_HOME[0], bobY, 1, 1);
        slotRect.style.opacity = String(
          0.55 + 0.45 * Math.sin(elapsedTotal * 3)
        );
      } else {
        slotRect.style.opacity = hasCredit ? "0.35" : "1";
      }

      for (const fn of Array.from(ticks)) {
        fn(dt);
      }

      rafId = window.requestAnimationFrame(loop);
    };

    rafId = window.requestAnimationFrame(loop);

    return () => {
      mounted = false;
      window.cancelAnimationFrame(rafId);
      timeouts.forEach((id) => window.clearTimeout(id));
      timeouts.clear();
      ticks.clear();

      coinG.removeEventListener("pointerdown", handleCoinPointerDown);
      root.removeEventListener("pointerdown", handleRootPointerDown);
      root.removeEventListener("keydown", handleKeyDown);
      soundBtn.removeEventListener("click", handleSoundClick);

      audio.dispose();
    };
  }, [sound, reducedMotion]);

  return (
    <div
      ref={rootRef}
      tabIndex={0}
      style={style}
      aria-label="Vending machine. Drag the coin into the slot, choose an item, take it from the tray."
      className={`hlv ${className}`}
    >
      <svg
        viewBox="0 0 440 700"
        role="img"
        aria-label="Isometric vending machine with a coin, a keypad and a tray"
      />
      <p aria-live="polite" className="hlv-read" />
      {hint && (
        <p className="hlv-means">
          Drag the coin into the slot, press a button, take what drops.
        </p>
      )}
      <button
        type="button"
        className="hlv-snd"
        aria-label="Toggle vending machine sound"
      >
        {sound ? "sound on" : "sound off"}
      </button>
    </div>
  );
}
