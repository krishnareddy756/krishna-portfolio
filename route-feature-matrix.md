# Route & Feature Matrix — Krishna Portfolio

**Source of Truth:** https://portfolio-six-swart-86.vercel.app/ (audited in [reference-audit.md](./reference-audit.md))

---

## 1. Complete Route Overview

| # | Route | Priority Tier | Page Component | Shell Chrome (Nav / Footer / Palette) | Side Rail (`xl:`) | Bottom Blur | Primary Purpose |
|---|---|---|---|---|---|---|---|
| 1 | `/` | Core (Stage 3–4) | `HomePage` | Yes | Yes | Yes | Full landing showcase (Hero, About, Contact strip, Projects, Experience, Tech Stack, GitHub Activity) |
| 2 | `/projects` | Core (Stage 5) | `ProjectsPage` | Yes | No | Yes | Searchable + category-filterable project directory with detail modal |
| 3 | `/certifications` | Core (Stage 5) | `CertificationsPage` | Yes | No | Yes | Dedicated Professional Certifications & Formal Education page |
| 4 | `/experience` | Core (Stage 5) | `ExperiencePage` | Yes | No | Yes | Detailed Experience + inline Certifications & Education summaries (+ Open Source slot) |
| 5 | `/contact` | Core (Stage 5) | `ContactPage` | Yes | No | Yes | Direct Inbox, copyable email, hover-card social pills, live IST clock, validated contact form |
| 6 | `/writing` | Additional (Stage 6) | `WritingPage` | Yes | No | Yes | Editorial Writing header, article list or `"Articles Coming Soon"` state, Medium CTA |
| 7 | `/experiments` | Additional (Stage 6) | `ExperimentsPage` | Yes | No | Yes | Playground index linking to Memory Box, Vending Machine, and 404 |
| 8 | `/experiments/memory-box` | Additional (Stage 7) | `MemoryBoxPage` | No (full-screen) | No | No | Full-viewport `100dvh` interactive Memory Board (photos + MP3 audio + Verlet strings) |
| 9 | `/experiments/vending-machine` | Additional (Stage 7) | `VendingMachinePage` | No | No | No | Isometric SVG Vending Machine with coin drag, keypad, bounce physics, and WebAudio synth |
| 10 | `/experiments/404` | Additional (Stage 8) | `NotFoundPage` | No | No | No | Matter.js draggable neon `"404"` physics sign + Verlet cables + pendulum frame |
| 11 | `*` (Wildcard 404) | Additional (Stage 8) | `NotFoundPage` | No | No | Yes *(live behavior)* | Fallback catch-all rendering the same `Physics404` experience |

---

## 2. Global Cross-Route Features Matrix

| Feature | Component | Routes Active | Trigger / Persistence | Accessibility & Quality Fixes |
|---|---|---|---|---|
| **Blueprint Wireframe Preloader** | `BlueprintPreloader` (`rD`) | All routes on full page load | Auto on mount (`~5.2s`, `oncePerSession: false`); skipped on `prefers-reduced-motion` | Clean unmount of `<style data-pl-scrollbar>` and capture listeners; `aria-hidden="true"` |
| **Morphing Fixed Navbar** | `Navbar` (`Bj`) | Core + `/writing` + `/experiments` | `scrollY > 10` morphs to `763px` floating bar; mobile drawer `< 640px` | Close mobile menu on `Escape` and route change; visible `:focus-visible` outlines |
| **Circular View-Transition Theme Toggle** | `ThemeContext` | Global (Navbar + Command Palette) | Click button (captures `x,y`) or Palette action; persisted in `localStorage("theme")` | Define missing `--accent` & `--line-active`; graceful fallback when `startViewTransition` unsupported; respects reduced motion |
| **Command Palette (`⌘K` / `Ctrl+K`)** | `CommandPalette` (`Wj`) | Core + `/writing` + `/experiments` | `Cmd/Ctrl+K`, Navbar Search icon, Hero `"⌘K"` button | `role="dialog"`, `aria-modal="true"`, Escape close, wire `/projects?search=` cleanly, omit dead `/#opensource` link when empty |
| **Lenis Smooth Scroll** | `SmoothScrollContext` (`eM`) | Global (except `data-lenis-prevent` containers) | Continuous (`lerp: 0.08`, `anchors: true`) | Disable under `prefers-reduced-motion`; sync with `ScrollRestoration` |
| **Custom Cursor Label** | `CustomCursorLabel` (`Z4`) | Global on `(hover: hover) and (pointer: fine)` | `mousemove` reads `[data-cursor-label]` else `"YOU"` | Native cursor preserved; auto-unmounts/hides on touch devices & `mouseleave` |
| **Visitor Counter** | `VisitorContext` (`gk`) | Fetched globally, displayed in Hero | `countapi.mileshilliard.com` (`/hit/` once per session via `sessionStorage`, else `/get/`) | Graceful fallback (`0` / hidden error) without breaking render |
| **Interactive Footer** | `Footer` (`_j`) | Core + `/writing` + `/experiments` | Continuous IST clock (`1s`), rotating quotes (`6s`), mouse thumbprint trail (`>=44px`) | Clean timer/timeout cleanup on unmount; `aria-hidden="true"` on decorative stamps |
| **Bottom Viewport Blur** | `BottomBlur` (`uD`) | All except `/experiments/*` | Fixed `130px` (`110px` on `<=768px`) | `pointer-events: none; aria-hidden="true"` |

---

## 3. Home Page (`/`) Section-by-Section Feature Matrix

| Order | Section | DOM `id` | Rendered With Current Data? | Key Visual & Interactive Features | Responsive Behavior |
|---|---|---|---|---|---|
| 1 | **Hero** (`HeroSection`) | *(top)* | Yes | `/assets/profile/social-banner.gif` with dual scanline/grid overlays; clickable `80×80` dual avatar (`/assets/profile/profile.webp` ↔ `profile2.webp`) with CRT scanline + rotate button; glitch serif `h1`; 4 rotating roles (`3.2s`); location + live view counter; `"⌘K"` button; `md:` floating blue 3D `MemoryFolder` + 4 `FloatingBubble` widgets; `xl:` hanging Verlet `"HIRE ME"` neon sign | Stacked centered `<640px`; horizontal row `sm:`; floating folder & bubbles `md:`; HIRE ME sign `xl:` |
| 2 | **About** (`AboutSection`) | `about` | Yes | `SectionBand("About")`; 3 bulleted `whileInView` paragraphs; `"Developer Snapshot"` card with 4 emerald-dot TL;DR points | Snapshot grid `1 col` → `sm:grid-cols-2` |
| 3 | **Contact Strip** (`ContactStripSection`) | `contact` | Yes | `SectionBand("Contact")`; bordered link cells for GitHub, LinkedIn, LeetCode, Mail, Resume with icon tile + `ArrowUpRight` hover lift | `grid-cols-2` → `sm:grid-cols-5` |
| 4 | **Projects** (`ProjectsSection`, `limit=4`) | `projects` | Yes | `SectionBand("Projects")` with inline category pills (`All`, `Frontend`, `Backend`, `Fullstack`); 2 project cards (`UnitedAir AI`, `SigmaGPT`) with camera viewfinder hover (`REC` + `ISO 400` + 4 corner brackets), `"Live"` + `"Featured"` badges, skewed preview image, stack chips, GitHub icon; click opens `ProjectModal`; `"View All Projects ↗"` navigates to `/projects` | `1 col` → `sm:grid-cols-2`; Modal `1 col` → `sm:grid-cols-[1fr_260px]` |
| 5 | **Experience** (`ExperienceSection`, `isDetailed=false`) | `experience` | Yes | `SectionBand("Experience")`; Infosys Specialist Programmer L1 row with role, company, external link, period, description *(Freelance block ready when data populated)* | Row wraps cleanly; `px-6` → `sm:px-8` |
| 6 | **Open Source** (`OpenSourceSection`) | `opensource` | Conditional (`null` when empty) | Preserved in codebase with `5 Merged PRs` aside + PR cards; renders nothing when `openSourceContributions` is `[]` (matches live site) | `hidden sm:inline` labels |
| 7 | **Tech Stack** (`TechStackSection`) | `skills` | Yes | `SectionBand("Tech Stack", aside="( select tab to filter )")`; 7 tabs with Framer `layoutId` spring pill & Iconify icons; 37 wrap-friendly skill chips with hover inversion | Aside hidden `<640px`; chips wrap fluidly |
| 8 | **Writing** (`WritingListSection`, `limit=4`) | `writing` | Conditional (`null` when empty) | Preserved in codebase; renders nothing on `/` when `writing` is `[]` (matches live site) | Stacked → `sm:flex-row` |
| 9 | **GitHub Activity** (`GitHubActivitySection`) | `github` | Yes | `SectionBand("GitHub Activity", aside="@krishnareddy756")`; live 53-week × 7-row contribution heatmap via `github-contributions-api.jogruber.de` + deterministic PRNG fallback, month labels, total count, 5-step opacity legend | Horizontally scrollable container (`min-w-[640px]`) on narrow screens |
| — | **On This Page Rail** (`OnThisPageRail`) | *(fixed)* | Yes (`xl:` only) | Fixed right-of-column hover-expanding rail (`40px → 170px`) with scroll-spy (`scrollY + 180`) linking to `#about`, `#contact`, `#projects`, `#experience`, `#skills`, `#github` | `hidden xl:block` |

---

## 4. Sub-Pages Feature Matrix

| Route | Sections & Interactive Controls | Known Live Quirks Fixed in Recreation |
|---|---|---|
| `/projects` | Full `ProjectsSection` with search box + clear (`X`) button, category tabs, animated project cards, `ProjectModal` | Wire `useSearchParams()` so `/projects?search={title}` from Command Palette pre-populates and filters immediately |
| `/experience` | `ExperienceSection (isDetailed=true)`: Infosys entry + inline `"Certifications"` (`View Details ↗` → `/certifications`) + inline `"Education"` + `OpenSourceSection` | Define `--accent` & `--line-active` tokens so certification/education card borders & icons style properly |
| `/certifications` | `SectionBand("Certifications & Education")`, intro paragraph, 2-col `"Professional Certifications"` cards (4 certs), stacked `"Formal Education"` cards (3 entries with calendar/location/score chip) | Define `--accent` & `--line-active` tokens; preserve `hidden sm:flex` on location metadata |
| `/contact` | `SectionBand("Contact")`, Direct Inbox (`mailto:` + Copy button with `2s` checkmark feedback), `"Find Me Online"` 5 `SocialHoverCards`, `LiveClock`, `"Have an idea?"` availability box, `"Send a Message"` form (Name, Email, Message — HTML5 validation + `4s` `"Message Sent!"` banner + form reset) | Add `aria-live="polite"` on copy & submit feedback; allow keyboard `focus-within` on social hover cards; proper `<label htmlFor>` associations |
| `/writing` | Editorial hero (`03 / Articles & Insights`, `Writing & Thoughts`), `"Articles Coming Soon"` card when `writing` is empty, `"Follow on Medium"` card | Prevent dead `<a href="">` when `me.socials.medium` is empty (render disabled button/badge or hide external anchor safely while keeping card layout intact) |
| `/experiments` | `SectionBand("Experiments", aside="SIDE PROJECTS / PLAYGROUND")`, 3 interactive rows (Memory Box, Vending Machine, 404) with thumbnails, category labels, hover glow | Add `/experiments` entry to Command Palette? *(Keep navbar verbatim at 5 links; optionally keep Command Palette parity or add `Experiments` if approved — default to live parity)* |
| `/experiments/memory-box` | Full-viewport `MemoryBoard` (`100dvh`, overflow hidden): 11 draggable photo cards with blur-in stagger (`45ms`), Verlet pink strings, center drop-frame with MP3 playback, play/pause, eject, toast (`2.6s`), inline caption rename, local audio file attach, card delete | Extract `<style>` to `memory-board.css`, ensure clean `URL.revokeObjectURL` & `<audio>` teardown on unmount |
| `/experiments/vending-machine` | Isometric hand-drawn SVG vending machine: draggable/clickable coin, pulsing slot, 3×3 keypad + items (cans & chip bags), coil motor dispense (`950ms`), bouncing gravity fall, tray pickup, auto-restock (`1300ms`), 9 WebAudio synth sounds, sound toggle, keyboard controls (`c`/`Space`, `1`–`9`, `t`) | Sync `.hlv` theme variables with site's `.light` / `.dark` class in addition to `prefers-color-scheme`; close `AudioContext` on unmount |
| `/experiments/404` & `*` | Matter.js draggable `"4"` `"0"` `"4"` chamfered neon digits inside swinging pendulum frame, 4 background Verlet cables, 2 foreground suspension wires, random gusts, per-digit flicker | Lazy-load `matter-js` bundle; fix Tailwind `font-[var(--font-amiamie-round)]` & `font-[var(--font-mono)]` so actual `font-family` applies instead of `font-weight`; full `Matter.Engine` teardown on unmount |
