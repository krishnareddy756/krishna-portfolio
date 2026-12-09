# Asset Inventory — Krishna Portfolio

**Source of Truth:** https://portfolio-six-swart-86.vercel.app/  
**Verification Method:** Live `HTTP HEAD` inspection (`curl.exe -sI`) on 2026-12-09.  
**Download Status:** Audited and verified; scheduled for local migration into `public/assets/` in **Stage 0** upon user approval of Phase 2 (specifically confirming inclusion of the 11 audio clips under "where permitted").

---

## 1. Summary Totals

| Asset Category | Count | Verified Status | Total Size | Target Local Directory |
|---|---:|---|---:|---|
| Profile & Banner Images/GIF | 3 | `200 OK` (`image/webp`, `image/gif`) | 430,404 B (~420 KB) | `public/assets/profile/` |
| Project Preview Images | 2 | `200 OK` (`image/webp`) | 62,564 B (~61 KB) | `public/assets/projects/` |
| Experiment Thumbnails | 3 | `200 OK` (`image/webp`) | 144,656 B (~141 KB) | `public/assets/experiments/` |
| Memory Box Photos | 11 | `200 OK` (`image/webp`) | 1,609,826 B (~1.54 MB) | `public/assets/photos/` |
| Memory Box Audio Clips (MP3) | 11 | `200 OK` (`audio/mpeg`) | 12,111,199 B (~11.55 MB) | `public/assets/music/` |
| **Total Verified Static Media** | **30** | **All `200 OK`** | **14,358,649 B (~13.69 MB)** | **`public/assets/`** |
| Amiamie Self-Hosted Fonts | 9 declared | **Not served** (returns `index.html`, `1,145 B` `text/html`) | 0 B | **Do not copy** (omit broken `@font-face`) |
| Google Fonts (Webfonts) | 4 families | Served by Google Fonts CDN | External `<link>` | Loaded via `index.html` |
| UI & Skill Icons | 26 Lucide + 5 inline brand SVGs + 37 Iconify | Bundled (`lucide-react` / inline) + Iconify API | — | `lucide-react`, `BrandIcons.tsx`, `@iconify/react` |
| CSS Patterns & Procedural Graphics | 6 patterns + 3 Canvas/SVG engines | Pure CSS / SVG / Canvas | 0 B external | `src/styles/*.css` & components |

---

## 2. Profile & Banner Assets (`public/assets/profile/`)

| Live Path | HTTP Status | MIME Type | Exact Size | Target Local Path | Used In | Notes |
|---|---|---|---|---|---|---|
| `/profile.webp` | `200 OK` | `image/webp` | `118,134 B` | `public/assets/profile/profile.webp` | `index.html` favicon, Hero avatar (slot 0), 4 `FloatingBubble` widgets, Contact `SocialHoverCards` | Eager load (`loading="eager"`) |
| `/profile2.webp` | `200 OK` | `image/webp` | `118,134 B` | `public/assets/profile/profile2.webp` | Hero avatar switcher (slot 1) | Same byte size as `/profile.webp` on live deployment; keep distinct path so user can swap a second photo cleanly |
| `/social-banner.gif` | `200 OK` | `image/gif` | `194,136 B` | `public/assets/profile/social-banner.gif` | Hero Starry Night banner, Contact `SocialHoverCards` banner | Eager load in Hero, lazy load in hover cards |

---

## 3. Project Preview Images (`public/assets/projects/`)

| Live Path | HTTP Status | MIME Type | Exact Size | Target Local Path | Used In |
|---|---|---|---|---|---|
| `/project-images/voice-rag.webp` | `200 OK` | `image/webp` | `22,494 B` | `public/assets/projects/voice-rag.webp` | `UnitedAir AI` card preview & modal hero (`16:7`) |
| `/project-images/linkshub.webp` | `200 OK` | `image/webp` | `40,070 B` | `public/assets/projects/linkshub.webp` | `SigmaGPT` card preview & modal hero (`16:7`) |

---

## 4. Experiment Thumbnails (`public/assets/experiments/`)

| Live Path | HTTP Status | MIME Type | Exact Size | Target Local Path | Used In |
|---|---|---|---|---|---|
| `/assets/experiments/memory-box.webp` | `200 OK` | `image/webp` | `105,132 B` | `public/assets/experiments/memory-box.webp` | `/experiments` index row (`52×52` / `sm:56×56`) |
| `/assets/experiments/vending-machine.webp` | `200 OK` | `image/webp` | `25,580 B` | `public/assets/experiments/vending-machine.webp` | `/experiments` index row |
| `/assets/experiments/404.webp` | `200 OK` | `image/webp` | `13,944 B` | `public/assets/experiments/404.webp` | `/experiments` index row |

---

## 5. Memory Box Photos (`public/assets/photos/`)

Used in `MemoryBoard` (both inside the Hero `MemoryFolder` modal and at `/experiments/memory-box`). Three (`photo4`, `photo2`, `photo5`) are also used as the 3 polaroid cards inside `MemoryFolder`.

| # | Caption | Live Path | MIME Type | Exact Size | Target Local Path | Folder Polaroid? |
|---|---|---|---|---:|---|---|
| 1 | `heaven` | `/assets/photos/photo2.webp` | `image/webp` | `292,906 B` | `public/assets/photos/photo2.webp` | Yes (`"good days"`, `AUG 24`) |
| 2 | `mountains` | `/assets/photos/photo3.webp` | `image/webp` | `73,630 B` | `public/assets/photos/photo3.webp` | — |
| 3 | `alter ego` | `/assets/photos/photo4.webp` | `image/webp` | `40,370 B` | `public/assets/photos/photo4.webp` | Yes (`"summer"`, `JUN 24`) |
| 4 | `divine` | `/assets/photos/photo5.webp` | `image/webp` | `207,066 B` | `public/assets/photos/photo5.webp` | Yes (`"memories"`, `DEC 24`) |
| 5 | `still there` | `/assets/photos/photo6.webp` | `image/webp` | `136,952 B` | `public/assets/photos/photo6.webp` | — |
| 6 | `sunset` | `/assets/photos/photo8.webp` | `image/webp` | `71,426 B` | `public/assets/photos/photo8.webp` | — |
| 7 | `notes & harmony` | `/assets/photos/photo10.webp` | `image/webp` | `84,240 B` | `public/assets/photos/photo10.webp` | — |
| 8 | `In love` | `/assets/photos/photo12.webp` | `image/webp` | `223,936 B` | `public/assets/photos/photo12.webp` | — |
| 9 | `Yes sir` | `/assets/photos/photo13.webp` | `image/webp` | `112,672 B` | `public/assets/photos/photo13.webp` | — |
| 10 | `UNO` | `/assets/photos/photo14.webp` | `image/webp` | `103,562 B` | `public/assets/photos/photo14.webp` | — |
| 11 | `SPIDERMAN` | `/assets/photos/photo15.webp` | `image/webp` | `263,066 B` | `public/assets/photos/photo15.webp` | — |

---

## 6. Memory Box Audio Clips (`public/assets/music/`)

> **Permissions / Reuse Note:** All 11 MP3 tracks are verified `200 OK` on the owner's live portfolio (`~11.55 MB` total). Because filenames correspond to commercial songs (e.g., `billieJean.mp3`, `blindingLights.mp3`, `nightchanges.mp3`, `getLucky.mp3`), confirm during approval whether you want all 11 MP3 files copied locally into `public/assets/music/` as-is (for full offline parity with your live site) or left unbundled/user-attachable via the built-in `🎵` file-upload button.

| # | Paired Photo | Live Path | MIME Type | Exact Size | Target Local Path |
|---|---|---|---|---:|---|
| 1 | `heaven` (`photo2`) | `/assets/music/mcsher.mp3` | `audio/mpeg` | `1,730,738 B` | `public/assets/music/mcsher.mp3` |
| 2 | `mountains` (`photo3`) | `/assets/music/mountains.mp3` | `audio/mpeg` | `582,153 B` | `public/assets/music/mountains.mp3` |
| 3 | `alter ego` (`photo4`) | `/assets/music/billieJean.mp3` | `audio/mpeg` | `516,143 B` | `public/assets/music/billieJean.mp3` |
| 4 | `divine` (`photo5`) | `/assets/music/raghunath.mp3` | `audio/mpeg` | `302,463 B` | `public/assets/music/raghunath.mp3` |
| 5 | `still there` (`photo6`) | `/assets/music/blindingLights.mp3` | `audio/mpeg` | `663,513 B` | `public/assets/music/blindingLights.mp3` |
| 6 | `sunset` (`photo8`) | `/assets/music/nightchanges.mp3` | `audio/mpeg` | `611,777 B` | `public/assets/music/nightchanges.mp3` |
| 7 | `notes & harmony` (`photo10`) | `/assets/music/loveme.mp3` | `audio/mpeg` | `2,896,974 B` | `public/assets/music/loveme.mp3` |
| 8 | `In love` (`photo12`) | `/assets/music/dtmf.mp3` | `audio/mpeg` | `511,943 B` | `public/assets/music/dtmf.mp3` |
| 9 | `Yes sir` (`photo13`) | `/assets/music/football.mp3` | `audio/mpeg` | `3,178,089 B` | `public/assets/music/football.mp3` |
| 10 | `UNO` (`photo14`) | `/assets/music/getLucky.mp3` | `audio/mpeg` | `600,874 B` | `public/assets/music/getLucky.mp3` |
| 11 | `SPIDERMAN` (`photo15`) | `/assets/music/spiderMan.mp3` | `audio/mpeg` | `516,532 B` | `public/assets/music/spiderMan.mp3` |

---

## 7. Fonts & Typography Inventory

| Font Family | Source | Weights / Styles | Live Status | Recreation Strategy |
|---|---|---|---|---|
| **Instrument Serif** | Google Fonts (`index.html`) | `400` normal & italic | Active | Load via Google Fonts `<link>` with `preconnect` |
| **Inter** | Google Fonts (`index.html`) | `300, 400, 500, 600, 700` | Active (actual body font) | Load via Google Fonts `<link>` with `preconnect` |
| **JetBrains Mono** | Google Fonts (`index.html`) | `400, 500, 600` | Active | Load via Google Fonts `<link>` with `preconnect` |
| **Space Grotesk** | Google Fonts (Memory Board) | `400, 500, 600` | Active (via CSS `@import`) | Move to non-blocking `<link>` in `index.html` alongside other Google Fonts |
| **Amiamie / Amiamie-Round** | `@font-face` `/fonts/amiamie/{otf,ttf}/*.{otf,ttf}` | 9 styles declared | **Unserved** (`200 text/html` SPA fallback) | Omit broken `@font-face` rules so zero dead font fetches occur; map `--font-sans` cleanly to `"Inter", system-ui, sans-serif` (and rounded geometric sans fallback for neon signs if needed) |

---

## 8. Icons, Illustrations & Procedural / CSS Assets

1. **Lucide React (`lucide-react@^0.475.0` — 26 icons bundled locally):**
   `ArrowRight`, `ArrowUpRight`, `Award`, `BookOpen`, `Briefcase`, `BriefcaseBusiness`, `Calendar`, `Check`, `CircleCheck`, `Compass`, `Copy`, `ExternalLink`, `Eye`, `FileText`, `Fingerprint`, `FolderKanban`, `GitMerge`, `Github`, `Globe`, `GraduationCap`, `Mail`, `MapPin`, `Menu`, `Moon`, `RotateCw`, `Search`, `Send`, `Sun`, `Terminal`, `User`, `Wrench`, `X`.
2. **Inline Brand SVGs (`src/components/icons/BrandIcons.tsx` — zero network requests):**
   GitHub mark, LinkedIn mark, LeetCode mark, Medium mark, Verified Checkmark badge, Memory Folder 3D flap SVG path + inner-shadow filter (`filter0_i_171_13`), Polaroid image-frame icon.
3. **Iconify (`@iconify/react` — 37 Tech Stack icons + 7 tab icons):**
   Matches the live site's exact icon map (`logos:*`, `simple-icons:*`, `lucide:*`, `octicon:copilot-16`) with `lucide:code-2` / `lucide:layers` fallbacks.
4. **Procedural / CSS Textures & Animation Assets (zero external files):**
   - `.bg-stripes`: `repeating-linear-gradient(315deg, var(--stripe) 0, var(--stripe) 1px, transparent 1px, transparent 7px)`
   - Blueprint Preloader dual grid: `96×96px` (7%) + `24×24px` (3.5%) linear gradients + `135deg` hatched fills + SVG diagonal `X` cross
   - Hero Banner dual overlays: `0deg` horizontal 5px scanlines + `90deg` vertical 28px grid lines
   - Hero Avatar CRT scanline: `linear-gradient(#12101000 50%, #00000040 50%)` (`100% 4px`) + sweeping `h-1 bg-white/20` bar
   - Polaroid micro-grain dot texture: `radial-gradient(circle, #000 0.6px, transparent 0.7px)` (`4px 4px`)
   - `.bottom-blur` gradient mask vignette
   - Vending Machine isometric `440×700` SVG + 9 procedural WebAudio synthesizer voices (zero audio files)
   - Canvas Verlet ropes (`HireMeNeon`, `MemoryBoard`, `Physics404`) + Matter.js rigid bodies (`Physics404`)
