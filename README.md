# Krishna Portfolio

An editorial monochrome, multi-route developer portfolio recreated from the live reference site (`https://portfolio-six-swart-86.vercel.app/`), built with React 18, TypeScript, Vite, Tailwind CSS v3, Framer Motion, Lenis smooth scroll, Iconify, Lucide, Web Audio API, and lazy-loaded Matter.js.

---

## 1. Project Overview

This portfolio uses a centered `760px` dashed-border vertical column framed by full-width diagonal-striped (`bg-stripes`) section bands, `Instrument Serif` display headings, `Inter` body text, and `JetBrains Mono` technical metadata. Dark mode (`#0a0a0a`) is the default theme with circular View-Transition switching to light mode (`#fcfcfb`).

All planning, audit, and architectural documentation is tracked in the repository root:
- [reference-audit.md](./reference-audit.md) — Live reference audit (source of truth)
- [architecture.md](./architecture.md) — 14-domain system architecture
- [implementation-plan.md](./implementation-plan.md) — Master plan & intentional bug fixes
- [asset-inventory.md](./asset-inventory.md) & [asset-manifest.json](./asset-manifest.json) — Verified local asset inventory (30 files)
- [route-feature-matrix.md](./route-feature-matrix.md) — Complete 11-route feature matrix
- [implementation-stages.md](./implementation-stages.md) — 10-stage build sequence
- [visual-verification-checklist.md](./visual-verification-checklist.md) — Manual side-by-side visual QA checklist

---

## 2. Implemented Features

- **Blueprint / Setting-Out Sheet Preloader:** ~5.2s full-screen architectural wireframe intro scanning up to 70 visible DOM elements, revealing hatched boxes + dimension chips + ghost text at 90%, followed by a `1.05s` top-to-bottom clip-path laser wipe (skipped under `prefers-reduced-motion`).
- **Morphing Fixed Navbar:** Transitions at `scrollY > 10` from a full-width header into a centered `763px` floating bar, with directional hover underlines, circular View-Transition theme toggle, Command Palette trigger, and animated mobile drawer.
- **Command Palette (`⌘K` / `Ctrl+K`):** Portal modal with live search across navigation, projects (synced to `/projects?search=`), and quick actions (theme toggle, LeetCode, Resume, copy email), full keyboard navigation, and focus restoration.
- **Custom Cursor Label:** Spring-smoothed contextual pill (`"YOU"` or `[data-cursor-label]`) active exclusively on fine-pointer hover devices.
- **Home Page (`/`):**
  - Starry Night GIF banner with scanline/grid overlays, clickable dual-avatar switcher with CRT scanline, glitch serif `h1`, `3.2s` rotating role ticker, live visitor counter, and desktop floating widgets (**Verlet-rope `"HIRE ME"` neon sign**, **4 floating avatar bubbles**, and **3D blue Memory Folder** opening the full Memory Board modal).
  - About & Developer Snapshot, 5-link Contact Strip, category-filterable Projects grid + detail modal, Experience, 7-tab Tech Stack with 37 Iconify skill badges, live GitHub Activity contribution heatmap with deterministic fallback, and `xl:` hover-expanding **"On this page"** scroll-spy rail.
  - Interactive 4-band Footer (`"Let's Talk"` CTA, mouse-trail thumbprint stamper, 5-quote `6s` carousel, live `1s` IST clock).
- **Core Sub-Pages:** `/projects` (URL `?search=` synchronized), `/certifications` (4 certifications + 3 education records), `/experience` (detailed view + inline credentials), `/contact` (copy email, hover/focus social preview cards, live IST clock, client-side validated form).
- **Writing & Playgrounds (Code-Split via `React.lazy`):**
  - `/writing` — Editorial hero, empty state (`"Articles Coming Soon"`), and Medium card.
  - `/experiments` — Playground directory linking to all 3 experiments.
  - `/experiments/memory-box` — Standalone `100dvh` drag-and-drop Memory Board with 11 photos, Verlet pink strings, deferred on-demand MP3 playback, inline caption editing, local audio upload, and card removal.
  - `/experiments/vending-machine` — Isometric `440×700` SVG vending machine with coin drag, motorized coil dispense, gravity bounce physics, keyboard controls (`c`/`Space`, `1–9`, `t`), and 9 procedural Web Audio synthesized sounds.
  - `/experiments/404` & `*` — Lazy-loaded Matter.js draggable neon `"404"` physics sign, swinging pendulum frame, hanging Verlet cables, and neon flicker.

---

## 3. Technology Stack

| Category | Packages |
|---|---|
| UI Runtime | `react@^18.3.1`, `react-dom@^18.3.1` |
| Routing | `react-router-dom@^6.30.4` |
| Build & Types | `vite@^6.1.0`, `typescript@~5.7.2`, `@vitejs/plugin-react@^4.3.4` |
| Styling | `tailwindcss@^3.4.17`, `postcss@^8.4.49`, `autoprefixer@^10.4.20` |
| Motion & Scroll | `framer-motion@^11.15.0`, `lenis@^1.3.26` |
| Icons | `lucide-react@^0.475.0`, `@iconify/react@^5.2.0` |
| Physics | `matter-js@^0.20.0`, `@types/matter-js@^0.19.6` |
| Analytics | `@vercel/analytics@^2.0.1` |

---

## 4. Project Structure

```text
krishna-portfolio/
├── index.html                          # Google Fonts, favicon, pre-paint theme script
├── package.json                        # Scripts & pinned dependencies
├── vite.config.ts                      # Vite build + manualChunks (react, motion, matter)
├── tailwind.config.ts                  # Fonts, keyframes, darkMode: "class"
├── tsconfig.json                       # Strict TypeScript config
├── asset-manifest.json                 # Byte-verified manifest of all 30 local assets
├── public/
│   └── assets/
│       ├── profile/                    # profile.webp, profile2.webp, social-banner.gif
│       ├── projects/                   # voice-rag.webp, linkshub.webp
│       ├── experiments/                # memory-box.webp, vending-machine.webp, 404.webp
│       ├── photos/                     # 11 Memory Box WebP photos
│       └── music/                      # 11 Memory Box MP3 clips (deferred on-demand)
└── src/
    ├── main.tsx                        # React StrictMode mount
    ├── App.tsx                         # Providers, Preloader, Cursor, Routes & Suspense
    ├── types/portfolio.ts              # Strict TypeScript domain models
    ├── context/                        # ThemeContext, SmoothScrollContext, VisitorContext
    ├── hooks/                          # Scroll, scroll-spy, clock, GitHub, reduced-motion, scroll-lock
    ├── data/                           # Centralized typed data & ASSETS registry
    ├── styles/                         # tokens.css, global.css, preloader.css, memory-board.css, vending-machine.css
    ├── utils/vendingAudio.ts           # Procedural Web Audio synthesizer (9 voices)
    ├── components/
    │   ├── icons/                      # BrandIcons (GitHub, LinkedIn, LeetCode, Medium, Verified)
    │   ├── layout/                     # AppLayout, Container, SectionBand, StripedSpacer, Navbar, Footer, OnThisPageRail, BottomBlur, ScrollRestoration
    │   ├── motion/                     # Reveal
    │   ├── preloader/                  # BlueprintPreloader, domScanner
    │   └── interactive/                # CommandPalette, CustomCursorLabel, HireMeNeon, FloatingBubble, MemoryFolder, MemoryBoard, ProjectCard, ProjectModal, SocialHoverCards, LiveClock, VendingMachine, Physics404
    ├── sections/                       # Hero, About, ContactStrip, Projects, Experience, OpenSource, TechStack, WritingList, GitHubActivity
    └── pages/                          # HomePage, ProjectsPage, CertificationsPage, ExperiencePage, ContactPage, WritingPage, ExperimentsPage, MemoryBoxPage, VendingMachinePage, NotFoundPage
```

---

## 5. Installation & Setup

Prerequisites: **Node.js 18+** (tested with Node `v22.11.0`) and **npm**.

```bash
git clone https://github.com/krishnareddy756/krishna-portfolio.git
cd krishna-portfolio
npm install
```

---

## 6. Development Server

```bash
npm run dev
```

Starts the Vite dev server (default `http://localhost:5173`).

---

## 7. Production Build & Preview

```bash
npm run build
npm run preview
```

`npm run build` runs `tsc --noEmit && vite build` and writes the production bundle to `dist/`.

---

## 8. TypeScript Validation

```bash
npm run typecheck
# or directly:
npx tsc --noEmit
```

---

## 9. Deployment Instructions (Vercel)

1. Push the repository to GitHub (already linked to `krishnareddy756/krishna-portfolio`).
2. Import the repository in the Vercel Dashboard:
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
3. **SPA Rewrite Rule:** Because this app uses client-side React Router v6 (`BrowserRouter`), configure SPA rewrites so direct URLs (such as `/projects`, `/experiments/memory-box`, `/experiments/404`, or unknown wildcard paths) serve `index.html`. Add a `vercel.json` in the root if not configured in Vercel Project Settings:

```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

---

## 10. Route Directory

| Route | Component | Lazy-Loaded | Global Chrome (Nav / Footer / Palette) |
|---|---|---:|---|
| `/` | `HomePage` | No | Shown (+ `xl:` Side Rail) |
| `/projects` | `ProjectsPage` | No | Shown |
| `/certifications` | `CertificationsPage` | No | Shown |
| `/experience` | `ExperiencePage` | No | Shown |
| `/contact` | `ContactPage` | No | Shown |
| `/writing` | `WritingPage` | Yes | Shown |
| `/experiments` | `ExperimentsPage` | Yes | Shown |
| `/experiments/memory-box` | `MemoryBoxPage` | Yes | Hidden (full-screen `100dvh`) |
| `/experiments/vending-machine` | `VendingMachinePage` | Yes | Hidden (full-screen) |
| `/experiments/404` | `NotFoundPage` | Yes (`matter-js` split) | Hidden |
| `*` | `NotFoundPage` | Yes (`matter-js` split) | Hidden |

---

## 11. Asset & Audio Organization

All 30 verified media files (`14,358,649` bytes total) are self-hosted locally under `public/assets/` and referenced exclusively through [src/data/assets.ts](./src/data/assets.ts) (zero remote media hotlinking):
- **Hero media (`loading="eager"`):** `public/assets/profile/profile.webp`, `social-banner.gif`.
- **Non-hero images (`loading="lazy"`):** `profile2.webp`, 2 project previews (`public/assets/projects/`), 3 experiment thumbnails (`public/assets/experiments/`), and 11 Memory Box photos (`public/assets/photos/`).
- **Memory Box audio (`preload="none"`):** 11 MP3 clips (`public/assets/music/`) are never auto-preloaded; each track is assigned to `<audio>` strictly on user click/drag/keyboard selection.
- **Vending Machine audio:** 100% procedural Web Audio API synthesis (`src/utils/vendingAudio.ts`), initialized lazily on the first user interaction and disposed on unmount.

---

## 12. Environment Variables

**None required.** No `.env` variables, API keys, or secrets are used in this application.

---

## 13. External Services & Fallback Behavior

| Service | Usage | Failure / Offline Fallback |
|---|---|---|
| Google Fonts (`fonts.googleapis.com`) | `Instrument Serif`, `Inter`, `JetBrains Mono`, `Space Grotesk` | Falls back cleanly to `Georgia`, `system-ui`, `ui-monospace` |
| CountAPI (`countapi.mileshilliard.com`) | Live visitor counter in Hero (session-guarded via `sessionStorage`) | Silently falls back to `0` without errors |
| GitHub Contributions API (`github-contributions-api.jogruber.de`) | 53-week GitHub Activity heatmap | Renders deterministic 371-cell fallback grid (`"500+ commits in the last year"`) |
| Iconify API (`api.iconify.design`) | 37 Tech Stack skill badges & 7 tab icons | Falls back to `lucide:code-2` / `lucide:layers` |
| Vercel Analytics (`@vercel/analytics/react`) | Production pageview analytics on Vercel | Safe no-op locally |
| Contact Form (`/contact`) | Client-side validation & preview banner | Client-only by design (no backend email server); directs users to `mailto:krishnareddy1604k@gmail.com` |

---

## 14. Known Limitations & Pending Manual Checks

- **Rendered visual & interactive browser QA is pending:** Chrome DevTools MCP was unavailable during implementation, so side-by-side visual screenshot comparison and live interactive testing in a browser have **not** yet been completed. Follow [visual-verification-checklist.md](./visual-verification-checklist.md) locally with `npm run dev` or `npm run preview`.
- **Dependency advisory note:** `npm audit` reports `2` advisories (`1 moderate`, `1 high`) in `react-router` / `react-router-dom@^6.30.4` whose automated fix (`npm audit fix --force`) requires a breaking major upgrade to `react-router-dom@7.x`. Retained v6 to match the audited architecture; the SSR/redirect advisories do not affect this static client-side SPA.
