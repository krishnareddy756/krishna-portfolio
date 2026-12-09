# Visual & Interactive Verification Checklist (Manual QA)

**Status:** `NOT VERIFIED` — Chrome DevTools MCP was disconnected throughout Stages 0–9, so no rendered screenshots or automated browser interaction runs were captured. Use this checklist to compare the local build side-by-side against the live reference.

- **Live Reference:** `https://portfolio-six-swart-86.vercel.app/`
- **Local Preview:** Run `npm run build && npm run preview` → `http://localhost:4173/` (or `npm run dev` → `http://localhost:5173/`)

---

## 1. Required Viewports

Test both the live reference and local site side-by-side at:
- [ ] **Desktop:** `1440 × 900`
- [ ] **Laptop:** `1280 × 800`
- [ ] **Tablet:** `768 × 1024`
- [ ] **Mobile:** `390 × 844`

---

## 2. Visual Comparison Checklist (All Viewports)

- [ ] **Blueprint Preloader (`/` fresh load):** Dual `96px`/`24px` blueprint grid, hatched wireframe boxes (`BANNER`, `AVATAR`, `TITLE`, `NAV`, `BTN`, `COPY`), pixel width `.pl-dim` measurement chips, ghost text swap at 90%, `350ms` hold, `1.05s` top-to-bottom clip-path wipe + glowing `.pl-edge` (~5.2s total). Verify scroll unlocks cleanly afterward.
- [ ] **Reduced Motion (`prefers-reduced-motion: reduce`):** Reload `/` and confirm Blueprint Preloader skips immediately, theme toggle switches without circle wipe, Hero role ticker stays static, and 404 renders static neon digits + cables.
- [ ] **Theme Toggle & Persistence:** Toggle Dark (`#0a0a0a`) ↔ Light (`#fcfcfb`) from Navbar button; verify circular View-Transition radiates from button center; reload page and confirm zero FOUC and persisted theme across all routes.
- [ ] **Header / Navbar Morph:** Scroll past `10px` on desktop/laptop and confirm smooth transition to floating `763px` bar; check directional hover underlines; test `< 640px` mobile drawer open/navigate/Escape close.
- [ ] **Hero Composition (`1440×900` & `1280×800`):** Compare `/social-banner.gif` crop, `80×80` avatar CRT scanline + rotate button + click image toggle, `text-glitch` chromatic shadow in dark & light modes, `3.2s` rotating roles, live view count, `"⌘K"` button, and exact positions of:
  - Blue 3D `MemoryFolder` (`left-[4%] bottom-[-290%]`)
  - Verlet `"HIRE ME"` hanging neon sign (`xl:block`, pointer repel & letter flicker)
  - 4 `FloatingBubble` widgets (`top-[30%]`, `top-[560%]`, `top-[700%]`, `top-[1060%]`)
- [ ] **Home Sections (`/`):** Compare `760px` dashed rails, diagonal `.bg-stripes` section bands + `3px` corner dots, About + Developer Snapshot, Contact 5-link strip (`2-col` mobile → `5-col` desktop), Projects cards + viewfinder hover (`REC` / `ISO 400`) + detail modal, Experience, Tech Stack 7 tabs + 37 Iconify icons, GitHub Activity heatmap (`min-w-[640px]` horizontal scroll on mobile, no page-level overflow), `xl:` hover-expanding `"On this page"` side rail, and 4-band Footer (mouse-trail thumbprint stamper, `6s` quote carousel, live IST clock).
- [ ] **Bottom Blur:** Confirm fixed bottom blur vignette appears on standard routes (`130px` desktop / `110px` mobile) and hides on `/experiments/*`.

---

## 3. Route-by-Route Interactive Verification

| Route | URL to Open | Checks to Perform | Status |
|---|---|---|---|
| Home | `/` | Preloader, Hero avatar toggle, Memory Folder hover/open/close, HIRE ME rope, 4 bubbles, Project filter + modal, 7 Tech Stack tabs, GitHub heatmap, `xl:` Side Rail, Footer thumbprint trail & quotes | `NOT VERIFIED` |
| Command Palette | Any core route (`Cmd+K` / `Ctrl+K`) | Opens via shortcut & Navbar button; ArrowUp/Down/Enter/Escape; backdrop close; `"Copy Email Address"` (`1s` `"Copied!"`); `"View UnitedAir AI"` routes to `/projects?search=UnitedAir%20AI` | `NOT VERIFIED` |
| Projects | `/projects` & `/projects?search=SigmaGPT` | Pre-filled search from URL, live typing updates `?search=`, Clear (`X`) removes `?search=`, category filters, modal open/Escape/focus restore, browser Back/Forward | `NOT VERIFIED` |
| Certifications | `/certifications` | 4 certifications (`AWS`, `MongoDB`, `Oracle`, `Anthropic`), 3 education cards, `--accent`/`--line-active` hover contrast in dark & light themes | `NOT VERIFIED` |
| Experience | `/experience` | Infosys entry + detailed inline Certifications (`View Details ↗` → `/certifications`) + inline Education | `NOT VERIFIED` |
| Contact | `/contact` | Copy email (`2s` check), 5 social pills hover & keyboard-focus preview cards, LiveClock, empty/invalid form validation alert, valid submit (`4s` preview banner + reset) | `NOT VERIFIED` |
| Writing | `/writing` | Editorial hero, `"Articles Coming Soon"` card, disabled `"Medium Profile"` button (no broken link), Network tab confirms lazy `WritingPage-*.js` loads on demand | `NOT VERIFIED` |
| Experiments Index | `/experiments` | 3 rows (`Memory Box`, `Vending Machine`, `404`), hover glow & thumbnail zoom, links navigate properly | `NOT VERIFIED` |
| Memory Box | `/experiments/memory-box` | Full `100dvh` no-chrome view, 11 photos blur-in, Network tab confirms **0 MP3s preloaded on mount**, drag/click/Enter plays paired MP3 on demand, play/pause/eject, rename (`✎`), attach audio (`🎵`), delete (`✕`), `← Experiments` cleans up audio | `NOT VERIFIED` |
| Vending Machine | `/experiments/vending-machine` | Isometric SVG crispness in dark & light themes, coin drag/click (`c`/`Space`), keypad (`1–9`), motor dispense + gravity bounces, tray pickup (`t`), auto-restock after all 9 vended, `"sound on"`/`"sound off"` WebAudio toggle, zero autoplay on mount | `NOT VERIFIED` |
| Physics 404 | `/experiments/404` & `/any-unknown-path` | Network tab confirms `NotFoundPage-*.js` & `vendor-matter-*.js` load **only here**; drag/throw `4` `0` `4` digits; cables & frame swing; resize keeps digits inside cabinet; neon flicker; `Home` & `← Experiments` links work cleanly | `NOT VERIFIED` |

---

## 4. Console & Network Checks (Per Route)
- [ ] Zero uncaught runtime errors or React warnings in DevTools Console.
- [ ] Zero `404` local asset requests (`/assets/...`).
- [ ] On `/`, confirm `vendor-matter-*.js` and `VendingMachinePage-*.js` are **NOT** requested in the Network tab.
- [ ] On `/`, confirm zero `.mp3` requests fire until a Memory Box photo is explicitly played.
- [ ] Check `document.documentElement.scrollWidth <= window.innerWidth` at `390×844` and `768×1024` on every route.
