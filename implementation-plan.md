# Master Implementation Plan — Krishna Portfolio

**Source of Truth:** https://portfolio-six-swart-86.vercel.app/  
**Audit Reference:** [reference-audit.md](./reference-audit.md) *(supersedes [portfolio-recreation-brief.md](./portfolio-recreation-brief.md))*  
**Companion Phase 2 Documents:**
- [architecture.md](./architecture.md) — 14-point system architecture
- [asset-inventory.md](./asset-inventory.md) — verified inventory of all 30 static media files, fonts, icons & CSS textures
- [route-feature-matrix.md](./route-feature-matrix.md) — complete 11-route × feature × chrome × fix matrix
- [implementation-stages.md](./implementation-stages.md) — 10-stage execution roadmap (Stages 0–9) with validation gates

---

## 1. Guiding Principles & Scope

1. **Single Source of Truth:** Recreate the live deployed **editorial monochrome multi-route portfolio** (`#0a0a0a` dark / `#fcfcfb` light, `760px` dashed-border column, striped `Instrument Serif` section bands, Blueprint Preloader, Lenis smooth scroll, Framer Motion choreography, and interactive playgrounds). The older VS Code-themed single-page brief will **not** be implemented.
2. **Zero Omitted Features:** Every audited route (5 core routes + Writing + Experiments index + Memory Box + Vending Machine + Physics 404 + Wildcard `*`) and every audited Home interaction (Hero Memory Folder, Verlet `"HIRE ME"` neon sign, 4 floating bubbles, avatar switcher, custom cursor label, `⌘K` Command Palette, `xl:` scroll-spy side rail, interactive footer thumbprint trail & quote carousel) is included.
3. **Core First, Then Playgrounds:** Deliver Stages 0–5 (foundation, preloader, global overlays, full Home page, `/projects`, `/certifications`, `/experience`, `/contact`) before Stages 6–8 (`/writing`, `/experiments`, Memory Box standalone, Vending Machine, Physics 404).
4. **Local Self-Hosted Assets:** Copy verified live media assets into `public/assets/` during Stage 0 (zero hotlinking to Vercel).

---

## 2. Technology Stack (Matching Live Deployment)

Pinned in `package.json` during Stage 0:

| Category | Package | Target Version | Role |
|---|---|---|---|
| Framework | `react`, `react-dom` | `^18.3.1` | Core UI runtime (matching live React 18) |
| Routing | `react-router-dom` | `^6.30.4` | 11-route SPA + `useSearchParams` query sync |
| Build & Types | `vite`, `typescript`, `@vitejs/plugin-react` | Vite `^6.1.0`, TS `~5.7.2` | Dev server, strict type-checking, route code-splitting |
| Styling | `tailwindcss`, `postcss`, `autoprefixer` | Tailwind `^3.4.17` | Exact Tailwind v3 utility parity with audited classes |
| Motion | `framer-motion` | `^11.15.0` | `AnimatePresence`, `layoutId`, springs, `whileInView`, `useSpring` |
| Smooth Scroll | `lenis` | `^1.3.26` | Smooth wheel + anchor scrolling (`lerp: 0.08`) |
| Icons | `lucide-react`, `@iconify/react` | `^0.475.0`, `^5.2.0` | UI chrome icons + 37 Tech Stack badges |
| Physics | `matter-js`, `@types/matter-js` | `^0.20.0` | Lazy-loaded draggable neon `"404"` rigid bodies |
| Analytics | `@vercel/analytics` | `^2.0.1` | Optional production analytics hook (safe no-op locally) |

---

## 3. Intentional Code-Quality & Bug Fixes (Zero Visual Compromise)

Every live-site defect uncovered in Phase 1 will be repaired cleanly while preserving exact visual fidelity:

| # | Live-Site Bug / Quirk (`[CODE]`) | Root Cause in Live Bundle | Planned Clean Fix | Visual Impact |
|---|---|---|---|---|
| 1 | **Undefined CSS custom properties `--accent` & `--line-active`** | Used in `/certifications` & `/experience` (`text-[var(--accent)]`, `hover:border-[var(--line-active)]`) but never declared in `:root` or `.light`. | Define `--accent` (`#f5f5f4` dark / `#18181b` light) and `--line-active` (`rgba(255,255,255,0.28)` dark / `rgba(0,0,0,0.28)` light) in `tokens.css`. | Restores intended monochrome border hover & accent styling without altering palette. |
| 2 | **Broken `/projects?search=` Command Palette navigation** | Command Palette navigates to `/projects?search={title}`, but `ProjectsSection` never reads `URLSearchParams`. | Sync `ProjectsSection` search state bidirectionally with `useSearchParams()`. | Clicking `"View UnitedAir AI"` in `⌘K` now immediately filters `/projects`. |
| 3 | **Unserved `/fonts/amiamie/*` `@font-face` rules** | CSS declares 9 Amiamie OTF/TTF files that return `index.html` (`200 text/html`) on Vercel. | Remove dead `@font-face` declarations; load `Instrument Serif`, `Inter`, `JetBrains Mono`, and `Space Grotesk` via Google Fonts `<link>` in `index.html`. | Identical typography to live site (which already falls back to `Inter`) with zero failed/mis-typed font requests. |
| 4 | **Miscompiled Tailwind `font-[var(--font-mono)]` / `font-[var(--font-amiamie-round)]`** | Tailwind v3 parsed arbitrary `font-[var(...)]` as `font-weight` instead of `font-family` on `HireMeNeon` and `Physics404`. | Use proper `font-mono` / `font-[family-name:var(--font-sans)]` or explicit CSS classes. | Fixes intended monospace `"SYSTEM ERROR"` label and clean neon typography. |
| 5 | **Dead empty `"Follow on Medium"` anchor on `/writing`** | `me.socials.medium` is `""`, rendering `<a href="" target="_blank">` (reloads page in a new tab). | Render a clean non-navigating `"Coming Soon"` disabled button state when `socials.medium` is empty; activate external link automatically once populated. | Preserves exact card layout while eliminating broken link behavior. |
| 6 | **Dead `/#opensource` item in Command Palette** | Command Palette lists `"Go to Open Source"` (`/#opensource`), even though `OpenSourceSection` returns `null` when `openSourceContributions` is empty. | Conditionally include Open Source in Command Palette only when `openSourceContributions.length > 0`. | Prevents dead no-op commands. |
| 7 | **Vending Machine ignores site `.light`/`.dark` toggle** | Embedded `.hlv` CSS only checks `@media (prefers-color-scheme: dark)`. | Support `html.light .hlv` and `html.dark .hlv` alongside `prefers-color-scheme`. | Theme consistency when toggling dark/light mode. |
| 8 | **Lenis & route/hash scroll desync** | `ScrollRestoration` uses raw `window.scrollTo` + `setTimeout(100)` without coordinating Lenis. | Call `lenis.scrollTo(..., { immediate: true })` via `SmoothScrollContext` with native fallback. | Reliable top-of-page and `#section` scrolling on every route transition. |
| 9 | **Modal / Drawer / Form Accessibility** | Missing `<label htmlFor>` bindings on Contact inputs, no `Escape` close on mobile navbar menu, no `aria-live` announcements for copy/submit, hover-only social preview cards. | Add proper `<label htmlFor>`, `Escape` handlers, `aria-live="polite"` status regions, `:focus-visible` outlines, and `focus-within` support on `SocialHoverCards`. | Zero visual change at rest; full keyboard & screen-reader usability. |
| 10 | **Heavy bundle weight from `matter-js` on initial load** | Live site bundles all 727 KB (including `matter-js`) into a single JS file. | `React.lazy` code-split `/writing` and `/experiments/*` (including `Physics404`). | Faster initial load on `/` with identical runtime features. |

---

## 4. Visual Accuracy & Browser Verification Status

### Current Limitation (Phase 2 Attempt Confirmed)
- A second browser capture attempt was executed during Phase 2 (`Reference Screenshot Capturer` subagent). **Chrome DevTools MCP remains disconnected/unavailable** in this environment (no Chrome DevTools tools registered), so **no rendered desktop, tablet, or mobile screenshots of the live site could be captured**.
- **Explicit Disclaimer:** All design specifications, layout dimensions, colors, Tailwind utilities, and animation parameters in these planning documents come from exact extraction of the live production HTML, CSS, and JavaScript bundles plus live HTTP asset checks (`[CODE]`). **Pixel-perfect visual accuracy is NOT claimed solely from code extraction.**

### Visual Details Requiring Manual Side-by-Side Verification (During Stage 9 / User Review)
Once implemented (or if Chrome remote debugging is re-enabled), visually compare the local dev server side-by-side against `https://portfolio-six-swart-86.vercel.app/` at `1440×900`, `768×1024`, and `375×812` for:
1. **Blueprint Preloader pacing & alignment:** Exact overlap of `.pl-box` wireframes, `.pl-dim` measurement chips, `.ghost` text transition at 90%, and `.pl-edge` laser wipe smoothness.
2. **Hero floating widget positioning:** Visual placement of the blue `MemoryFolder` (`left-[4%] bottom-[-290%]`), the 4 `FloatingBubble` (`Xa`) offsets (`top-[30%]`, `top-[560%]`, `top-[700%]`, `top-[1060%]`), and the `"HIRE ME"` Verlet rope anchor (`max(105, innerWidth/2 - 770)`) relative to the `760px` column on `1280px` and `1440px+` screens.
3. **Hero visual effects:** `text-glitch` chromatic shadow legibility on light vs. dark mode, CRT scanline visibility over `/profile.webp`, and `/social-banner.gif` crop/aspect framing.
4. **Light-mode contrast:** Readability of fixed dark widgets (`CommandPalette`, `SocialHoverCards`), `.bg-stripes` subtlety, and newly defined `--accent` / `--line-active` values on `/certifications` and `/experience`.
5. **Responsive overflow & touch ergonomics:** GitHub heatmap horizontal scroll on `375px`, mobile navbar dropdown height, Project card skewed image crop on narrow viewports, and Memory Box `150×150` frame on mobile.
6. **External API live responses:** Real-time rendering of `countapi.mileshilliard.com` view count and `github-contributions-api.jogruber.de` contribution levels (and graceful fallback if blocked/offline).

---

## 5. Verification & Quality Gates Across Implementation

Every stage in [implementation-stages.md](./implementation-stages.md) must pass before advancing:
- **Static checks:** `tsc --noEmit` (zero errors) + `vite build` (clean production bundle + verified lazy chunks).
- **Functional checks:** All interactive controls, routes, modals, filters, URL query params, theme persistence, and reduced-motion shortcuts verified.
- **Resource hygiene:** Zero leaked `requestAnimationFrame` loops, timers, `AudioContext` instances, or Matter.js engines across route transitions.
- **Asset integrity:** All 30 local assets verified loading with HTTP `200` from `/assets/...` (zero broken external hotlinks).

---

## 6. Approval Gate Before Phase 3 Implementation

No application code or components have been written. Please review the five Phase 2 documents and confirm:
1. **Approve the architecture, route matrix, and 10-stage plan** to begin Stage 0.
2. **Audio clips confirmation (`asset-inventory.md` Section 6):** Should Stage 0 copy all **30 verified assets** (19 images/GIF + 11 MP3 clips, ~13.7 MB total) into `public/assets/`, or copy only the **19 visual assets** (~2.14 MB) and leave Memory Box audio to user uploads?
3. *(Optional)* If you can enable Chrome remote debugging (`chrome://inspect/#remote-debugging`) or share desktop/mobile screenshots of the live site before Stage 9, we can run visual comparison checks directly.
