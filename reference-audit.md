# Reference Website Audit — `portfolio-six-swart-86.vercel.app`

**Target URL:** https://portfolio-six-swart-86.vercel.app/  
**Audit Date:** 2026-12-09  
**Source of Truth Rule:** The live deployed website is the source of truth. Where `portfolio-recreation-brief.md` conflicts with the live deployment, the live deployment governs.

---

## 0. Audit Methodology & Evidence Labeling

Because the Chrome DevTools browser connection was unavailable during Phase 1, this audit was performed with user approval by downloading and reverse-engineering the live site's deployed production artifacts and probing its static assets over HTTP:

- **Analyzed live artifacts:**
  - `https://portfolio-six-swart-86.vercel.app/` (`index.html`, 1,145 bytes)
  - `https://portfolio-six-swart-86.vercel.app/assets/index-DtApqiiz.js` (726,880 bytes — Vite + React 18 production bundle)
  - `https://portfolio-six-swart-86.vercel.app/assets/index-CkPjjTgz.css` (58,037 bytes — Tailwind CSS v3 + custom CSS)
  - Live HTTP status/MIME verification of deployed images, audio, and font paths.

### Evidence labels used throughout this document
- **`[CODE]`** — Directly extracted from the live site's deployed HTML, CSS, or JavaScript bundle, or verified via live HTTP response headers. Exact strings, Tailwind classes, CSS declarations, animation parameters, URLs, and logic are verbatim from the live deployment.
- **`[NOT VISUALLY OBSERVED]`** — Visual rendering details (actual rendered pixel heights, real-time animation smoothness, font fallback appearance, screenshot comparison, video capture, runtime console output, or live API response payload) that could **not** be visually observed in a live browser during this pass.
- **`[ASSUMPTION / INFERRED]`** — Reasonable behavioral inference from code where runtime rendering was not observed.

---

## 1. Executive Summary: Live Site vs. `portfolio-recreation-brief.md`

**Critical finding `[CODE]`:** The live website at `https://portfolio-six-swart-86.vercel.app/` is a **completely different design, architecture, and aesthetic** from the VS Code / IDE-inspired single-page portfolio described in `portfolio-recreation-brief.md` (which drew heavily from the older `krishnareddy756/react-portfolio` repository).

| Dimension | Supplied Brief (`portfolio-recreation-brief.md`) | Live Reference Site `[CODE]` |
|---|---|---|
| **Architecture** | Single-page continuous scroll with 12 sections | **Multi-route SPA** (`react-router-dom` v6.30.4): `/`, `/projects`, `/experience`, `/certifications`, `/contact`, `/writing`, `/experiments`, `/experiments/memory-box`, `/experiments/vending-machine`, `/experiments/404`, `*` |
| **Visual Aesthetic** | VS Code / terminal IDE dark theme (`#1e1e1e`, cyan `#4fc3f7`, orange `#ff9800`) | **Editorial monochrome Swiss/blueprint aesthetic**: `#0a0a0a` dark / `#fcfcfb` light, centered `760px` dashed-border column, diagonal striped (`bg-stripes`) section header bands with 3px corner crosshairs, `Instrument Serif` headings + `Inter` body + `JetBrains Mono` metadata |
| **Opening / Intro Animation** | Staggered hero fade-up + role typewriter with blinking cursor | **Full-screen Blueprint / Setting-Out Sheet Preloader (`~5.2s`)** that dynamically scans live DOM elements underneath, draws hatched wireframe boxes + label chips + pixel dimension bars, fades in ghost text at 90%, then performs a top-to-bottom `clip-path` wipe with a glowing horizontal edge. Repeats on **every full page load** (`oncePerSession: false`). |
| **Typography** | `Inter` + `Fira Code` | `Instrument Serif` (headings/logo/quotes) + `Inter` (sans body; `Amiamie` declared in `@font-face` but font files are not deployed) + `JetBrains Mono` (metadata/labels/chips); `Space Grotesk` inside Memory Box |
| **Theme Transition** | Standard class/token swap | **Circular expanding View Transition** (`document.startViewTransition` + `::view-transition-new(root)` `clip-path: circle()` from exact theme-button click coordinates, `1.2s cubic-bezier(.22,1,.36,1)`). Defaults to system preference if `localStorage.theme` is unset. |
| **Navigation** | Fixed 4rem bar with 11 section links + horizontal scroll arrows | Fixed top bar with **5 route links** (`Home`, `Projects`, `Certifications`, `Experience`, `Contact`), Search (`⌘K` Command Palette) button, Theme toggle; **morphs at `scrollY > 10`** from full-width bar into a centered floating `763px` bar. Plus an **`xl:` hover-expanding "On this page" side rail** on `/`. |
| **Hero Section** | Full-viewport centered greeting, typewriter, View My Work / Contact Me / Resume / Print CTAs | **Banner image** (`/social-banner.gif` with scanline/grid overlays) + compact profile row (`80×80` clickable dual-avatar with CRT scanline, glitch-shadow serif `h1`, rotating role ticker every `3.2s`, location + live `countapi` view counter, `⌘K` button). Surrounded on desktop by an interactive **3D Memory Folder**, a **Verlet physics hanging "HIRE ME" neon sign**, and **4 floating avatar bubbles**. |
| **Sections Present on `/`** | Hero, About, Education, Experience, Skills, Projects, GitHub, LeetCode, Certifications, Achievements, Contact, Footer | **Rendered on `/`:** Hero, About (with Developer Snapshot), Contact (5-link strip), Projects (filterable grid + detail modal), Experience, Tech Stack (tabbed with Iconify icons), GitHub Activity (live contribution graph), Footer. *(Open Source & Writing components exist in code on `/` but return `null` because their arrays are empty; Education & Certifications live on `/certifications` and `/experience`; LeetCode is a social link + Command Palette action, not a stats section; Achievements section does not exist.)* |
| **Interactive Extras** | Category filters + contact form | **Command Palette (`⌘K`/`Ctrl+K`)**, **Custom Cursor Label (`"YOU"` / contextual tooltips)**, **Memory Box** (drag-and-drop photo + MP3 audio board with Verlet pink strings), **Isometric Vending Machine** (SVG + WebAudio synth), **404 Matter.js Physics Neon Sign**, **Footer mouse-trail thumbprint stamper**, **Rotating footer quotes + live IST clock**, **Fixed bottom blur vignette**. |
| **Contact Form** | Name, Email, Subject, Message + email provider | **Name, Email, Message** (no Subject field) on `/contact`. **Front-end only simulation** — no backend/EmailJS/Formspree; sets `submitted = true` for `4000ms` then resets. |
| **Smooth Scroll** | CSS `scroll-behavior` | **Lenis v1.3.26** (`lerp: 0.08`, `smoothWheel: true`, `anchors: true`, `syncTouch: false`). |

---

## 2. Tech Stack & Runtime Dependencies `[CODE]`

Extracted from `index.html`, `index-DtApqiiz.js`, and `index-CkPjjTgz.css`:

- **Build Tool:** Vite (ES module bundle `/assets/index-DtApqiiz.js`, `/assets/index-CkPjjTgz.css`)
- **Framework:** React 18 (`StrictMode` + `createRoot`)
- **Routing:** `react-router-dom` v6.30.4 (`BrowserRouter`)
- **Styling:** Tailwind CSS v3 + custom CSS variables & preloader/view-transition/Lenis rules
- **Animation:** `framer-motion` (`motion`, `AnimatePresence`, `useMotionValue`, `useSpring`, `layoutId`, `whileInView`)
- **Smooth Scrolling:** `lenis` v1.3.26
- **Icons:** `lucide-react` v0.475.0 + `@iconify/react` (runtime fetch from `https://api.iconify.design`, fallbacks `api.simplesvg.com` / `api.unisvg.com`) + custom inline SVGs (GitHub, LinkedIn, LeetCode, Medium)
- **Physics:** `matter-js` v0.20.0 (used on 404 page) + custom Verlet rope simulations (HIRE ME sign, Memory Board strings, 404 hanging cables)
- **Analytics:** `@vercel/analytics/react` v2.0.1 (`/_vercel/insights/script.js`)
- **Metadata (`index.html`):**
  - `<html lang="en" class="dark">`
  - `<link rel="icon" type="image/webp" href="/profile.webp" />`
  - `<title>Sai Krishna Reddy — Java Full Stack Developer</title>`
  - `<meta name="description" content="Personal portfolio of Sai Krishna Reddy, Java Full Stack Developer building Spring Boot, React, and AI-powered applications." />`
  - `<body class="bg-neutral-950 text-neutral-100 antialiased selection:bg-neutral-800 selection:text-neutral-200">`

---

## 3. Complete Route & Section Inventory `[CODE]`

### 3.1 App Shell & Global Overlays (`fD` → `cD`)
Mounted globally at root in this exact provider nesting:
`ThemeProvider (mk)` → `SmoothScroll (eM / Lenis)` → `VisitorProvider (gk)` → `BrowserRouter (fk)`

Global siblings inside `BrowserRouter`:
1. **`rD` — Blueprint Wireframe Preloader** (mounted on initial state `true`; unmounts via `onDone` after wipe completes; overlays entire app while real DOM renders beneath it).
2. **`Z4` — Custom Cursor Label** (desktop fine-pointer only; follows pointer with spring physics; displays `"YOU"` or `[data-cursor-label]`).
3. **`q4` — Vercel Analytics**.
4. **`aD` — Scroll Restoration** (scrolls to `#hash` target after `100ms` timeout, or `window.scrollTo(0, 0)` on route change).
5. **`cD` — Main Shell:**
   - Known routes list: `["/", "/projects", "/experience", "/contact", "/writing", "/certifications", "/experiments", "/experiments/memory-box", "/experiments/vending-machine"]`.
   - `isExperimentSubpage = pathname.startsWith("/experiments/")`
   - `isNotFound = !knownRoutes.includes(pathname)`
   - When `!isNotFound && !isExperimentSubpage`, renders:
     - **`Bj` — Header / Navbar** (plus `<div className="h-[64px]" />` spacer)
     - **`Uj` — "On this page" Side Rail** (renders only when `pathname === "/"`)
     - `<main className="relative z-10"><Routes>...</Routes></main>`
     - **`_j` — Footer**
     - **`Wj` — Command Palette Modal**
   - On `/experiments/*` subpages and `404` (`*`), Header, Side Rail, Footer, and Command Palette are **hidden**.
6. **`uD` / `sD` — Bottom Blur Overlay** (`<div className="bottom-blur" aria-hidden="true" />`), hidden only on `/experiments/*` (still renders on catch-all `*` 404).

### 3.2 Route Map `[CODE]`

| Route | Component(s) | Chrome (Nav/Footer/Palette) | Notes |
|---|---|---|---|
| `/` | `lD` (Home) | Shown + `Uj` side rail | Main landing page (see Section 3.3) |
| `/projects` | `zS(isSearchable=true)` | Shown | Full project list + search input + category filter pills + detail modal |
| `/experience` | `_S(isDetailed=true)` + `US()` | Shown | Experience + inline Certifications summary + Education summary (`US` returns `null` when `openSourceContributions` is empty) |
| `/certifications` | `M4` | Shown | Dedicated Certifications & Formal Education page |
| `/contact` | `j4` | Shown | Direct Inbox + Copy Email + Hover-card Social Pills + Live IST Clock + Contact Form |
| `/writing` | `T4` | Shown | Header + Empty State ("Articles Coming Soon") + "Follow on Medium" CTA card |
| `/experiments` | `N4` | Shown | Playground index listing Memory Box, Vending Machine, and 404 *(not in top navbar or Command Palette; accessible via URL)* |
| `/experiments/memory-box` | `R4` (`<VS />`) | Hidden (full-screen) | Full-viewport `100dvh` Memory Board |
| `/experiments/vending-machine` | `L4` | Hidden | Isometric interactive SVG Vending Machine with WebAudio synth |
| `/experiments/404` | `Jy` (`<O4 />`) | Hidden | Matter.js + Verlet cables neon "404" physics sign |
| `*` | `Jy` (`<O4 />`) | Hidden (bottom blur stays) | Same neon "404" physics sign; no navigation link back to `/` |

### 3.3 Home Page (`/`) Exact Section Order `[CODE]`

Rendered inside `lD`:

| # | Minified ID | Section / Component | DOM `id` | Actually Visible with Current `me` Data? | Summary of Contents |
|---|---|---|---|---|---|
| 1 | `lL` | **Hero** | *(none)* | **Yes** | Starry Night GIF banner (`h-36 sm:h-44`), `80×80` clickable dual profile avatar with CRT scanline + rotate button, `h1` `"Sai Krishna Reddy"` with glitch shadow, rotating 4-role subtitle (`3.2s`), location `"Mysuru, India"` + live `countapi` view counter, `"⌘K"` palette button. Desktop (`md:`/`xl:`) floating decorations: blue 3D Memory Folder (`left-[4%] bottom-[-290%]`), hanging Verlet rope `"HIRE ME"` neon sign (`xl:block`), and 4 floating avatar bubbles (`"Have A Good Day!"`, `"Keep Exploring!"`, `"Thanks For Visiting!"`, `"Follow On X (Twitter)"`). |
| 2 | `cL` | **About** | `about` | **Yes** | Striped header `"About"`, 3 bulleted narrative paragraphs (`me.about`), and rounded `"Developer Snapshot"` card with 4 emerald-dot TL;DR bullets (`me.tldr`) in a 2-column `sm:grid-cols-2` grid. |
| 3 | `fL` | **Contact Strip** | `contact` | **Yes** | Striped header `"Contact"`, bordered 5-cell grid (`grid-cols-2 sm:grid-cols-5`) linking to GitHub, LinkedIn, LeetCode, Mail, and Resume (with icon tile + label + `ArrowUpRight`). |
| 4 | `zS` | **Projects** (`limit=4`, `isSearchable=false`) | `projects` | **Yes** | Striped header `"Projects"` with inline filter pills (`All`, `Frontend`, `Backend`, `Fullstack`) in the header `aside`. 2-column grid (`sm:grid-cols-2`) of project cards (`UnitedAir AI`, `SigmaGPT`) with viewfinder hover overlay, `"Live"` + `"Featured"` badges, skewed preview image, stack chips, GitHub icon, and click-to-open **Project Detail Modal**. Footer button `"View All Projects ↗"` navigating to `/projects`. |
| 5 | `_S` | **Experience** (`isDetailed=false`) | `experience` | **Yes** | Striped header `"Experience"`, Infosys Specialist Programmer L1 entry with role, company, external link icon, period `"Jun 2026 – Present"`, and full paragraph blurb. *(Freelance block skipped because `me.freelanceProjects` is `[]`.)* |
| 6 | `US` | **Open Source** | `opensource` | **No** (returns `null`) | Code exists for merged PR cards (`5 Merged PRs` header aside), but `me.openSourceContributions` is `[]`. |
| 7 | `y4` | **Tech Stack** | `skills` | **Yes** | Striped header `"Tech Stack"` with aside `"( select tab to filter )"`. 7 filter tabs (`All`, `Languages`, `Frontend`, `Backend`, `Databases`, `DevOps & Cloud`, `AI`) with Framer Motion `layoutId` sliding active pill + Iconify icons. Wrap-friendly chip list of all 37 skills in `me.skills`. |
| 8 | `i2` | **Writing** (`limit=4`) | `writing` | **No** (returns `null`) | Code exists for article rows + `"Read all articles"` button, but `me.writing` is `[]`. |
| 9 | `b4` | **GitHub Activity** | `github` | **Yes** | Striped header `"GitHub Activity"` with aside `@krishnareddy756` external link. Horizontally scrollable `min-w-[640px]` 7-row GitHub contribution heatmap fetched live from `github-contributions-api.jogruber.de` (with deterministic PRNG fallback), month labels, total count (`"{N} contributions in the last year"` or `"500+ commits in the last year"`), and 5-step `Less … More` opacity legend. |
| 10 | `_j` | **Footer** (global shell) | *(none)* | **Yes** | Spacer (`h-12`) → Striped header `"Scrolled Too Far"` → CTA `"Let's Talk →"` (`mailto:`) → Interactive `"Leave your thumbprint"` mouse-trail section → Spacer → Auto-rotating 5-quote serif carousel (`6s`) → Spacer (`h-5`) → Credits (`"Designed & Developed by Sai Krishna Reddy"`, `"© {year} All rights reserved."`, emerald ping dot + `"Mysuru, India · {live IST clock}"`). |

---

## 4. Complete Content & Profile Data Inventory (`me`) `[CODE]`

All text below is verbatim from the live bundle's `me` object and component strings:

- **Name / Identity:** `Sai Krishna Reddy` (firstName: `Sai Krishna`, initials: `SKR`)
- **Role:** `Java Full Stack Developer`
- **Rotating Hero Roles (`Ny`, every `3200ms`):**
  1. `Java Full Stack Developer`
  2. `Specialist Programmer @ Infosys`
  3. `Spring Boot & React Builder`
  4. `AI & Backend Engineer`
- **Location / Timezone:** `Mysuru, India` (`Asia/Kolkata`)
- **Contact:** `krishnareddy1604k@gmail.com` | Phone (stored in `me.phone`, not rendered visibly): `+91 7569007408`
- **About Paragraphs (`me.about`):**
  1. *"I'm Sai Krishna Reddy, a Specialist Programmer L1 — Java Full Stack Developer Trainee at Infosys with hands-on experience building Spring Boot and React.js applications, REST APIs, and AI-powered backend features."*
  2. *"I work across Java 21, Spring Boot, Spring AI, React.js, TypeScript, Node.js, Express.js, MySQL, MariaDB, MongoDB, and RabbitMQ, and I'm trained in microservices architecture, AWS, Docker, and CI/CD workflows."*
  3. *"I hold a B.Tech in Computer Science from Vellore Institute of Technology, Amaravathi (CGPA: 8.68) and am certified as an AWS Certified Cloud Practitioner, MongoDB Database Administrator, Oracle OCI Generative AI Professional, and Anthropic Claude Certified Developer."*
- **Developer Snapshot (`me.tldr`):**
  - `Specialist Programmer L1 at Infosys.`
  - `Building Spring Boot, Spring AI & React apps.`
  - `AWS, MongoDB, Oracle OCI & Anthropic Certified.`
  - `B.Tech CS @ VIT Amaravathi (8.68 CGPA).`
- **Experience (`me.experience`):**
  - **Infosys** (`https://www.infosys.com/`) — *Specialist Programmer L1 — Java Full Stack Developer Trainee* (`Jun 2026 – Present`)
  - Blurb: *"Building full-stack applications with Spring Boot and React.js using layered architecture and REST APIs. Adding LLM-powered backend features to Spring Boot applications using Spring AI and implementing asynchronous messaging and event-based integration with RabbitMQ. Integrating frontend and backend modules, resolving application issues, and utilizing Docker, AWS, Git, and GitHub across deployment exercises and collaborative Agile workflows."*
- **Projects (`me.projects`):**
  1. **UnitedAir AI** (`2026`, `featured: true`, `categories: ["Fullstack", "Backend"]`, `image: "/project-images/voice-rag.webp"`, `source: "https://github.com/krishnareddy756"`, no `live` URL)
     - Stack: `Java 21`, `Spring Boot`, `Spring AI`, `Azure OpenAI`, `RAG`, `MariaDB`, `React`, `REST APIs`
     - Blurb + 3-paragraph `story` rendered inside the Project Detail Modal.
  2. **SigmaGPT** (`2026`, `featured: true`, `categories: ["Fullstack", "Backend", "Frontend"]`, `image: "/project-images/linkshub.webp"`, `source: "https://github.com/krishnareddy756"`, no `live` URL)
     - Stack: `React`, `Express.js`, `Node.js`, `GPT-4`, `LangChain`, `RAG`, `FAISS`, `GitHub Actions`, `Vercel`, `Render`
     - Blurb + 3-paragraph `story` rendered inside the Project Detail Modal.
- **Skills (`me.skills` — 37 items):**
  `Java`, `Python`, `JavaScript`, `TypeScript`, `SQL`, `Bash`, `React`, `Redux`, `HTML`, `CSS`, `Bootstrap`, `Spring Boot`, `Spring AI`, `Node.js`, `Express.js`, `REST APIs`, `RabbitMQ`, `MySQL`, `MariaDB`, `MongoDB`, `AWS`, `Docker`, `Jenkins`, `Git`, `GitHub`, `GitHub Actions`, `CI/CD`, `Linux`, `Azure OpenAI`, `GPT-4`, `LangChain`, `RAG`, `FAISS`, `Claude Code`, `Devin`, `GitHub Copilot`, `Kiro`
- **Education (`me.education` — shown on `/certifications` and `/experience`):**
  1. `Vellore Institute of Technology, Amaravathi` — `B.Tech in Computer Science and Engineering` (`2022 – 2026`, `CGPA: 8.68`, `Amaravathi, India`)
  2. `Shastra Junior College` — `Intermediate (MPC)` (`2020 – 2022`, `Percentage: 95.6%`, `India`)
  3. `Jai Bharath High School` — `Secondary School Certificate (SSC)` (`2019 – 2020`, `Percentage: 99%`, `India`)
- **Certifications (`me.certifications` — shown on `/certifications` and `/experience`):**
  1. `AWS Certified Cloud Practitioner (CCP)` — `Amazon Web Services (AWS)` (`2024`)
  2. `MongoDB Database Administrator` — `MongoDB University` (`2024`)
  3. `Oracle Cloud Infrastructure 2024 Generative AI Professional` — `Oracle` (`2024`)
  4. `Claude Certified Developer - Foundations` — `Anthropic` (`2024`)
- **Footer Rotating Quotes (`tf`, 6000ms interval):**
  1. *"First, solve the problem. Then, write the code."* — `John Johnson`
  2. *"Programs must be written for people to read, and only incidentally for machines to execute."* — `Harold Abelson`
  3. *"The best way to predict the future is to invent it."* — `Alan Kay`
  4. *"Make it work, make it right, make it fast."* — `Kent Beck`
  5. *"Simplicity is the soul of efficiency."* — `Austin Freeman`

---

## 5. Visual Design Specifications `[CODE]`

### 5.1 Color Tokens & Theme System
Dark mode is the `:root` default (there is no `.dark` token override); light mode adds `.light` on `<html>`.

| CSS Variable | Dark (`:root`) | Light (`.light`) | Usage |
|---|---|---|---|
| `--bg` | `#0a0a0a` | `#fcfcfb` | Page background, container fill, modal bg |
| `--fg` | `#f5f5f4` | `#18181b` | Primary text, primary CTA bg, active pill bg, heatmap squares |
| `--muted` | `#a1a1aa` | `#52525b` | Body paragraphs, inactive nav/tabs, subtitles |
| `--soft` | `#63636b` | `#a1a1aa` | Micro-metadata, dates, arrows, quote marks, placeholders |
| `--line` | `rgba(255, 255, 255, 0.1)` | `rgba(0, 0, 0, 0.1)` | All dashed column rails, section borders, card borders |
| `--stripe` | `rgba(255, 255, 255, 0.055)` | `rgba(0, 0, 0, 0.055)` | `.bg-stripes` 315° diagonal hatch lines |
| `--hover` | `rgba(255, 255, 255, 0.05)` | `rgba(0, 0, 0, 0.04)` | Row/card hover fill |
| `--card` | `#101010` | `#ffffff` | Card surface (projects, snapshot, skills, certs, education) |
| `--chip` | `#161616` | `#f4f4f5` | Filter bar bg, chips, icon tiles, inputs, avatar bg |
| `--neon-color` | `#ffffff` | `#2563eb` | HIRE ME & 404 neon sign text/glow |
| `--neon-glow` | `rgba(255, 255, 255, 0.75)` | `rgba(37, 99, 235, 0.75)` | 404 corner screw glow |
| `--theme-x` / `--theme-y` | `50vw` / `50vh` | *(set dynamically via JS)* | Origin coordinates for View Transition circle reveal |

**Live-site CSS quirks detected `[CODE]`:**
- `--accent` and `--line-active` are referenced in `M4` (Certifications) and `_S` (Experience detailed view) via `text-[var(--accent)]` and `hover:border-[var(--line-active)]`, **but neither variable is defined in `:root` or `.light`** (so they fall back to inherited color / invalid border color at runtime).
- Command Palette (`Wj`) and Contact hover cards (`P4`) hardcode dark Tailwind classes (`bg-neutral-900/95`, `border-neutral-800`, `text-neutral-300`), so they stay dark even in Light Mode.
- Vending Machine (`L4`) uses `@media (prefers-color-scheme: dark)` rather than `.light`/`.dark` classes (`#f4f1ea`/`#1d1d1f`/`#d9480f` light; `#121214`/`#e9e6df`/`#ff8a4c` dark).

### 5.2 Typography `[CODE]`
- **Loaded Google Fonts (`index.html`):**
  - `Instrument Serif` (normal 400 & italic 400)
  - `Inter` (weights 300, 400, 500, 600, 700)
  - `JetBrains Mono` (weights 400, 500, 600)
  - `Space Grotesk` (weights 400, 500, 600 — loaded via `@import` inside Memory Board `<style>`)
- **Font Family Custom Properties:**
  - `--font-serif: "Instrument Serif", Georgia, serif`
  - `--font-sans: "Amiamie", "Inter", system-ui, sans-serif`
  - `--font-amiamie-round: "Amiamie-Round", sans-serif`
  - `--font-mono: "JetBrains Mono", monospace`
- **Important live-deployment font finding `[CODE]`:** `@font-face` rules declare `/fonts/amiamie/otf/*.otf` and `/fonts/amiamie/ttf/*.ttf`, **but live HTTP checks return `200 text/html` (the 1,145-byte SPA `index.html` fallback)** rather than font binaries. Consequently, the live site renders **`Inter`** for body copy. Additionally, `font-[var(--font-amiamie-round)]` and `font-[var(--font-mono)]` compiled in Tailwind v3 to `font-weight: var(...)` instead of `font-family` (a Tailwind arbitrary utility quirk).
- **Type Scale (verbatim from classes):**
  - Hero `h1`: `font-serif text-3xl sm:text-[38px] leading-none tracking-tight` + `.text-glitch` (`text-shadow: -1.5px 0 0 rgba(0,200,255,.6), 1.5px 0 0 rgba(255,80,0,.6)`)
  - Section band `h2` (`bn`): `font-serif text-2xl tracking-wide`
  - Navbar logo: `font-serif text-xl tracking-wide`
  - Writing page hero `h1`: `font-serif text-4xl sm:text-6xl font-normal`
  - Project modal `h2`: `text-3xl sm:text-4xl font-medium tracking-[-0.035em]`
  - Card titles (`h3`): `text-[15.5px]` to `text-[16px] font-semibold`
  - Body prose: `text-[13px]` to `text-[14.5px] leading-relaxed`
  - Monospace labels/badges/metadata: `font-mono text-[9px]` to `text-[13px]` (`uppercase tracking-wider` / `tracking-[0.12em]` / `tracking-[0.18em]` / `tracking-[0.3em]`)

### 5.3 Layout Primitives, Borders, Shadows & Surface Patterns `[CODE]`
- **Core Column Container (`ct`):** `relative mx-auto w-full max-w-[760px] border-x border-dashed border-[var(--line)]`
- **Section Header Band (`bn`):** Full-width `border-y border-[var(--line)] bg-stripes`, wrapping `ct` (`bg-[var(--bg)]`) with **4 corner crosshair squares** (`h-[3px] w-[3px] bg-[var(--fg)] opacity-40` positioned on all 4 corners of `ct`), padding `px-6 py-3 sm:px-8`.
- **Striped Spacer (`zu`):** Full-width `bg-stripes` (default `h-7`, also `h-12` and `h-5` in footer) wrapping `ct` (`h-full bg-[var(--bg)]`).
- **Diagonal Stripe Pattern (`.bg-stripes`):** `background-image: repeating-linear-gradient(315deg, var(--stripe) 0, var(--stripe) 1px, transparent 1px, transparent 7px)`
- **Bottom Viewport Blur (`.bottom-blur`):** `fixed inset-x-0 bottom-0 h-[130px]` (`110px` at `<=768px`), `z-index: 9990`, `pointer-events: none`, `backdrop-filter: blur(3px)` (`-webkit-backdrop-filter: blur(5px)`), masked smoothly from `transparent 0%` to solid `100%`.
- **Card Styling:** `rounded-xl border border-[var(--line)] bg-[var(--card)] p-5 shadow-sm` (or `rounded-lg p-4` on certs/education), hover `hover:-translate-y-1 hover:border-[var(--soft)] hover:shadow-md` on project cards.
- **Primary Button:** `rounded-lg bg-[var(--fg)] px-5 py-2.5 text-[13px] font-semibold text-[var(--bg)]` (inverted monochrome).
- **Secondary Button:** `rounded-lg border border-[var(--line)] bg-[var(--chip)] px-5 py-2.5 text-[12px] font-medium text-[var(--fg)] hover:bg-[var(--hover)]`.
- **Selection:** `background: var(--fg); color: var(--bg)`.
- **Scrollbars:** `* { scrollbar-width: none; -ms-overflow-style: none }` and `*::-webkit-scrollbar { display: none; width: 0; height: 0 }` hide scrollbars globally (overriding the later `6px` `::-webkit-scrollbar` declarations).

---

## 6. Animation & Motion Inventory `[CODE]`

### 6.1 Initial Loading & Entrance Animation: Blueprint Preloader (`rD`) `[CODE]`
*This is the signature opening animation of the live site.*

- **Trigger & Repeat Behavior:** Runs on **every full page load** (`oncePerSession: false` in `fD`). Skipped immediately if `prefers-reduced-motion: reduce` matches (both JS skip + CSS `.pl-root { display: none }`).
- **Mechanism:** The real application mounts and lays out underneath `.pl-root` (`position: fixed; inset: 0; z-index: 99999; --pl-bg: #0a0a0a; --pl-ink: #fff`). While covered:
  - Scrollbars are forced to `#0a0a0a` via injected `<style data-pl-scrollbar>`.
  - Scroll is locked to `(0, 0)` and `wheel`, `touchmove`, and navigation keys (`Space`, `ArrowUp/Down`, `PageUp/Down`, `Home`, `End`) are intercepted in capture phase.
- **Background Grid (`.pl-sheet`):** Dual blueprint grid (`96×96px` lines at 7% white + `24×24px` lines at 3.5% white) over `#0a0a0a`, plus two dashed vertical column guides (`.pl-guide-v`) aligned to the widest scanned box's left/right edges, and bottom-corner monospace blueprint notes:
  - Bottom-left (`left: 18px; bottom: 16px`): `sheet 01 · sai krishna · setting out`
  - Bottom-right (`right: 18px; bottom: 16px`): `issue 01 · {colWidth}px column`
- **DOM Scanner (`iD`):** Runs at **`250ms`, `700ms`, `1300ms`, `2000ms`, `2800ms`**, plus `resize` and `load`, freezing once progress reaches `86%`. Scans up to **70 visible in-viewport DOM elements** and categorizes them into wireframe boxes:
  - `media` (`BANNER` / `AVATAR` / `ICON`) — solid 70% border + diagonal SVG `X` cross (`M0 0 L100 100 M100 0 L0 100`)
  - `btn` (`BTN 01..`) / `card` (`CARD`) — dashed border
  - `text` (`TITLE`, `H2`–`H6`, `NAV 01..`, `COPY 01..`) — diagonal 135° hatched fill + dimension measurement line (`.pl-dim` with pixel width chip) underneath elements `>=300px × 20px`.
- **Exact Timeline (~5.2 seconds total):**
  1. **`0ms → 3600ms` (Progress `0 → 100`):** `requestAnimationFrame` counter eased with **ease-in-out quad** (`K < 0.5 ? 2K² : 1 - (-2K + 2)² / 2`), capped at `92` until `document.readyState === "complete"`. *(Progress number is never printed on screen.)*
  2. **Progress `4 → 76`:** Wireframe boxes switch `.on` sequentially top-to-bottom (`clip-path: inset(0 100% 0 0)` → `inset(0 0 0 0)` over `0.55s cubic-bezier(.2,.7,.2,1)` + opacity `0.25s linear`).
  3. **Progress `>= 90` (`pl-text` class added):** Hatched fills, label chips, and dimension lines fade out (`0.3s–0.45s`), while `.ghost` text replicas fade in (`0.55s ease 0.05s`) inside each box in the exact computed font/size of the real page.
  4. **`100%` Hold:** Waits **`350ms`** (`eD`).
  5. **Wipe Phase (`pl-wipe` class added, `1050ms` CSS / `1250ms` JS cleanup):**
     - `.pl-sheet` wipes top-to-bottom: `clip-path: inset(0 0 0 0)` → `inset(100% 0 0 0)` over **`1.05s cubic-bezier(.76, 0, .24, 1)`**.
     - `.pl-edge` glowing 1px horizontal laser line (`box-shadow: 0 0 18px 1px white/40%`) sweeps `top: 0` → `top: 100%` in sync (`1.05s cubic-bezier(.76, 0, .24, 1)`).
  6. **Cleanup (`+1250ms` after wipe start):** Scroll lock & injected scrollbar `<style>` removed; preloader unmounts cleanly revealing the settled Hero underneath.

### 6.2 Other Page, Component & Continuous Animations `[CODE]`

| Element | Trigger | Implementation & Exact Timing |
|---|---|---|
| **Theme Switch Reveal** | Click theme toggle | `document.startViewTransition` + `@keyframes theme-reveal`: `clip-path: circle(0px → 45vmax [45%] → 150vmax)` from `--theme-x/--theme-y`, **`1.2s cubic-bezier(.22, 1, .36, 1)`** (disabled under `prefers-reduced-motion`). |
| **Smooth Scroll** | Continuous / wheel / `#anchor` | Lenis v1.3.26: `lerp: 0.08`, `autoRaf: true`, `smoothWheel: true`, `anchors: true`, `syncTouch: false`. |
| **Header Scroll Morph** | `window.scrollY > 10` | `transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]` between full-width `mt-0` and floating `w-[763px] max-w-[calc(100%-24px)] mt-2 shadow-2xl`. |
| **Nav Link Underline** | Hover / Active | `scale-x-0` → `scale-x-100`, `origin-right` → `group-hover:origin-left`, `duration-300`. |
| **Mobile Menu** | Hamburger click | Framer `AnimatePresence`: `opacity 0→1`, `height 0→"auto"`, `0.25s easeInOut`. |
| **Hero Profile Row** | Mount | `Je.div`: `opacity 0, y 15` → `opacity 1, y 0`, `0.4s easeOut`. Avatar uses CSS `.animate-fade-up` (`0.6s cubic-bezier(.22,1,.36,1)`). |
| **Hero Avatar CRT Scanline** | Continuous | `.animate-scanline`: `translateY(-100% → 100%)`, **`8s linear infinite`**. |
| **Hero Rotating Role** | Continuous (`3200ms` interval) | `AnimatePresence mode="wait"`: `y 12, opacity 0` → `0, 1` → `y -12, opacity 0`, **`0.3s easeOut`**. |
| **Hero "HIRE ME" Neon Sign** | Continuous (`xl:block`) | Canvas Verlet rope (`22` pts, length `190`, gravity `0.22`, damping `0.985`, mouse repel `170px`) + random per-letter glitch/clip flicker starting at `1000ms`, repeating every `180–830ms` with `45–175ms` glitch duration. |
| **Floating Avatar Bubbles (`Xa`)** | Continuous (`md:block`) | `y: [0, -3, 0]`, `rotate: [-2, 2, -2]`, **`4s easeInOut infinite`**. |
| **3D Memory Folder (`aL`)** | Hover / Open | 3 photo cards fan out via Framer spring (`stiffness: 120, damping: 13`, staggered `0 / 0.06 / 0.12s`); front flap rotates `rotateX: -15° → -45° (hover) → -55° (open)` (`stiffness: 120, damping: 14`). Modal blurs in (`0.35s` backdrop, `0.45s` sheet, spring `220/27/0.8`). |
| **Memory Board (`VS`)** | Open / Drag / Play | 11 photo cards blur-in (`opacity 0, blur(18px)` → `1, 0`, `0.8s cubic-bezier(.22,1,.36,1)`, stagger `index * 45ms`), Verlet pink strings start at `350ms` (wind + `70px` mouse repel), return-home tween `480ms` easeOutCubic, equalizer bars `.mb-eq` `0.9s` infinite. |
| **About / Experience / Open Source / Writing Reveals** | `whileInView` (`once: true`) | `opacity 0, y 15` (or `y 20` on Experience with `margin: "-50px"`) → `opacity 1, y 0`, `0.35s–0.4s`, staggered `0.05s–0.1s` per item. `Cf` wrapper uses `y 16`, `margin: "-60px"`, `0.6s cubic-bezier(.22,1,.36,1)`. |
| **Project Card & Modal** | Hover / Filter / Click | Card lifts `-translate-y-1`, skewed preview shifts closer, camera viewfinder (`REC` + `ISO 400` + 4 corner brackets) fades in (`300ms`). Filter uses `AnimatePresence mode="popLayout"` (`0.25s`). Modal dialog springs in (`stiffness: 300, damping: 28`). |
| **Tech Stack Tabs & Chips** | Tab click | Active tab indicator slides via `layoutId="active-category-pill"` (`spring stiffness 400, damping 30, mass 0.8`). Chips reflow with `layout` + `AnimatePresence mode="popLayout"` (`scale 0.9→1`, `stiffness 300, damping 25`). |
| **Custom Cursor Label (`Z4`)** | Mouse move (fine pointer) | Follows `(clientX+14, clientY+18)` via `useSpring(stiffness: 500, damping: 35, mass: 0.4)`. Label text swaps with `blur(4px)` + `y: 5 → 0 → -5` (`0.16s easeOut`). |
| **Footer Thumbprint Trail** | Mouse move (`>=44px` delta) | Up to 15 sky-blue fingerprint stamps appear (`scale 0.72→1`, `opacity 0→0.34`, random `±14°`, `0.55s easeOut`) and exit upward after `1500ms`. |
| **Footer Quotes** | `6000ms` interval | `AnimatePresence mode="wait"`: `y 10→0→-10`, `opacity 0→1→0`, **`0.5s easeInOut`**. |
| **404 Page (`O4`)** | Continuous / Drag | Matter.js draggable `4` `0` `4` neon bodies + 4 Verlet ceiling cables + pendulum sign swing with cursor push + random gusts + per-digit flicker (starts `1200ms`). |
| **Vending Machine (`L4`)** | Idle / Drag / Click / Keys | Idle coin bob + pulsing slot, coin drag perspective squash + `460ms` arc insert, `950ms` motorized coil dispense + bouncing gravity fall (`1000/s²`, up to 3 bounces) + 9 synthesized WebAudio sounds. |

---

## 7. Interactive Feature Inventory `[CODE]`

1. **Theme Toggle:** Desktop & mobile circular button in navbar + Command Palette action. Reads/writes `localStorage.getItem("theme")` (`"light"` or `"dark"`); falls back to `matchMedia("(prefers-color-scheme: light)")` when unset. Toggles `.light`/`.dark` classes on `<html>`.
2. **Command Palette (`Wj`):** Opened via `Cmd/Ctrl + K`, navbar search button, or Hero `"⌘K"` button (disabled on `/experiments/*` and `404`). Supports live substring filtering across `navigation` (8 items), `projects` (2 items), and `actions` (4 items: Theme toggle, Open LeetCode, View Resume, Copy Email with `1000ms` `"Copied!"` confirmation). Full keyboard navigation (`ArrowUp`, `ArrowDown`, `Enter`, `Escape`).
3. **Profile Image Switcher:** Clicking the Hero avatar or its corner rotate button toggles between `/profile.webp` and `/profile2.webp` and dispatches `CustomEvent("profileImageChanged", { detail: index })`. *(No listener for `profileImageChanged` exists in the bundle.)*
4. **Live Visitor Counter (`gk`):** Calls `https://countapi.mileshilliard.com/api/v1/hit/saikrishna_portfolio_views` once per session (guarded by `sessionStorage.getItem("saikrishna_portfolio_visited")`), using `/get/` on subsequent reloads in the same session. Displays `"{count} views"` in Hero metadata.
5. **Projects Filtering, Search & Detail Modal (`zS`):**
   - Categories: `All`, `Frontend`, `Backend`, `Fullstack`.
   - `/projects` adds a text search input (`placeholder="Search projects, technologies..."`) with clear (`X`) button matching title, blurb, and stack.
   - **Quirk `[CODE]`:** Command Palette project entries navigate to `/projects?search={title}`, **but `zS` does not read URL query parameters**, so the search box opens empty.
   - Clicking any project card opens a full modal portal (locks `body` scroll, `data-lenis-prevent` on modal body, closes on backdrop click, Close button, or `Escape`).
6. **Tech Stack Filtering (`y4`):** 7 interactive tabs (`All`, `Languages`, `Frontend`, `Backend`, `Databases`, `DevOps & Cloud`, `AI`) dynamically filter the 37 skill chips.
7. **GitHub Activity (`b4`):** Fetches live last-year contributions from `https://github-contributions-api.jogruber.de/v4/krishnareddy756?y=last`; renders deterministic seeded fallback grid (`"500+ commits in the last year"`) if offline or before response resolves.
8. **Contact Page (`/contact`, `j4`):**
   - Copy-to-clipboard button for `krishnareddy1604k@gmail.com` (`2000ms` blue checkmark state).
   - 5 social pill links (`P4`) with animated floating **profile preview hover cards** (showing `/social-banner.gif`, avatar, verified badge, handle, bio, and stat bullets).
   - Live `1000ms` ticking IST clock (`E4`).
   - Form (`Your Name`, `Email Address`, `Message`, all HTML5 `required`). **Client-side only** — submitting shows `"Message Sent!"` banner for `4000ms` then resets; no network request is sent.
9. **Memory Box (`aL` + `VS`):** Opened from the floating blue folder on `/` (desktop `md:block`) or directly at `/experiments/memory-box`. Supports dragging 11 photos onto the center frame (or clicking them) to play paired MP3 tracks, play/pause toggle, eject, inline caption rename (`contentEditable`), custom local audio attachment (`<input type="file">`), and photo deletion.
10. **Vending Machine (`/experiments/vending-machine`):** Drag or click coin into slot (`c` / `Space`), press keypad (`1`–`9`) or click shelf item, take item from tray (`t`), toggle WebAudio sound (`"sound on"` / `"sound off"`), auto-restocks after `1300ms` when emptied.
11. **404 Physics Sign (`/experiments/404` & `*`):** Pointer-draggable Matter.js neon `"404"` digits inside a swinging frame with interactive Verlet cables.

---

## 8. Navigation & Scroll Behavior `[CODE]`

- **Top Navbar (`Bj`):**
  - 5 links: `Home (/)`, `Projects (/projects)`, `Certifications (/certifications)`, `Experience (/experience)`, `Contact (/contact)`. *(Writing and Experiments are omitted from the navbar; Writing is reachable via Command Palette, Experiments only by URL.)*
  - Active state matches `location.pathname === path` (`font-semibold text-[var(--fg)]` + full underline).
  - Scroll state (`window.scrollY > 10`) transitions navbar into a centered `763px` floating bar.
  - Mobile (`< 640px`): hides desktop links, displays Search + Theme + Hamburger (`size-8` circular buttons) and animates a dropdown panel (`sm:hidden`) with active bullet dots. Closes automatically on route change or link click.
- **"On this page" Side Rail (`Uj`):**
  - Visible only on `/` at `xl` (`>= 1280px`), fixed at `top-[24vh] left-[calc(50%+400px)]`.
  - Collapsed width `w-10` (icons only), expands on hover to `w-[170px]` revealing `"On this page"` label and section names: `About (#about)`, `Contact (#contact)`, `Projects (#projects)`, `Experience (#experience)`, `Skills (#skills)`, `GitHub (#github)`.
  - Scroll-spy checks `scrollY + 180` against each section's `offsetTop`..`offsetTop + offsetHeight`.
- **Route Scroll Restoration (`aD`):** Scrolls smoothly via Lenis on `#anchor` clicks (`anchors: true`); on route change, scrolls to `#hash` after `100ms` or jumps to `(0, 0)`.
- **Native Scroll Opt-outs:** Command Palette list, Project Detail Modal body, and Memory Board modal set `data-lenis-prevent` so Lenis does not hijack inner scrolling.

---

## 9. Responsive Behavior `[CODE]`

Breakpoints present in `index-CkPjjTgz.css` and component classes:

| Breakpoint | Rule / Width | Observed Layout Adaptations `[CODE]` |
|---|---|---|
| **Mobile** | `< 640px` (default) | Single-column layout inside `w-full max-w-[760px]` dashed rails (`px-6`). Mobile navbar buttons (`Search`, `Theme`, `Menu`) + animated dropdown drawer. Hero stacks vertically centered (`flex-col items-center text-center`); avatar rotate button hidden until hover (`opacity-0 group-hover:opacity-100`). Contact strip `grid-cols-2`. Projects `1` column. About snapshot `1` column. Memory Box frame `150×150px`. `.bottom-blur` height `110px` (`<=768px`). |
| **`sm:`** | `>= 640px` | Desktop navbar links shown (`hidden sm:flex`), mobile buttons hidden. Container padding widens to `sm:px-8`. Hero shifts to horizontal row (`sm:flex-row sm:text-left`), `h1` grows to `38px`, banner grows `h-36 → sm:h-44`. Contact strip switches to `sm:grid-cols-5`. Projects & Certifications & About Snapshot switch to `sm:grid-cols-2`. Project modal body splits into `sm:grid-cols-[1fr_260px]`. Tech Stack aside text `"( select tab to filter )"` appears. |
| **`md:`** | `>= 768px` | Hero floating blue Memory Folder (`aL`) and 4 floating avatar bubbles (`Xa`) appear (`hidden md:block`). Contact page splits into `md:grid-cols-2` (top) and `md:grid-cols-[0.8fr_1.2fr]` (bottom form) with `md:p-8` and vertical divider border. |
| **`lg:`** | `>= 1024px` | 404 page horizontal padding widens (`lg:px-12`). |
| **`xl:`** | `>= 1280px` | `"On this page"` side rail (`Uj`) and hanging Verlet `"HIRE ME"` neon sign (`tM`) appear (`hidden xl:block`). |
| **Touch / Coarse** | `(hover: none), (pointer: coarse)` | `canvas[aria-hidden=true] { display: none }`. Custom cursor label (`Z4`) only mounts when `(hover: hover) and (pointer: fine)` matches. |
| **Reduced Motion** | `(prefers-reduced-motion: reduce)` | Blueprint preloader skipped completely (`.pl-root { display: none }` + JS skip); View Transition theme reveal animations disabled (`animation: none!important; clip-path: none!important`); Lenis respects reduced motion. |

---

## 10. Footer, Outbound Links, APIs & Deployed Assets Inventory `[CODE]`

### 10.1 Outbound & External Links `[CODE]`

| Destination | URL | Where Used | Target |
|---|---|---|---|
| GitHub Profile | `https://github.com/krishnareddy756` | Contact strip, Projects cards & modal (`Source`), GitHub Activity header, Contact hover pills | `_blank` |
| LinkedIn Profile | `https://www.linkedin.com/in/sai-krishna-reddy-devloper/` | Contact strip, Contact hover pills | `_blank` |
| LeetCode Profile | `https://leetcode.com/u/krishnareddy_/` | Contact strip, Contact hover pills, Command Palette | `_blank` |
| Resume (Google Drive) | `https://drive.google.com/file/d/1TjFeERb0bQjEh2RzdtrKPgVG77sOQ9JF/view?usp=sharing` | Contact strip, Contact hover pills, Command Palette | `_blank` |
| Email | `mailto:krishnareddy1604k@gmail.com` | Contact strip, Contact page inbox & hover pills, Footer `"Let's Talk"` CTA | *(same tab)* |
| Infosys | `https://www.infosys.com/` | Experience entry external icon | `_blank` |
| Thumbprint Guestbook | `https://leave-your-thumbprint.vercel.app/` | Footer `"Leave your thumbprint"` button | `_blank` |
| Medium *(empty string)* | `""` (`me.socials.medium`) | `/writing` `"Medium Profile"` button *(quirk: empty href)* | `_blank` |

### 10.2 Runtime External APIs `[CODE]`
- **Visitor Counter:** `https://countapi.mileshilliard.com/api/v1/{hit|get}/saikrishna_portfolio_views`
- **GitHub Contributions:** `https://github-contributions-api.jogruber.de/v4/krishnareddy756?y=last`
- **Iconify Icons:** `https://api.iconify.design` (fallbacks `api.simplesvg.com`, `api.unisvg.com`)
- **Google Fonts:** `Instrument Serif`, `Inter`, `JetBrains Mono`, `Space Grotesk`
- **Vercel Analytics:** `/_vercel/insights/script.js`

### 10.3 Verified Static Assets on Live Deployment `[CODE]`
- **Profile & Banner:** `/profile.webp` (`image/webp`, 118 KB), `/profile2.webp` (`image/webp`, 118 KB), `/social-banner.gif` (`image/gif`, 194 KB)
- **Project Previews:** `/project-images/voice-rag.webp` (22 KB — used for UnitedAir AI), `/project-images/linkshub.webp` (40 KB — used for SigmaGPT)
- **Experiment Thumbnails:** `/assets/experiments/memory-box.webp` (105 KB), `/assets/experiments/vending-machine.webp` (25 KB), `/assets/experiments/404.webp` (14 KB)
- **Memory Box Media (11 pairs):** `/assets/photos/photo{2,3,4,5,6,8,10,12,13,14,15}.webp` + `/assets/music/{mcsher,mountains,billieJean,raghunath,blindingLights,nightchanges,loveme,dtmf,football,getLucky,spiderMan}.mp3` (verified `photo2.webp` = 292 KB, `mcsher.mp3` = 1.73 MB)
- **Missing / Unserved Fonts:** `/fonts/amiamie/otf/*.otf` and `/fonts/amiamie/ttf/*.ttf` return `index.html` (`text/html`), not font files.

---

## 11. Screenshot & Video Evidence Status `[NOT VISUALLY OBSERVED]`

- **Screenshots captured:** **None** — Chrome DevTools MCP was disconnected in this environment.
- **Opening animation video recorded:** **None** — exact preloader choreography, DOM-scanning rules, CSS keyframes, clip-paths, and millisecond timings were recovered directly from the live JS & CSS bundle (Section 6.1).
- **Items not visually verified in a live browser:**
  - Actual rendered visual proportions of the floating Hero widgets (`bottom-[-290%]`, `top-[560%]`, `top-[700%]`, `top-[1060%]` on the `Xa` avatar bubbles and `aL` folder relative to the Hero container).
  - Exact visual appearance of the `text-glitch` chromatic shadow and CRT scanline on `/profile.webp`.
  - Whether any runtime console errors occur (e.g., if `countapi.mileshilliard.com` or `github-contributions-api.jogruber.de` rate-limits or fails CORS in a real browser).
  - Visual comparison of light vs. dark mode contrast on hardcoded dark components (`Wj` Command Palette, `P4` social hover cards) and undefined `--accent` / `--line-active` tokens.

---

## 12. Open Questions for Approval Before Phase 2 Implementation

Before writing application code, please confirm how you want to proceed on these findings:

1. **Follow the live site 100% (recommended per "live reference is the source of truth")?** That means building the **actual live monochrome multi-route portfolio** (Blueprint Preloader, `760px` dashed-rail layout, `Instrument Serif` + `Inter` + `JetBrains Mono`, Lenis, Command Palette, Custom Cursor Label, HIRE ME neon rope, Memory Box, Projects modal, Tabbed Tech Stack, Live GitHub Heatmap, Contact hover cards, Footer thumbprint trail & quotes) — **not** the older single-page VS Code theme described in `portfolio-recreation-brief.md`.
2. **Scope of `/experiments/*` pages:** Should we also recreate all three playground experiments (`/experiments`, `/experiments/memory-box` + Hero folder modal, `/experiments/vending-machine`, and the Matter.js `/experiments/404` page), or prioritize the core portfolio pages first?
3. **Live-site assets & quirks:**
   - Should we download and host the live site's verified images/audio assets locally into `public/` (or replace any)?
   - Should we keep live-site quirks verbatim, or clean up obvious broken edges (such as defining `--accent` / `--line-active`, wiring `/projects?search=` from Command Palette, and hiding the empty `"Follow on Medium"` link if `me.socials.medium` is empty)?
