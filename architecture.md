# System Architecture — Krishna Portfolio

**Source of Truth:** https://portfolio-six-swart-86.vercel.app/ (audited in [reference-audit.md](./reference-audit.md))  
**Status:** Phase 2 Planning Document (no application code written yet)

---

## 1. Application Structure

The project builds on the scaffolded `krishna-portfolio/` directory while organizing code cleanly into modular, strongly typed layers:

```text
krishna-portfolio/
├── index.html                          # Google Fonts (Instrument Serif, Inter, JetBrains Mono), favicon, dark html default
├── package.json                        # React 18, React Router v6, Tailwind v3, Framer Motion, Lenis, Iconify, Lucide, Matter.js
├── postcss.config.js                   # Tailwind + Autoprefixer
├── tailwind.config.ts                  # Custom fonts, colors mapped to CSS vars, keyframes, utilities
├── tsconfig.json                       # Strict TypeScript config
├── vite.config.ts                      # Vite + @vitejs/plugin-react + manual chunk splitting (matter-js, framer-motion)
├── public/
│   └── assets/
│       ├── profile/                    # profile.webp, profile2.webp, social-banner.gif
│       ├── projects/                   # voice-rag.webp, linkshub.webp
│       ├── experiments/                # memory-box.webp, vending-machine.webp, 404.webp
│       ├── photos/                     # photo2..photo15.webp (11 Memory Box photos)
│       └── music/                      # 11 Memory Box MP3 tracks
└── src/
    ├── main.tsx                        # StrictMode root mount + global stylesheet imports
    ├── App.tsx                         # Provider stack + Preloader + CustomCursor + Analytics + AppShell + BottomBlur
    ├── types/
    │   └── portfolio.ts                # All TypeScript domain models (Profile, Project, Experience, Skill, Education, Cert, etc.)
    ├── context/
    │   ├── ThemeContext.tsx            # Theme state, localStorage persistence, View Transitions circle reveal
    │   ├── SmoothScrollContext.tsx     # Lenis instance provider + scrollTo helper
    │   └── VisitorContext.tsx          # CountAPI live visitor count + sessionStorage guard
    ├── hooks/
    │   ├── useScrollSpy.ts             # Active section detection for Home "On this page" rail (scrollY + 180)
    │   ├── useScrolled.ts              # Passive scroll listener for Navbar scroll morph (scrollY > 10)
    │   ├── useReducedMotion.ts         # Media query hook for (prefers-reduced-motion: reduce)
    │   ├── useFinePointer.ts           # Media query hook for (hover: hover) and (pointer: fine)
    │   ├── useISTClock.ts              # 1000ms Asia/Kolkata formatted clock
    │   ├── useGitHubContributions.ts   # Live GitHub contributions fetch + deterministic djb2/LCG fallback
    │   └── useBodyScrollLock.ts        # Safe ref-counted overflow lock for modals & full-screen overlays
    ├── data/
    │   ├── assets.ts                   # Centralized local asset path constants under /assets/
    │   ├── profile.ts                  # Owner bio, roles, tldr, location, contact, socials, footerNote
    │   ├── navigation.ts               # Top nav routes, Home side-rail anchors, Command Palette entries
    │   ├── projects.ts                 # UnitedAir AI, SigmaGPT (blurb, story, stack, categories, links, preview)
    │   ├── experience.ts               # Infosys role (+ typed support for freelanceProjects & openSourceContributions)
    │   ├── skills.ts                   # 37 skills, 7 category tabs, category membership map, Iconify icon IDs
    │   ├── education.ts                # VIT Amaravathi, Shastra Junior College, Jai Bharath High School
    │   ├── certifications.ts           # AWS CCP, MongoDB DBA, Oracle OCI GenAI, Anthropic Claude Certified
    │   ├── writing.ts                  # Typed writing entries (empty by default, matches live site)
    │   ├── experiments.ts              # Memory Box, Vending Machine, 404 index metadata
    │   ├── memories.ts                 # 11 Memory Box photo+audio+position items + 3 Folder preview cards
    │   └── quotes.ts                   # 5 rotating footer quotes + thumbprint guestbook URL
    ├── styles/
    │   ├── tokens.css                  # :root (dark) & .light CSS custom properties (including fixed --accent & --line-active)
    │   ├── global.css                  # Base resets, bg-stripes, text-glitch, bottom-blur, view-transition rules, scrollbar
    │   ├── preloader.css               # Complete .pl-* Blueprint Preloader styles & reduced-motion media rule
    │   ├── memory-board.css            # Scoped .mb-* styles for Memory Board (extracted from inline <style>)
    │   └── vending-machine.css         # Scoped .hlv-* styles for Vending Machine (synced with site theme + media fallback)
    ├── components/
    │   ├── layout/
    │   │   ├── Container.tsx           # `ct`: max-w-[760px] dashed vertical border column
    │   │   ├── SectionBand.tsx         # `bn`: bg-stripes full-width band + 4× 3px corner crosshair dots + serif h2 + aside
    │   │   ├── StripedSpacer.tsx       # `zu`: full-width bg-stripes spacer with centered column mask
    │   │   ├── Navbar.tsx              # `Bj`: morphing fixed header, desktop links + underline wipe, mobile drawer
    │   │   ├── OnThisPageRail.tsx      # `Uj`: xl-only hover-expanding scroll-spy side rail (Home only)
    │   │   ├── Footer.tsx              # `_j`: Scrolled Too Far CTA, thumbprint trail, quote carousel, IST clock credits
    │   │   ├── BottomBlur.tsx          # `uD`: fixed bottom vignette blur (hidden on /experiments/*)
    │   │   └── ScrollRestoration.tsx   # `aD`: Lenis-aware route & #hash scroll restoration
    │   ├── preloader/
    │   │   ├── BlueprintPreloader.tsx  # `rD`: full-screen setting-out sheet preloader (3600ms + 350ms + 1050ms wipe)
    │   │   └── domScanner.ts           # `iD`: live viewport DOM scanner (<=70 elements, media/btn/card/text + alignment)
    │   ├── interactive/
    │   │   ├── CommandPalette.tsx      # `Wj`: Cmd/Ctrl+K modal with search, keyboard nav, actions & query-synced project links
    │   │   ├── CustomCursorLabel.tsx   # `Z4`: spring-smoothed speech-bubble cursor pill reading [data-cursor-label]
    │   │   ├── HireMeNeon.tsx          # `tM`: Verlet rope canvas + 3-layer flickering neon "HIRE ME" sign (xl+)
    │   │   ├── FloatingBubble.tsx      # `Xa`: floating circular avatar badge with cursor-label message (md+)
    │   │   ├── MemoryFolder.tsx        # `aL` + `bf`: interactive 3D spring folder + polaroid cards + modal portal
    │   │   ├── MemoryBoard.tsx         # `VS`: drag-and-drop photo & audio board with Verlet pink strings
    │   │   ├── ProjectCard.tsx         # `hL`: card with camera-viewfinder hover overlay, badges, skewed preview
    │   │   ├── ProjectModal.tsx        # Portal dialog with 16:7 banner, metadata, 2-col story/stack, focus trap
    │   │   ├── SocialHoverCards.tsx    # `P4`: contact social pills + animated hover profile preview cards
    │   │   ├── LiveClock.tsx           # `E4`: pulsing emerald dot + Mysuru IST clock
    │   │   ├── VendingMachine.tsx      # `L4`: isometric SVG + rAF physics + WebAudio synthesizer
    │   │   └── Physics404.tsx          # `O4`: Matter.js draggable 404 neon digits + Verlet cables + swinging frame
    │   ├── icons/
    │   │   └── BrandIcons.tsx          # GitHub, LinkedIn, LeetCode, Medium, VerifiedBadge inline SVGs
    │   └── motion/
    │       └── Reveal.tsx              # `Cf`: reusable Framer Motion scroll-reveal wrapper
    ├── sections/
    │   ├── HeroSection.tsx             # `lL`: Starry Night banner, dual avatar CRT scanline, rotating roles, ⌘K, floating extras
    │   ├── AboutSection.tsx            # `cL`: bulleted narrative + Developer Snapshot 2-col card
    │   ├── ContactStripSection.tsx     # `fL`: 5-cell bordered link strip (GitHub, LinkedIn, LeetCode, Mail, Resume)
    │   ├── ProjectsSection.tsx         # `zS`: category filters, optional search toolbar (URL-synced), grid + modal
    │   ├── ExperienceSection.tsx       # `_S`: experience rows + optional freelance + detailed-mode certs/edu
    │   ├── OpenSourceSection.tsx       # `US`: merged PR cards (returns null when empty, ready for future data)
    │   ├── TechStackSection.tsx        # `y4`: 7 sliding-pill tabs + 37 Iconify skill chips
    │   ├── WritingListSection.tsx      # `i2`: article rows + optional "Read all articles" CTA
    │   └── GitHubActivitySection.tsx   # `b4`: live 53-week contribution heatmap + legend
    └── pages/
        ├── HomePage.tsx                # `lD`: composes Home sections in exact audited order
        ├── ProjectsPage.tsx            # `/projects` wrapper (`<ProjectsSection isSearchable />`)
        ├── ExperiencePage.tsx          # `/experience` wrapper (`<ExperienceSection isDetailed />` + `<OpenSourceSection />`)
        ├── CertificationsPage.tsx      # `M4`: `/certifications` (Professional Certifications + Formal Education)
        ├── ContactPage.tsx             # `j4`: `/contact` (Direct Inbox, Copy Email, SocialHoverCards, Form)
        ├── WritingPage.tsx             # `T4`: `/writing` (Hero, List or Empty State, conditional Medium CTA)
        ├── ExperimentsPage.tsx         # `N4`: `/experiments` (Playground index list)
        ├── MemoryBoxPage.tsx           # `R4`: `/experiments/memory-box` (full-viewport 100dvh board)
        ├── VendingMachinePage.tsx      # `/experiments/vending-machine` (centered full-screen wrapper for L4)
        └── NotFoundPage.tsx            # `Jy`: `/experiments/404` & `*` (lazy-loaded Physics404 + accessible home escape)
```

---

## 2. React Router v6 Route Configuration

`BrowserRouter` wraps the shell in `App.tsx`. Known routes are defined in a typed `KNOWN_ROUTES` constant so shell chrome visibility is deterministic:

| Route Path | Page Component | Lazy-Loaded? | Nav / Footer / Palette | Side Rail | Bottom Blur |
|---|---|---|---|---|---|
| `/` | `HomePage` | No (critical) | Shown | Shown (`xl:`) | Shown |
| `/projects` | `ProjectsPage` | No | Shown | Hidden | Shown |
| `/experience` | `ExperiencePage` | No | Shown | Hidden | Shown |
| `/certifications` | `CertificationsPage` | No | Shown | Hidden | Shown |
| `/contact` | `ContactPage` | No | Shown | Hidden | Shown |
| `/writing` | `WritingPage` | Yes | Shown | Hidden | Shown |
| `/experiments` | `ExperimentsPage` | Yes | Shown | Hidden | Shown |
| `/experiments/memory-box` | `MemoryBoxPage` | Yes | Hidden | Hidden | Hidden |
| `/experiments/vending-machine` | `VendingMachinePage` | Yes | Hidden | Hidden | Hidden |
| `/experiments/404` | `NotFoundPage` | Yes (splits `matter-js`) | Hidden | Hidden | Hidden |
| `*` | `NotFoundPage` | Yes (splits `matter-js`) | Hidden | Hidden | Shown (matches live `uD` rule; optional clean toggle) |

### Routing Quality Improvements (Preserving Visual Fidelity)
- **URL Search Sync on `/projects`:** `ProjectsSection` reads and updates `?search=` via `useSearchParams()`, fixing the broken Command Palette → `/projects?search={title}` flow from the live site.
- **Accessible Hash & Route Scrolling:** `ScrollRestoration` uses the Lenis instance (`lenis.scrollTo(target, { immediate: true })` or smooth when appropriate) after route paint instead of a fragile raw `setTimeout(100)` alone, preventing Lenis/native scroll desync.
- **Command Palette Dead-Hash Fix:** Navigating to `/#opensource` is omitted from Command Palette when `openSourceContributions.length === 0` (or only included when data exists) so users never trigger a no-op anchor.

---

## 3. Shared Layout & Navigation Architecture

- **Column Grid (`Container` / `ct`):** All content lives inside a single centered `max-w-[760px]` column bounded left and right by `1px dashed var(--line)`.
- **Band Rhythm (`SectionBand` / `bn` + `StripedSpacer` / `zu`):** Every major section is introduced by a full-bleed `border-y border-[var(--line)] bg-stripes` band containing a solid `bg-[var(--bg)]` `Container` box with 4 `3px × 3px` corner markers and an `Instrument Serif` `24px` (`text-2xl`) heading plus optional right-aligned `aside`.
- **Morphing Header (`Navbar` / `Bj`):**
  - Fixed at top (`z-50`), paired with a `<div className="h-[64px]" />` layout spacer.
  - Unscrolled (`scrollY <= 10`): full-width bar, bottom border, `bg-[var(--bg)]/85 backdrop-blur-md`.
  - Scrolled (`scrollY > 10`): morphs over `500ms cubic-bezier(0.22,1,0.36,1)` into a floating `w-[763px] max-w-[calc(100%-24px)] mt-2 border shadow-2xl bg-[var(--bg)]/90`.
  - Contains `Sai Krishna` serif brand link (`/`), 5 desktop links (`Home`, `Projects`, `Certifications`, `Experience`, `Contact`) with directional left-in/right-out hover underline, circular Search button (`onOpenPalette`), and circular Theme Toggle button (captures button center `rect` for View Transition origin).
  - Below `sm` (`640px`), collapses links into a Framer `AnimatePresence` slide-down drawer (`0.25s easeInOut`) that auto-closes on route change, link click, or `Escape`.
- **Side Rail (`OnThisPageRail` / `Uj`):** Rendered only on `/` at `xl:` (`>= 1280px`), anchored at `fixed top-[24vh] left-[calc(50%+400px)]`. Collapsed to `40px` icons (`w-10`), expands smoothly on hover/focus-within to `170px` revealing labels and tracking active section via `useScrollSpy` (`scrollY + 180`).
- **Footer (`Footer` / `_j`):** 4 stacked bands — `"Scrolled Too Far"` CTA (`mailto:`), interactive `"Leave your thumbprint"` mouse-trail canvas/motion area, `6000ms` auto-rotating 5-quote serif carousel, and credits row with live `1000ms` IST clock + pulsing emerald indicator.

---

## 4. Individual Page Components

1. **`HomePage` (`/`):** Renders `HeroSection`, `AboutSection`, `ContactStripSection`, `ProjectsSection (limit=4, isSearchable=false)`, `ExperienceSection (isDetailed=false)`, `OpenSourceSection`, `TechStackSection`, `WritingListSection (limit=4)`, `GitHubActivitySection`.
2. **`ProjectsPage` (`/projects`):** Renders `ProjectsSection (isSearchable=true)` with search input (synced to `?search=`), category tabs (`All`, `Frontend`, `Backend`, `Fullstack`), 2-column animated grid, and `ProjectModal`.
3. **`ExperiencePage` (`/experience`):** Renders `ExperienceSection (isDetailed=true)` (Infosys experience + inline Certifications 2-col preview + inline Education cards) followed by `OpenSourceSection`.
4. **`CertificationsPage` (`/certifications`):** `SectionBand("Certifications & Education")` + 2-column Professional Certifications grid (with verified icon, issuer, name, year) + stacked Formal Education cards (institution, degree, calendar period, location, score chip).
5. **`ContactPage` (`/contact`):** `SectionBand("Contact")` + 2×2 architectural bordered grid: Direct Inbox + copyable email + `SocialHoverCards` + `LiveClock` (top-left), `"Have an idea? Let's build it."` availability card (top-right), `"Send a Message"` intro + response time (bottom-left), validated Contact Form with client-side submission feedback + accessible live region (bottom-right).
6. **`WritingPage` (`/writing`):** Editorial hero (`03 / Articles & Insights`, `Writing & Thoughts`), either `WritingListSection` or `"Articles Coming Soon"` card, and `"Follow on Medium"` card (gracefully disables/hides broken empty `href=""` when `socials.medium` is blank, or renders non-dead state).
7. **`ExperimentsPage` (`/experiments`):** `SectionBand("Experiments", aside="SIDE PROJECTS / PLAYGROUND")` + divided interactive list linking to `/experiments/memory-box`, `/experiments/vending-machine`, and `/experiments/404` with glowing hover drop-shadows and `scale-105` thumbnails.
8. **`MemoryBoxPage` (`/experiments/memory-box`):** Full-viewport `100dvh` overflow-locked container mounting `<MemoryBoard />`.
9. **`VendingMachinePage` (`/experiments/vending-machine`):** Full-height centered stage mounting `<VendingMachine sound hint />`.
10. **`NotFoundPage` (`/experiments/404` & `*`):** Full-screen container mounting lazy-loaded `<Physics404 />`. Adds a subtle, visually faithful keyboard-accessible return-to-home affordance or `Escape` shortcut? *(Keep visual parity with live site — no intrusive button unless approved; ensure `<title>` / `aria-label` accessibility.)*

---

## 5. Blueprint Preloader Architecture

- **Mount Model:** Rendered inside `App.tsx` as a fixed overlay (`z-index: 99999`) **simultaneously** with the real page beneath it so `domScanner.ts` can read actual bounding boxes and computed typography of the rendered route.
- **State Machine:** `phase: "load" | "wipe" | "done"`, `progress: 0..100`, `boxes: ScannedBox[]`.
- **Scanning Cadence:** Runs at `250ms`, `700ms`, `1300ms`, `2000ms`, `2800ms`, plus `resize` and `window.load`; freezes scanning at `progress >= 86`.
- **Element Classification (`domScanner.ts`):** Caps at 70 visible elements within viewport, skipping `.pl-root`, non-visual tags, hidden/low-opacity elements, and full-width decorative canvases. Classifies into `media` (`BANNER`, `AVATAR`, `ICON`), `btn` (`BTN 01..`), `card` (`CARD`), and `text` (`TITLE`, `H2–H6`, `NAV 01..`, `COPY 01..`), aligns right edges of wide text blocks, and sorts top-to-bottom.
- **Timeline (`~5.2s`):**
  - `0 → 3600ms`: `rAF` ease-in-out-quad counter (`0 → 100`, held at `<= 92` until `document.readyState === "complete"`).
  - `progress 4 → 76`: Sequential top-to-bottom box reveal (`.pl-box.on`, `clip-path: inset(0 100% 0 0)` → `inset(0 0 0 0)`).
  - `progress >= 90`: Adds `.pl-text` (fades hatches/labels/dimensions out, fades `.ghost` text replicas in).
  - `progress === 100`: `350ms` pause → sets `phase = "wipe"` (`.pl-wipe`: `1.05s` top-to-bottom `clip-path` wipe + glowing `.pl-edge` sweep).
  - `+1250ms` after wipe start: Cleans up scroll/wheel/touch/key locks and `<style data-pl-scrollbar>`, sets `phase = "done"`, calls `onDone()`.
- **Accessibility & Repeat Policy:** Runs on every full page load (`oncePerSession = false`), matching the live site. Immediately skips (`phase = "done"`) when `prefers-reduced-motion: reduce` is active.

---

## 6. Animation Architecture

Three cleanly separated motion layers, all respecting `prefers-reduced-motion`:

1. **Declarative UI Motion (Framer Motion):**
   - Root wrapped in `<MotionConfig reducedMotion="user">`.
   - Scroll reveals (`Reveal.tsx` / section items): `whileInView={{ opacity: 1, y: 0 }}`, `viewport={{ once: true }}`, `cubic-bezier(0.22, 1, 0.36, 1)`.
   - Layout transitions: Tech Stack `layoutId="active-category-pill"` spring (`stiffness: 400, damping: 30, mass: 0.8`), `AnimatePresence mode="popLayout"` for filtered project cards and skill chips.
   - Modal & drawer springs: Project modal (`stiffness: 300, damping: 28`), Memory Folder cards (`stiffness: 120, damping: 13`), Memory modal (`stiffness: 220, damping: 27, mass: 0.8`), Custom cursor (`stiffness: 500, damping: 35, mass: 0.4`).
2. **CSS Keyframes & View Transitions:**
   - `@keyframes fade-up` (`0.6s`), `@keyframes scanline` (`8s linear infinite`), `@keyframes theme-reveal` (`1.2s` View Transition circle), `@keyframes mb-bounce` (`0.9s` audio equalizer).
   - Pure CSS transitions for navbar morph (`500ms`), underline wipes (`300ms`), project card viewfinder reveal (`300ms`), and experiment row hover glows (`300ms`).
3. **Imperative `requestAnimationFrame` Physics & Canvas Loops:**
   - `HireMeNeon` (22-point Verlet rope + mouse repel + random neon flicker timers).
   - `MemoryBoard` (16-point Verlet pink strings with wind/gravity/repel + 480ms easeOutCubic snap-back).
   - `VendingMachine` (fixed-capped `dt <= 0.05s` tween & gravity bounce loop + WebAudio synthesis).
   - `Physics404` (Matter.js rigid bodies + 4 Verlet background cables + foreground pendulum/wire canvas).
   - Every loop cancels its `rAF` ID and clears timers/listeners cleanly on unmount.

---

## 7. Theme Management

- **State & Persistence (`ThemeContext.tsx`):**
  - Initializes from `localStorage.getItem("theme")` (`"light" | "dark"`), else `window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark"`.
  - Syncs `document.documentElement.classList` (`.light` / `.dark`) and persists to `localStorage`.
  - Inline `<script>` in `index.html` (optional enhancement) can pre-apply `.light` before first paint to prevent dark→light FOUC on reload.
- **Circular View Transition:**
  - `toggleTheme(origin?: { x: number; y: number })` sets `--theme-x` and `--theme-y` on `:root` (defaulting to viewport center when triggered via Command Palette).
  - If `document.startViewTransition` exists and reduced motion is off, runs `document.startViewTransition(() => flushSync(() => setTheme(next)))`; otherwise updates state directly.
- **Token Fixes:**
  - Define missing `--accent` (`#f5f5f4` dark / `#18181b` light, or subtle highlight `#a1a1aa`/`#2563eb` — keep monochrome parity with live fallback) and `--line-active` (`rgba(255,255,255,0.28)` dark / `rgba(0,0,0,0.28)` light) so Certifications & Education card hovers work cleanly without broken CSS variables.
  - Keep hardcoded dark surfaces on `CommandPalette` and `SocialHoverCards` (as audited on live site) so visual identity matches.

---

## 8. Lenis Smooth Scrolling Integration

- Managed in `SmoothScrollContext.tsx` using `lenis` (`^1.3.26`):
  - Configuration: `{ autoRaf: true, anchors: true, lerp: 0.08, smoothWheel: true, syncTouch: false }`.
  - Disabled/not instantiated when `prefers-reduced-motion: reduce` is enabled.
  - Exposes `lenis` ref via context so `ScrollRestoration` and modals can call `lenis.stop()` / `lenis.start()` / `lenis.scrollTo()` cleanly.
  - Scrollable inner regions (`CommandPalette` list, `ProjectModal` body, `MemoryBoard` modal wrapper) include `data-lenis-prevent` and `overscroll-contain` so wheel events scroll the modal rather than the background document.

---

## 9. Matter.js Physics Integration

- Used exclusively inside `Physics404.tsx` (`/experiments/404` and `*`):
  - **Code-split:** `NotFoundPage` is loaded via `React.lazy`, keeping `matter-js` (~85 KB minified) completely out of the initial `/` bundle.
  - **World setup:** `Engine.create({ gravity: { x: 0, y: 0.55 } })`, 4 static perimeter walls (`30px` thick, inset `2px`, `restitution: 0.72, friction: 0.65`), 3 chamfered digit bodies (`4`, `0`, `4`; `restitution: 0.78, friction: 0.45, frictionAir: 0.018, density: 0.0012, chamfer: { radius: 18 }`), and `MouseConstraint` (`stiffness: 0.22, damping: 0.12`).
  - **DOM Sync:** `rAF` updates each digit's `transform: translate3d(x - W/2, y - H/2, 0) rotate(angle rad)`.
  - **Resize & Teardown:** `ResizeObserver` / `resize` repositions static walls cleanly; unmount calls `Matter.World.clear`, `Matter.Engine.clear`, removes mouse listeners, and cancels `rAF`.

---

## 10. Interactive UI Components

| Component | Key Architecture & Accessibility Enhancements |
|---|---|
| **`CommandPalette`** | Portal modal, `role="dialog"`, `aria-modal="true"`, auto-focuses input, `ArrowUp`/`ArrowDown`/`Enter`/`Escape`, scroll-into-view `[data-active="true"]`, live email copy feedback, working `/projects?search=` navigation. |
| **`CustomCursorLabel`** | Mounted only when `(hover: hover) and (pointer: fine)` matches; reads `elementFromPoint().closest("[data-cursor-label]")`; never hides native cursor (`pointer-events: none`). |
| **`MemoryFolder` & `MemoryBoard`** | React-managed lifecycle wrapper with cleanly scoped `memory-board.css`, safe object-URL revocation, single `<audio>` controller, touch + mouse pointer capture dragging, keyboard `Escape` close, focus restoration. |
| **`ProjectModal`** | Portal dialog, `aria-labelledby="project-modal-title"`, `useBodyScrollLock`, `Escape` + backdrop dismiss, stopPropagation on live/source links inside cards. |
| **`SocialHoverCards`** | Supports both mouse hover and keyboard `focus-within` so keyboard users can preview social cards cleanly. |
| **`VendingMachine`** | Isolated imperative SVG builder inside `useEffect` with `ResizeObserver`/cleanup, WebAudio `AudioContext` lazy init + teardown on unmount, full keyboard controls (`c`/`Space`, `1`–`9`, `t`), `aria-live="polite"` status announcements. |

---

## 11. Asset Management

- All 30 verified live media assets (profile photos, banner GIF, project previews, experiment thumbnails, 11 Memory Box photos, 11 Memory Box MP3s) will be stored locally under `public/assets/` and referenced through `src/data/assets.ts` (zero hotlinking to Vercel).
- **Fonts:** Load `Instrument Serif`, `Inter`, and `JetBrains Mono` via Google Fonts `<link>` in `index.html` (and `Space Grotesk` via Google Fonts `<link>` rather than render-blocking CSS `@import`). Omit the broken `/fonts/amiamie/` `@font-face` declarations that served `index.html` on the live site, and fix Tailwind's `font-[var(--font-mono)]` / `font-[var(--font-amiamie-round)]` utilities so `font-family` (not `font-weight`) is applied properly.
- **Icons:** Use `lucide-react` for UI chrome, local inline SVGs in `BrandIcons.tsx` for social marks, and `@iconify/react` for the 37 Tech Stack skill badges (matching live site, with `lucide:code-2` fallback if offline).

---

## 12. Data Management

- Strictly typed data modules in `src/data/*.ts` conforming to interfaces in `src/types/portfolio.ts`.
- Zero hardcoded personal copy, URLs, or metrics inside JSX components.
- External API endpoints (`countapi`, `github-contributions-api`) isolated in dedicated hooks (`useVisitor`, `useGitHubContributions`) with typed responses, abort/cancel cleanup, and graceful offline fallbacks.

---

## 13. Responsive Design

- Mobile-first Tailwind breakpoints matching the live site verbatim:
  - Default (`< 640px`): single-column `px-6`, mobile navbar drawer, stacked centered hero, 2-col Contact strip, 1-col Projects/Snapshot/Certifications, `150×150` Memory Box frame.
  - `sm` (`>= 640px`): desktop 5-link navbar, `px-8`, horizontal hero (`38px` serif `h1`, `h-44` banner), 5-col Contact strip, 2-col Projects/Snapshot/Certifications, 2-col Project Modal (`1fr 260px`).
  - `md` (`>= 768px`): floating Hero Memory Folder & 4 avatar bubbles appear; Contact page splits into 2-col (`1fr 1fr` top, `0.8fr 1.2fr` bottom).
  - `lg` (`>= 1024px`): wider 404 stage padding (`px-12`).
  - `xl` (`>= 1280px`): `"On this page"` side rail & hanging Verlet `"HIRE ME"` neon sign appear.
- Horizontal overflow prevented on `html, body` (`overflow-x: hidden`) while keeping `overflow-x-auto` isolated strictly to the GitHub heatmap container (`min-w-[640px]`).

---

## 14. Performance Optimization

- **Route Code-Splitting:** `React.lazy` + `Suspense` for `/writing`, `/experiments`, `/experiments/memory-box`, `/experiments/vending-machine`, and `/experiments/404` (`*`), keeping `matter-js` and experiment audio/SVG engines out of the initial load.
- **Media Loading Strategy:** `loading="eager" decoding="async"` for hero banner and active profile avatar; `loading="lazy"` for project cards, experiment thumbnails, and hover-card banners.
- **Canvas & Physics Hygiene:** Cap `devicePixelRatio` at `2`; skip decorative canvases on touch/coarse devices (`@media (hover: none), (pointer: coarse)`); pause/destroy `rAF` loops and WebAudio contexts immediately on unmount.
- **Animation Performance:** Restrict animations to compositor-friendly properties (`transform`, `opacity`, `clip-path`, `filter`) and remove heavy scroll listeners via `{ passive: true }`.
