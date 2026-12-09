# Implementation Stages — Krishna Portfolio

**Source of Truth:** https://portfolio-six-swart-86.vercel.app/  
**Approach:** Core portfolio routes and shared visual systems first (Stages 0–5), followed by Writing & Experiments index (Stage 6), interactive Experiments (Stages 7–8), and final QA / visual verification (Stage 9).

---

## Stage 0: Tooling, Dependencies & Local Assets Setup

- **Goal:** Establish a clean, compiling Vite + React 18 + TypeScript + Tailwind CSS v3 project and migrate all verified static assets locally into `public/assets/`.
- **Dependencies on previous stages:** None.
- **Packages to install:**
  - Production: `react@^18.3.1`, `react-dom@^18.3.1`, `react-router-dom@^6.30.4`, `framer-motion@^11.15.0`, `lenis@^1.3.26`, `lucide-react@^0.475.0`, `@iconify/react@^5.2.0`, `matter-js@^0.20.0`, `@vercel/analytics@^2.0.1`
  - Dev: `vite`, `@vitejs/plugin-react`, `typescript`, `@types/react`, `@types/react-dom`, `@types/matter-js`, `tailwindcss@^3.4.17`, `postcss`, `autoprefixer`
- **Files to create / modify:**
  - `package.json`, `index.html`, `vite.config.ts`, `tailwind.config.ts`, `postcss.config.js`, `tsconfig.json`, `src/main.tsx`
  - `src/styles/tokens.css`, `src/styles/global.css`
  - `src/data/assets.ts` + downloaded verified assets in `public/assets/{profile,projects,experiments,photos,music}/`
- **Implementation sequence:**
  1. Pin React 18 + all audited dependencies in `package.json` and install.
  2. Configure Vite, TypeScript (`strict: true`), PostCSS, and Tailwind v3 with custom font families (`Instrument Serif`, `Inter`, `JetBrains Mono`, `Space Grotesk`) and keyframes (`fade-up`, `scanline`, `theme-reveal`).
  3. Add Google Fonts links, favicon (`/assets/profile/profile.webp`), title, and meta description to `index.html`.
  4. Write `tokens.css` (`:root` dark + `.light`, including defined `--accent` and `--line-active`) and `global.css` (`.bg-stripes`, `.text-glitch`, `.bottom-blur`, `::view-transition-*`, Lenis rules, scrollbar hiding).
  5. Download all 30 verified live assets into `public/assets/` and map them in `src/data/assets.ts`.
- **Validation criteria:**
  - `npm run build` succeeds with zero TypeScript or CSS errors.
  - All 30 local files exist under `public/assets/` with non-zero byte sizes matching `asset-inventory.md`.
  - No broken `/fonts/amiamie/` network requests occur on load.

---

## Stage 1: Typed Data Layer, Context Providers & Shared Layout Shell

- **Goal:** Build the typed data modules, Theme/Lenis/Visitor providers, shared architectural layout primitives (`ct`, `bn`, `zu`), Morphing Navbar, Footer, Bottom Blur, and Route Shell.
- **Dependencies on previous stages:** Stage 0.
- **Files to create / modify:**
  - `src/types/portfolio.ts`
  - `src/data/{profile,navigation,projects,experience,skills,education,certifications,writing,experiments,memories,quotes}.ts`
  - `src/context/{ThemeContext,SmoothScrollContext,VisitorContext}.tsx`
  - `src/hooks/{useScrolled,useScrollSpy,useReducedMotion,useFinePointer,useISTClock,useBodyScrollLock}.ts`
  - `src/components/icons/BrandIcons.tsx`
  - `src/components/motion/Reveal.tsx`
  - `src/components/layout/{Container,SectionBand,StripedSpacer,Navbar,Footer,BottomBlur,ScrollRestoration}.tsx`
  - `src/App.tsx` (initial router shell wiring)
- **Implementation sequence:**
  1. Create strict TypeScript interfaces and populate every `src/data/*.ts` file verbatim from `reference-audit.md`.
  2. Implement `ThemeContext` (`localStorage("theme")`, `document.startViewTransition` circular reveal from button coordinates, reduced-motion guard).
  3. Implement `SmoothScrollContext` (Lenis `lerp: 0.08`, `anchors: true`, `syncTouch: false`) and `VisitorContext` (`countapi` + `sessionStorage`).
  4. Build `Container`, `SectionBand` (with 4× `3px` corner crosshair dots), `StripedSpacer`, and `BottomBlur`.
  5. Build `Navbar` (scroll morph at `scrollY > 10`, desktop directional underline wipe, mobile `AnimatePresence` drawer, theme & search buttons).
  6. Build `Footer` (`"Scrolled Too Far"` CTA, mouse-trail thumbprint stamper, 5-quote `6000ms` carousel, live `1000ms` IST clock credits).
  7. Wire `BrowserRouter`, `Routes`, and `ScrollRestoration` in `App.tsx`.
- **Validation criteria:**
  - Theme toggles smoothly between dark (`#0a0a0a`) and light (`#fcfcfb`) with circular View Transition and persists across reload.
  - Navbar morphs at `scrollY > 10`; mobile menu opens/closes via toggle, link click, route change, and `Escape`.
  - Footer thumbprint trail stamps on mouse move (`>=44px` delta, max 15, `1500ms` exit), quotes rotate every `6s`, IST clock ticks every `1s`.

---

## Stage 2: Blueprint Wireframe Preloader & Global Interactive Overlays

- **Goal:** Recreate the signature ~5.2s Blueprint / Setting-Out Sheet Preloader, the `⌘K` Command Palette, and the Custom Cursor Label.
- **Dependencies on previous stages:** Stage 1.
- **Files to create / modify:**
  - `src/styles/preloader.css`
  - `src/components/preloader/{domScanner.ts,BlueprintPreloader.tsx}`
  - `src/components/interactive/{CommandPalette.tsx,CustomCursorLabel.tsx}`
  - `src/App.tsx` (mount preloader, cursor label, command palette, `Cmd/Ctrl+K` listener)
- **Implementation sequence:**
  1. Port `.pl-*` blueprint grid, hatched box, dimension line, ghost text, and `1.05s` clip-path wipe + `.pl-edge` laser styles into `preloader.css`.
  2. Implement `domScanner.ts` (viewport walk, <=70 items, `media`/`btn`/`card`/`text` classification, right-edge alignment, top-to-bottom sort).
  3. Implement `BlueprintPreloader.tsx` (`250/700/1300/2000/2800ms` scans, `3600ms` ease-in-out-quad counter capped at `92` until `load`, `.pl-text` at `90%`, `350ms` hold, `1250ms` wipe & cleanup, scroll/wheel/touch/key locks, reduced-motion skip).
  4. Implement `CommandPalette.tsx` (`Cmd/Ctrl+K`, substring filtering across navigation/projects/actions, `ArrowUp`/`ArrowDown`/`Enter`/`Escape`, copy email `1s` feedback, `/projects?search=` routing).
  5. Implement `CustomCursorLabel.tsx` (fine-pointer check, `useSpring` follow, `[data-cursor-label]` lookup with `"YOU"` fallback).
- **Validation criteria:**
  - Fresh load runs the complete ~5.2s blueprint scan → ghost text → laser wipe sequence and releases scroll lock cleanly afterward.
  - Reload repeats preloader (`oncePerSession: false`); enabling `prefers-reduced-motion: reduce` skips it instantly.
  - `Cmd/Ctrl+K` opens/closes palette on standard routes and is disabled on `/experiments/*` and `404`.
  - Cursor pill follows mouse smoothly on desktop, updates label on `[data-cursor-label]` elements, and stays unmounted on touch/coarse devices.

---

## Stage 3: Home Page — Core Content Sections & Side Rail

- **Goal:** Build the primary Home (`/`) editorial sections: Hero core (banner + profile row + rotating roles), About, Contact Strip, Projects (cards + filter + detail modal), Experience, Tech Stack, GitHub Activity, and "On this page" side rail.
- **Dependencies on previous stages:** Stage 1, Stage 2.
- **Files to create / modify:**
  - `src/hooks/useGitHubContributions.ts`
  - `src/components/interactive/{ProjectCard.tsx,ProjectModal.tsx}`
  - `src/components/layout/OnThisPageRail.tsx`
  - `src/sections/{HeroSection,AboutSection,ContactStripSection,ProjectsSection,ExperienceSection,OpenSourceSection,TechStackSection,WritingListSection,GitHubActivitySection}.tsx`
  - `src/pages/HomePage.tsx`
- **Implementation sequence:**
  1. Build `HeroSection` core (Starry Night GIF banner with overlays, `80×80` dual-avatar switcher with CRT scanline + rotate button, glitch serif `h1`, `3200ms` rotating role ticker, location + live view counter, `"⌘K"` button).
  2. Build `AboutSection` (3 animated paragraphs + Developer Snapshot card) and `ContactStripSection` (5-link responsive grid).
  3. Build `ProjectCard` (viewfinder `REC`/`ISO 400` hover overlay, Live/Featured badges, skewed preview, stack chips, repo icon), `ProjectModal` (portal, `16:7` image, 2-col story/stack, scroll lock, `Escape` close), and `ProjectsSection` (inline filter pills + `AnimatePresence mode="popLayout"` + `"View All Projects"` button).
  4. Build `ExperienceSection` (compact + detailed modes) and conditional `OpenSourceSection` / `WritingListSection`.
  5. Build `TechStackSection` (7 tabs with `layoutId` spring pill + 37 Iconify skill chips).
  6. Build `useGitHubContributions` + `GitHubActivitySection` (live API + deterministic djb2/LCG fallback + 7-row heatmap + legend).
  7. Build `OnThisPageRail` (`xl:` hover-expanding rail with `scrollY + 180` scroll spy) and assemble `HomePage`.
- **Validation criteria:**
  - All 7 visible Home sections render in exact audited order with matching IDs (`#about`, `#contact`, `#projects`, `#experience`, `#skills`, `#github`).
  - Avatar click/button switches between `profile.webp` and `profile2.webp`.
  - Project category filters, modal open/close, Tech Stack tabs, GitHub heatmap scroll/fallback, and `xl:` side rail scroll-spy all operate smoothly.

---

## Stage 4: Home Page — Signature Desktop Floating Interactions

- **Goal:** Add the Hero's interactive desktop embellishments: Verlet-rope `"HIRE ME"` neon sign, 4 floating avatar bubbles, and interactive 3D blue Memory Folder (wired to the Memory Board modal).
- **Dependencies on previous stages:** Stage 3 (Memory Board modal mounts a lightweight placeholder until Stage 7 completes `MemoryBoard.tsx`, or Stage 4 implements `MemoryBoard` alongside `MemoryFolder` so Hero folder works end-to-end immediately — **recommended: implement `MemoryBoard` in Stage 4 and reuse directly in Stage 7 `/experiments/memory-box`**).
- **Files to create / modify:**
  - `src/styles/memory-board.css`
  - `src/components/interactive/{HireMeNeon.tsx,FloatingBubble.tsx,MemoryFolder.tsx,MemoryBoard.tsx}`
  - `src/sections/HeroSection.tsx` (integrate `HireMeNeon`, `FloatingBubble` ×4, `MemoryFolder`)
- **Implementation sequence:**
  1. Implement `HireMeNeon.tsx` (22-point Verlet rope canvas with `170px` mouse repel + 3-layer neon text shadow + random letter glitch/clip loop starting at `1000ms`).
  2. Implement `FloatingBubble.tsx` (4 `md:block` positioned bubbles with `4s` float loop and `data-cursor-label` messages).
  3. Implement `MemoryBoard.tsx` + `memory-board.css` (11 draggable blur-in photo cards, 16-point Verlet pink strings with wind & mouse repel, drop-frame MP3 player, equalizer bars, caption inline edit, file-picker audio upload, delete, toast).
  4. Implement `MemoryFolder.tsx` (3D SVG flap with `rotateX` spring, 3 polaroid photo cards fanning out on hover/open, blur-in modal portal with `data-lenis-prevent` and `Escape` close).
- **Validation criteria:**
  - `"HIRE ME"` rope reacts smoothly to pointer movement on `>= 1280px` and stays hidden below `xl:`.
  - Clicking the Hero blue folder opens the full Memory Board modal; dragging/clicking a photo plays its local MP3 from `public/assets/music/`; closing pauses audio and restores body scroll.
  - All canvas `rAF` loops and audio resources tear down cleanly on unmount.

---

## Stage 5: Core Portfolio Sub-Pages (`/projects`, `/certifications`, `/experience`, `/contact`)

- **Goal:** Complete all 4 remaining core navigation routes with full interactivity and fixed URL/token quality issues.
- **Dependencies on previous stages:** Stage 3.
- **Files to create / modify:**
  - `src/components/interactive/{SocialHoverCards.tsx,LiveClock.tsx}`
  - `src/pages/{ProjectsPage,CertificationsPage,ExperiencePage,ContactPage}.tsx`
  - `src/sections/ProjectsSection.tsx` (sync search input with `useSearchParams` `?search=`)
- **Implementation sequence:**
  1. Build `ProjectsPage` with `isSearchable={true}` and bidirectional `?search=` query sync (testing jump from Command Palette `"View UnitedAir AI"`).
  2. Build `CertificationsPage` (`M4`: 4 certifications in 2-col grid + 3 formal education cards with calendar/location/score chips).
  3. Build `ExperiencePage` (`_S(isDetailed=true)` + `US()`).
  4. Build `SocialHoverCards` (`P4`: 5 dark pills with animated hover/focus profile preview cards using local banner/avatar) and `LiveClock` (`E4`).
  5. Build `ContactPage` (`j4`: 2×2 bordered grid, Direct Inbox + copy email with `2s` checkmark, `SocialHoverCards`, `LiveClock`, availability panel, validated Name/Email/Message form with `4s` `"Message Sent!"` banner & `aria-live`).
- **Validation criteria:**
  - Every navbar link navigates cleanly and highlights its active state.
  - Selecting a project from Command Palette lands on `/projects?search=<title>` with the search box pre-filled and filtered.
  - Contact email copy, hover cards, live clock, HTML5 validation, and form submission/reset work cleanly across desktop & mobile.

---

## Stage 6: Additional Pages — Writing (`/writing`) & Experiments Index (`/experiments`)

- **Goal:** Implement the Writing page and Experiments playground directory (code-split via `React.lazy`).
- **Dependencies on previous stages:** Stage 1, Stage 3.
- **Files to create / modify:**
  - `src/pages/{WritingPage.tsx,ExperimentsPage.tsx}`
  - `src/App.tsx` (lazy route imports + `<Suspense>` fallback)
- **Implementation sequence:**
  1. Build `WritingPage` (`03 / Articles & Insights`, `Writing & Thoughts`, conditional article list or `"Articles Coming Soon"` card, `"Follow on Medium"` card with safe handling when `socials.medium` is empty).
  2. Build `ExperimentsPage` (`SIDE PROJECTS / PLAYGROUND`, 3 interactive rows with local WebP thumbnails, category chips, hover drop-shadow glow, linking to `/experiments/memory-box`, `/experiments/vending-machine`, `/experiments/404`).
- **Validation criteria:**
  - `/writing` and `/experiments` load cleanly via lazy chunks without console warnings or broken empty links.
  - Clicking each experiment row navigates to its target route and hides global navbar/footer chrome.

---

## Stage 7: Interactive Experiments — Memory Box & Vending Machine

- **Goal:** Wire the standalone `/experiments/memory-box` route and build the full isometric SVG + WebAudio Vending Machine at `/experiments/vending-machine`.
- **Dependencies on previous stages:** Stage 4 (`MemoryBoard`), Stage 6.
- **Files to create / modify:**
  - `src/styles/vending-machine.css`
  - `src/components/interactive/VendingMachine.tsx`
  - `src/pages/{MemoryBoxPage.tsx,VendingMachinePage.tsx}`
- **Implementation sequence:**
  1. Build `MemoryBoxPage` (`100dvh` overflow-locked container mounting `<MemoryBoard />`).
  2. Port `.hlv*` styling into `vending-machine.css`, syncing light/dark palette cleanly with site `.light`/`.dark` classes as well as `prefers-color-scheme`.
  3. Build `VendingMachine.tsx` (isometric `440×700` SVG, 3×3 coils/keypad/items, idle bob & pulsing slot, coin drag with perspective squash + `460ms` arc insert, `950ms` motor dispense + bouncing physics fall, tray take, `1300ms` restock, all 9 WebAudio synthesized sounds, sound toggle, keyboard `c`/`Space`/`1–9`/`t`, `aria-live` status).
  4. Build `VendingMachinePage` and connect lazy routes in `App.tsx`.
- **Validation criteria:**
  - `/experiments/memory-box` fills `100dvh` with no chrome or scrollbars and full drag/audio functionality.
  - `/experiments/vending-machine` works via pointer drag, click, and keyboard (`c`, `1–9`, `t`), synthesizes audio when enabled, mutes cleanly, and closes `AudioContext` on unmount.

---

## Stage 8: Physics-Based 404 Page (`/experiments/404` & Wildcard `*`)

- **Goal:** Build the Matter.js draggable neon `"404"` physics sign with Verlet hanging cables and swinging pendulum frame, split into its own async chunk.
- **Dependencies on previous stages:** Stage 6.
- **Files to create / modify:**
  - `src/components/interactive/Physics404.tsx`
  - `src/pages/NotFoundPage.tsx`
  - `src/App.tsx` (lazy route for `/experiments/404` and `*`)
- **Implementation sequence:**
  1. Implement `Physics404.tsx`:
     - Matter.js engine (`gravity.y = 0.55`), 4 static boundary walls, 3 chamfered digit bodies (`4`, `0`, `4`), `MouseConstraint` dragging, `ResizeObserver` wall updates.
     - Background Verlet cables canvas (4 top ropes, `60px` pointer repel).
     - Foreground pendulum swing + 2 suspension wires canvas (`280px` pointer push, random wind gusts).
     - 3-layer glowing neon digit typography + `"SYSTEM ERROR"` label + 4 glowing corner screws + 6 flickering indicator bars.
     - Random digit glitch/clip flicker loop starting at `1200ms`.
  2. Wrap in `NotFoundPage.tsx` and wire `/experiments/404` and `*` via `React.lazy`.
- **Validation criteria:**
  - Unknown paths (e.g. `/nonexistent`) and `/experiments/404` both render `Physics404` without nav/footer chrome.
  - Digits can be dragged and thrown smoothly; cables and frame swing reactively; resizing keeps digits inside bounds; unmounting cleans up Matter.js and `rAF` with zero memory leaks.
  - `matter-js` is emitted in a separate Vite chunk and NOT downloaded when visiting `/`.

---

## Stage 9: Final Quality Assurance, Performance & Visual Parity Verification

- **Goal:** End-to-end verification across build output, bundle chunks, responsiveness, accessibility, reduced motion, and side-by-side visual comparison against the live site.
- **Dependencies on previous stages:** Stages 0–8.
- **Files to create / modify:** Polish fixes only (targeted bugfixes if discovered during QA); update `README.md`.
- **Validation criteria:**
  - `npm run build` passes with zero TypeScript errors and clean chunk splitting.
  - Zero console errors, zero 404 asset requests, zero horizontal overflow at `375px`, `768px`, `1024px`, and `1440px`.
  - Full keyboard tab-order check, visible focus rings, `Escape` handling on all modals/drawers/palettes, and `prefers-reduced-motion: reduce` pass.
  - Manual/browser side-by-side visual verification checklist (detailed in `implementation-plan.md` Section 5) completed with user or re-enabled Chrome DevTools MCP.
