import type { CSSProperties } from "react";

export type ScannedBoxKind = "media" | "btn" | "card" | "text";

export interface ScannedPadding {
  l: number;
  t: number;
  r: number;
}

export interface ScannedBox {
  x: number;
  y: number;
  w: number;
  h: number;
  boxW?: number;
  kind: ScannedBoxKind;
  label: string;
  radius?: string;
  text?: string;
  textStyle?: CSSProperties;
  pad?: ScannedPadding;
}

export interface ColumnBounds {
  l: number;
  r: number;
}

export interface DomScanResult {
  boxes: ScannedBox[];
  column: ColumnBounds | null;
}

const MAX_SCANNED_ELEMENTS = 70;
const MAX_WIDTH_FRACTION = 0.9;
const SKIP_TAGS = new Set([
  "SCRIPT",
  "STYLE",
  "NOSCRIPT",
  "LINK",
  "META",
  "PATH",
  "DEFS",
]);

function extractTextStyle(cs: CSSStyleDeclaration): CSSProperties {
  return {
    fontFamily: cs.fontFamily,
    fontSize: cs.fontSize,
    fontWeight: cs.fontWeight,
    fontStyle: cs.fontStyle,
    lineHeight: cs.lineHeight,
    letterSpacing: cs.letterSpacing,
    textAlign: cs.textAlign as CSSProperties["textAlign"],
  };
}

function extractPadding(cs: CSSStyleDeclaration): ScannedPadding {
  return {
    l: parseFloat(cs.paddingLeft) || 0,
    t: parseFloat(cs.paddingTop) || 0,
    r: parseFloat(cs.paddingRight) || 0,
  };
}

function isTransparent(color: string): boolean {
  return (
    !color ||
    color === "transparent" ||
    color === "rgba(0, 0, 0, 0)" ||
    color === "rgba(0,0,0,0)"
  );
}

function hasDirectText(el: Element): boolean {
  for (let i = 0; i < el.childNodes.length; i += 1) {
    const node = el.childNodes[i];
    if (node.nodeType === Node.TEXT_NODE && (node.textContent ?? "").trim().length > 0) {
      return true;
    }
  }
  return false;
}

function padTwo(n: number): string {
  return n < 10 ? `0${n}` : `${n}`;
}

export function scanViewportDom(): DomScanResult {
  if (typeof window === "undefined" || !document.body) {
    return { boxes: [], column: null };
  }

  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const maxBoxWidth = vw * MAX_WIDTH_FRACTION;
  const boxes: ScannedBox[] = [];

  let navCount = 0;
  let btnCount = 0;
  let copyCount = 0;

  const walk = (el: Element): void => {
    if (boxes.length >= MAX_SCANNED_ELEMENTS) return;
    if (!(el instanceof HTMLElement || el instanceof SVGElement)) return;
    if (el.classList.contains("pl-root")) return;
    if (el.hasAttribute("data-preloader-ignore")) return;

    const tag = el.tagName.toUpperCase();
    if (SKIP_TAGS.has(tag)) return;

    let cs: CSSStyleDeclaration;
    try {
      cs = window.getComputedStyle(el);
    } catch {
      return;
    }

    if (
      cs.display === "none" ||
      cs.visibility === "hidden" ||
      parseFloat(cs.opacity || "1") < 0.05
    ) {
      return;
    }

    const rect = el.getBoundingClientRect();
    const isOffscreen =
      rect.bottom <= 0 ||
      rect.top >= vh ||
      rect.right <= 0 ||
      rect.left >= vw;

    if (
      tag !== "BODY" &&
      (isOffscreen || rect.width < 2 || rect.height < 2)
    ) {
      return;
    }

    if ((tag === "CANVAS" || tag === "SVG") && rect.width > maxBoxWidth) {
      return;
    }

    // 1. Media elements
    if (tag === "IMG" || tag === "VIDEO" || tag === "CANVAS") {
      const label =
        rect.width > rect.height * 2.2 && rect.width > 300
          ? "BANNER"
          : rect.width >= 60
            ? "AVATAR"
            : "ICON";
      boxes.push({
        x: rect.left,
        y: rect.top,
        w: rect.width,
        h: rect.height,
        kind: "media",
        label,
        radius: cs.borderRadius || "0px",
      });
      return;
    }

    // 2. Inline SVG icons
    if (tag === "SVG") {
      if (rect.width >= 10 && rect.height >= 10) {
        boxes.push({
          x: rect.left,
          y: rect.top,
          w: rect.width,
          h: rect.height,
          kind: "media",
          label: "ICON",
          radius: "4px",
        });
      }
      return;
    }

    // 3. Interactive controls (button, role="button", compact links without images)
    const isButtonLike =
      tag === "BUTTON" ||
      el.getAttribute("role") === "button" ||
      (tag === "A" && !el.querySelector("img") && rect.height < 90);

    if (isButtonLike && rect.height < 100) {
      const text = (el instanceof HTMLElement ? el.innerText : el.textContent ?? "").trim();
      const borderWidth = parseFloat(cs.borderTopWidth) || 0;
      const plainNavLink =
        tag === "A" && borderWidth === 0 && isTransparent(cs.backgroundColor);

      if (!text) {
        boxes.push({
          x: rect.left,
          y: rect.top,
          w: rect.width,
          h: rect.height,
          kind: "btn",
          label: "ICON",
          radius: cs.borderRadius || "0px",
        });
      } else if (plainNavLink) {
        navCount += 1;
        boxes.push({
          x: rect.left,
          y: rect.top,
          w: rect.width,
          h: rect.height,
          kind: "text",
          label: `NAV ${padTwo(navCount)}`,
          radius: cs.borderRadius || "0px",
          text,
          textStyle: extractTextStyle(cs),
          pad: extractPadding(cs),
        });
      } else {
        btnCount += 1;
        boxes.push({
          x: rect.left,
          y: rect.top,
          w: rect.width,
          h: rect.height,
          kind: "btn",
          label: `BTN ${padTwo(btnCount)}`,
          radius: cs.borderRadius || "0px",
          text,
          textStyle: extractTextStyle(cs),
          pad: extractPadding(cs),
        });
      }
      return;
    }

    // 4. Card containers (keep recursing into children)
    const borderTop = parseFloat(cs.borderTopWidth) || 0;
    const radiusTopLeft = parseFloat(cs.borderTopLeftRadius) || 0;
    if (
      tag !== "BODY" &&
      rect.height >= 50 &&
      rect.height <= 360 &&
      !el.querySelector("img") &&
      borderTop > 0 &&
      radiusTopLeft >= 8
    ) {
      boxes.push({
        x: rect.left,
        y: rect.top,
        w: rect.width,
        h: rect.height,
        kind: "card",
        label: "CARD",
        radius: cs.borderRadius || "0px",
      });
    }

    // 5. Direct text elements
    if (tag !== "BODY" && hasDirectText(el)) {
      const text = (el instanceof HTMLElement ? el.innerText : el.textContent ?? "").trim();
      if (text) {
        let label: string;
        if (tag === "H1") {
          label = "TITLE";
        } else if (/^H[2-6]$/.test(tag)) {
          label = tag;
        } else {
          copyCount += 1;
          label = `COPY ${padTwo(copyCount)}`;
        }
        boxes.push({
          x: rect.left,
          y: rect.top,
          w: rect.width,
          h: rect.height,
          kind: "text",
          label,
          radius: "0px",
          text,
          textStyle: extractTextStyle(cs),
          pad: extractPadding(cs),
        });
        return;
      }
    }

    const children = el.children;
    for (let i = 0; i < children.length; i += 1) {
      walk(children[i]);
      if (boxes.length >= MAX_SCANNED_ELEMENTS) return;
    }
  };

  walk(document.body);

  // Clamp overly wide boxes to a centered column
  const colHalf = Math.min(760, vw) / 2;
  const clamped = boxes.map((box) => {
    if (box.w > maxBoxWidth) {
      const clampedW = Math.min(760, vw * MAX_WIDTH_FRACTION);
      return {
        ...box,
        x: Math.max(0, vw / 2 - clampedW / 2),
        w: clampedW,
      };
    }
    return { ...box };
  });

  // Compute common right edge from wide text blocks (>= 300px)
  const wideTextRightEdges = clamped
    .filter((b) => b.kind === "text" && b.w >= 300)
    .map((b) => b.x + b.w);
  const commonRight =
    wideTextRightEdges.length > 0 ? Math.max(...wideTextRightEdges) : null;

  if (commonRight !== null) {
    for (const box of clamped) {
      const qualifies =
        box.w >= 160 && (box.kind !== "text" || box.h >= 40);
      if (qualifies && commonRight - (box.x + box.w) > 8) {
        box.boxW = commonRight - box.x;
      }
    }
  }

  // Sort top-to-bottom, then left-to-right
  clamped.sort((a, b) => (Math.abs(a.y - b.y) > 4 ? a.y - b.y : a.x - b.x));

  // Column vertical guides based on widest scanned box (fallback to 760px centered column)
  let column: ColumnBounds | null = null;
  if (clamped.length > 0) {
    let widest = clamped[0];
    for (const b of clamped) {
      if ((b.boxW ?? b.w) > (widest.boxW ?? widest.w)) {
        widest = b;
      }
    }
    column = {
      l: widest.x,
      r: widest.x + (widest.boxW ?? widest.w),
    };
  } else {
    column = {
      l: Math.max(0, vw / 2 - colHalf),
      r: Math.min(vw, vw / 2 + colHalf),
    };
  }

  return { boxes: clamped, column };
}
