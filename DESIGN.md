# Design System: X/站早报归档 (Daily Bilingual Briefing)

> **Product Scope & Information Architecture**
> A daily curated public briefing archive tracking 26 fixed engineering and AI sources: 16 X accounts (`mattpocockuk`, `antigravity`, `addyosmani`, `sermakarevich`, `poteto`, `simonw`, `theo`, `mitsuhiko`, `HamelHusain`, `dexhorthy`, `UberEng`, `ShopifyEng`, `AirbnbEng`, `Meta_Engineers`, `ClaudeDevs`, `GergelyOrosz`) and 10 sites (`philschmid`, `macanderson`, `maclulich`, `netflixtechblog`, `anthropic`, `stripe`, `github`, `linear`, `leaddev`, `martinfowler`).
> - **Daily Home & Issue Feed** (`/` and `/d/YYYY-MM-DD`): Scannable daily digest grouped by theme, showing Chinese-first bilingual excerpts, concise takeaway bullets, and source filters.
> - **Interleaved Bilingual Full-Text Reader** (`/d/YYYY-MM-DD/<slug>`): Mobile-first full-text reading stream structured strictly as **one Chinese paragraph followed immediately by its paired English original**, plus deduplicated code blocks and inline media.
> - **26-Source Directory & Stream** (`/sources` and `/sources/:id`): Cross-day archive per source with reverse-chronological filtering.

---

## 1. Visual Theme & Atmosphere

- **Density:**
  - *Feed & Source Index:* **Airy Editorial (4.5 / 10)** — Apple-like whitespace around the independent 「今天应该关注什么」 block, masthead, and hairline-divided entries; today's updates stay above the fold without crowding a 375px phone viewport.
  - *Bilingual Full-Text Reader:* **Calm Editorial Airy (4 / 10)** — generous vertical breathing room between bilingual paragraph pairs so alternating Chinese and English lines read effortlessly during a morning commute or late-night review.
- **Variance:** **Offset Asymmetric (5.5 / 10)** — asymmetric desktop editorial grid with a sticky archive rail and left-aligned masthead, collapsing cleanly into a single-column reading stream on mobile.
- **Motion:** **Fluid Restrained (4.5 / 10)** — lightweight spring-physics transitions (`220ms–320ms`) and quiet status pulses that never block or delay rapid news scanning.

**Atmosphere Description:**
A warm Japanese-Swiss newsprint monograph reimagined as a high-legibility mobile developer reader. Pages open onto warm archival paper rather than harsh sterile white or stark void black. Hierarchy relies on hairline editorial rules, deliberate typographic contrast between Chinese primary prose and muted English originals, and one restrained mineral accent — stripping away chrome boxes so the daily dispatches stay effortless to read on a phone screen.

---

## 2. Color Palette & Roles

A single unified **Warm Stone Neutral** family across both Light and Dark themes. Warm and cool grays are never mixed, and pure black (`#000000`) is strictly forbidden.

### Light Mode (Default — Editorial Newsprint)
- **Warm Newsprint Canvas (`#F6F4EF`)** — Primary page background surface across all routes.
- **Elevated Paper Surface (`#FCFBF8`)** — Sticky top reading bar, active popover sheets, and subtle raised controls.
- **Subtle Tinted Surface (`#ECE8DF`)** — Code block containers, excerpt wells, pill hover states, and structural inset bands.
- **Deep Charcoal Ink (`#1A1816`)** — Primary headlines, Chinese primary reading stream, and active navigation labels.
- **Warm Slate Ink (`#5C574F`)** — Companion English original lines in bilingual pairs, structured summary bullets, and secondary descriptions.
- **Muted Graphite (`#857F75`)** — Publication dates, source handles, item counts, image captions, and copyright notices.
- **Hairline Rule (`#E2DDD3`)** — `1px` editorial section dividers, entry separators, and quiet image borders.

### Dark Mode (Night Mobile Reading — OLED-Safe Warm Charcoal)
- **Warm Obsidian Canvas (`#141311`)** — Primary dark background surface (warm charcoal, never `#000000`).
- **Elevated Charcoal Surface (`#1E1C19`)** — Sticky reading toolbar, fenced code block surfaces, and elevated overlays.
- **Subtle Slate Wash (`#25221E`)** — Excerpt backgrounds and secondary control hover fills.
- **Chalk Ink (`#F0EDE6`)** — Primary headlines and Chinese reading stream at comfortable low-glare contrast.
- **Ash Ink (`#A8A298`)** — Companion English original lines and summary copy.
- **Dim Stone (`#787268`)** — Dates, source slugs, captions, and archival footnotes.
- **Charcoal Rule (`#2C2925`)** — `1px` structural dividers and container hairlines.

### Single Accent Color (Max 1 Accent, Saturation < 80%)
- **Mineral Teal (`#1E6B63`)** *(HSL 174° / 56% / 27%)* — Sole accent in Light Mode for primary CTAs (`阅读双语全文`), active filter borders, reading progress bar, focus rings, and text links.
- **Mineral Mist (`#E3EFEC`)** — Light-mode soft accent wash for active filter pills and subtle excerpt left-bar tinting.
- **Soft Mineral Teal (`#5BB5AA`)** *(HSL 173° / 38% / 53%)* — Dark-mode adaptation of the same accent hue for links, active states, and progress indicator.
- **Deep Pine Tint (`#1A3330`)** — Dark-mode soft accent fill for active pills and highlighted states.

### Semantic Error State (Non-Accent)
- **Muted Rust (`#9E4735` light / `#E08976` dark)** — Reserved exclusively for inline error messages and missing-content alerts.

---

## 3. Typography Rules

### Font Stacks
- **System-first (no webfonts):** Pages use the device UI stack so first paint is not blocked by Google Fonts. Latin UI matches SF / Segoe / Roboto; Chinese matches PingFang SC / Hiragino / Noto Sans SC already on the device.
- **Masthead Display:** System sans with tight tracking (`-0.035em`), scaled via `clamp(1.7rem, 1.35rem + 1.4vw, 2.5rem)`. Weight `600`.
- **Article & Section Headlines:** `-apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Noto Sans SC", system-ui, sans-serif` — weight `600`, tracking `-0.03em`, `line-height: 1.32`. Hierarchy comes from size, weight, and ink contrast rather than webfonts or oversized headlines.
- **UI & Controls:** The same system sans — serif fonts are strictly banned in navigation links, filter pills, metadata rows, and buttons.
- **Monospace & Tabular Data:** `ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, monospace` with `font-variant-numeric: tabular-nums` for issue dates (`2026-12-06`), source slugs (`sermakarevich`), item counts, reading progress percentages, and fenced code blocks (`0.875rem` / `14px`, `line-height: 1.6`).

### Interleaved Bilingual Pair Typography (Core Signature: "一行中文一行英文")
Visual separation between the Chinese translation and the English original relies on deliberate weight, ink tone, and Gestalt spacing rather than boxes or horizontal borders between lines:
- **Chinese Line (Primary Stream, First):**
  - Stack: `-apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Noto Sans SC", system-ui, sans-serif`
  - Size: `clamp(1.0625rem, 1rem + 0.25vw, 1.125rem)` (`17px` mobile → `18px` desktop)
  - Weight: `400`, `line-height: 1.78`, `max-width: 62ch`
  - Color: `Deep Charcoal Ink (#1A1816)` in Light Mode / `Chalk Ink (#F0EDE6)` in Dark Mode.
- **English Line (Companion Original, Directly Beneath):**
  - Stack: `-apple-system, BlinkMacSystemFont, system-ui, sans-serif`
  - Size: `clamp(0.9375rem, 0.9rem + 0.18vw, 1rem)` (`15px` mobile → `16px` desktop)
  - Weight: `400`, `line-height: 1.62`, `max-width: 65ch`
  - Color: `Warm Slate Ink (#5C574F)` in Light Mode / `Ash Ink (#A8A298)` in Dark Mode.
- **Gestalt Pair Rhythm:**
  - **Intra-pair gap** (Chinese line → paired English original): tight `0.375rem` (`6px`) so the brain binds the two lines into one semantic unit.
  - **Inter-pair gap** (end of one pair → start of next pair): generous `1.5rem` (`24px`) vertical spacing with optional subtle `1px Hairline Rule` (`#E2DDD3` / `#2C2925`) above major section shifts. Never give intra-pair and inter-pair gaps equal spacing.

### Banned Fonts
`Inter`, `Times New Roman`, `Georgia`, `Garamond`, `Palatino`.

---

## 4. Component Stylings

### Editorial Masthead (Hero Zone)
- **Compact & Asymmetric:** Left-aligned editorial header — never centered, and never a full-height `100dvh` landing banner that pushes today's news below the fold on a phone.
- **Inline Visual Punctuation:** On desktop, pair the masthead title with an inline, type-height (`1.5rem` / `24px`), softly rounded (`999px`) status badge and small monochrome geometric publication mark sitting inline on the baseline; on mobile (`< 768px`), the inline badge stacks cleanly directly below the headline without overlap.
- **Restraint:** Edition date rendered in system monospace (`2026-12-06`), one-line scope descriptor, and at most **one** primary action (`阅读今日早报`). Zero "Scroll to explore" filler text or bouncing arrows.

### Daily Briefing Entries (Feed Items — Replacing Boxed Cards)
- **No Card-Inside-Card Boxing:** On mobile and desktop feeds, entries are separated by **`1px solid` top `Hairline Rule`** (`#E2DDD3` / `#2C2925`) and generous vertical padding (`1.5rem 0` mobile, `2rem 0` desktop) instead of rounded outer card borders.
- **Vertical Stack Order:**
  1. Single-line metadata in system monospace (`0.8125rem` / `13px`, `Muted Graphite`): source name · `YYYY-MM-DD`.
  2. Scannable Chinese item headline (`1.1875rem` / `19px`, weight `650`, `Deep Charcoal Ink`).
  3. **Bilingual Excerpt Block:** `2px` left border in `Mineral Teal` (`#1E6B63`), subtle `0.75rem 1rem` inset padding over soft `Subtle Tinted Surface` (`40%` opacity), showing Chinese excerpt first (`1rem` / `16px`) followed `0.375rem` below by English original excerpt (`0.875rem` / `14px`, `Warm Slate Ink`).
  4. **Takeaway Bullets:** Tight, clean bullet list (`0.9375rem` / `15px`, `line-height: 1.65`) summarizing verification scope and key points.
  5. **Action Row:** One primary pill CTA (`阅读双语全文`, `min-height: 44px`, `Mineral Teal` fill, `Elevated Paper Surface` label) paired with a quiet inline text link (`原文 ↗`, `min-height: 44px` tap box) and source link.

### Interleaved Bilingual Full-Text Reader (`/d/YYYY-MM-DD/<slug>`)
- **Sticky Translucent Top Bar:** `position: sticky; top: 0` with `backdrop-filter: blur(12px)`, `Elevated Paper Surface` at `88%` opacity, `1px` bottom `Hairline Rule`, and a **`2px` `Mineral Teal` reading progress line** anchored to its bottom edge. Contains:
  - Back button (`← 返回本期`, `min-height: 44px`, `min-width: 44px` tap target).
  - Compact segmented reading-mode toggle (`中英` default / `仅中` / `仅英`) with `44px` touch height and instant visibility switching without layout shift.
- **Default Reading Stream (Mobile & Desktop):** Interleaved Chinese-over-English pairs (`1fr` reading stream capped at `64ch` centered). Optional desktop-only (`>= 1024px`) `双栏对照` toggle if desired, never forced side-by-side on viewports `< 1024px`.
- **Deduplicated Fenced Code Blocks:** Code snippets render **once** as a shared technical block between pairs — never duplicated across both Chinese and English rows. Styled in system monospace (`0.875rem` / `14px`) inside `Subtle Tinted Surface` (`#ECE8DF` / `#1E1C19`), `0.75rem` (`12px`) corner radius, `1px Hairline Rule`, `1rem` padding, top mono label (`Code · Original`), and strict internal `overflow-x: auto` so wide lines scroll inside the code box without breaking mobile page width.
- **Inline Article Images:** `0.75rem` (`12px`) rounded frame, `1px Hairline Rule`, `width: 100%`, `height: auto`, `max-height: 460px`, `object-fit: contain` on `Subtle Tinted Surface`, followed by a `0.8125rem` (`13px`) copyright caption in `Muted Graphite`. Text never overlaps imagery.

### Buttons & Filter Pills
- **Primary Buttons:** Flat solid `Mineral Teal` (`#1E6B63`) fill, `Elevated Paper Surface` (`#FCFBF8`) text, `999px` pill radius, `0.625rem 1.25rem` padding (`min-height: 44px`), zero outer glow shadows. Tactile `:active` state shifts `transform: translateY(1px)`.
- **Source & Date Filter Pills:** `min-height: 40px–44px` tap target, `0.375rem 0.9rem` padding, `999px` radius, `1px` `Hairline Rule` border. Active state uses `Mineral Mist` (`#E3EFEC`) fill + `Mineral Teal` (`#1E6B63`) border and text (`Deep Pine Tint` + `Soft Mineral Teal` in Dark Mode). On mobile (`< 768px`), pills arrange in a **single horizontal scroll rail** (`overflow-x: auto`, `scrollbar-width: none`, subtle right-edge fade) so filters never wrap into a 6-row wall pushing articles off-screen.

### Inputs & Forms (Future Search / Filtering)
- Explicit label positioned above the field (`0.875rem`, weight `500`), optional muted helper text (`0.8125rem`), inline validation error below in `Muted Rust` (`#9E4735`), `1px Hairline Rule` border, `0.625rem` (`10px`) radius, `min-height: 44px`, and a clean `2px solid Mineral Teal` focus ring. Floating labels are banned.

### Loading States
- Layout-matched skeletal shimmer bars mirroring exact bilingual pair geometry: one full-width Chinese placeholder bar (`1.125rem` height) stacked `0.375rem` above a slightly shorter English placeholder bar (`0.9375rem` height, `82%` width) in `Subtle Tinted Surface`. Generic circular spinners are banned.

### Empty & Error States
- **Empty States:** Composed typographic block bounded by a `1px` dashed `Hairline Rule` (`1rem` radius, `2rem 1.5rem` padding) stating the factual status (e.g., matching the site rule: "缺期不造假；无新内容不发空刊" or "该筛选下暂无条目") paired with one clear recovery link (reset filter or jump to the latest valid issue).
- **Error States:** Clear inline notice using `Muted Rust` (`#9E4735` / `#E08976`) border-left accent and actionable recovery link to the canonical original URL.

---

## 5. Layout Principles & Responsive Rules

### Desktop Architecture (`>= 1024px`)
- **Container Containment:** Centered outer wrapper with `max-width: 1120px` and generous horizontal gutters (`1.75rem` mobile, `4.5rem` desktop).
- **Asymmetric 2-Column Editorial Grid (Feed & Date Issues):** Pure CSS Grid (`grid-template-columns: 240px minmax(0, 68ch); gap: 4.75rem; justify-content: space-between;`) — never Flexbox percentage or `calc()` hacks:
  - *Left Sticky Rail (`240px`):* Compact masthead context, primary mode switch (`按日期` / `按来源`), and reverse-chronological date archive list with item counts in system monospace.
  - *Main Editorial Stream (`minmax(0, 68ch)`):* Theme-grouped daily briefing items separated by hairline rules.
- **Focused Single-Column Reader (`/d/YYYY-MM-DD/<slug>`):** Centered `minmax(0, 64ch)` reading column on clean paper canvas, maximizing line-length comfort without sidebar clutter.
- **Source Directory (`/sources`):** Asymmetric 2-column grid (`grid-template-columns: repeat(2, minmax(0, 1fr))` on desktop, separated by `1px Hairline Rule` borders and `1.5rem` gap) — 3-column equal card grids are strictly banned.

### Mobile-First Collapse (`< 768px`)
- **Strict Single-Column Collapse:** Every multi-column grid (feed + sidebar, source directory, any desktop dual-column view) collapses strictly to `1fr` (`1rem` / `16px` horizontal viewport padding).
- **Zero Horizontal Page Overflow:** `overflow-x: clip` at the page shell; wide code blocks and filter pill rails scroll strictly within their own bounded containers.
- **Safe Viewport Height:** Page shells use `min-h-[100dvh]` — `h-screen` (`100vh`) is banned to prevent iOS Safari address-bar layout jumps.
- **Proportional Section Spacing:** Vertical section gaps scale smoothly via `clamp(2rem, 6vw, 4rem)`.
- **Touch Target Floor:** All interactive links, pills, back buttons, and toggles enforce a minimum `44px × 44px` touch target or expanded hit area on touch devices.

---

## 6. Motion & Interaction

- **Spring Physics Default:** `stiffness: 100, damping: 20` (CSS transition equivalent: `260ms cubic-bezier(0.22, 1, 0.36, 1)`). Linear easing is banned.
- **Staggered Orchestration:** Initial feed entries and bilingual pairs reveal with a subtle `35ms` stagger (`opacity: 0 → 1`, `translateY(8px → 0)`), capped after the first 6 visible items so deep archives appear instantaneously on scroll.
- **Perpetual Micro-Interactions:**
  - Status dots stay static (no infinite pulse) so the page does not keep painting after load.
  - Smooth horizontal `translateX` shimmer sweep (`1.6s` infinite) on skeletal loading pairs.
- **Hardware-Accelerated Performance:** Animate exclusively `transform` and `opacity` — never animate `top`, `left`, `width`, or `height`. Any subtle paper-grain texture must live on a fixed `pointer-events: none` pseudo-element at `<= 2%` opacity.
- **Reduced Motion Compliance:** Under `@media (prefers-reduced-motion: reduce)`, disable stagger animations and infinite pulse/shimmer loops cleanly.

---

## 7. Anti-Patterns (Banned)

### Visual & Typographic Bans
- **No emojis anywhere** in navigation, section headers, source badges, buttons, or empty states.
- **No `Inter` font**, no hosted webfonts (Geist / Noto from Google Fonts), and no generic system serifs (`Times New Roman`, `Georgia`, `Garamond`, `Palatino`).
- **No pure black (`#000000`)** anywhere in light or dark mode.
- **No AI purple/blue neon gradients**, no outer glow shadows, no glassmorphism rainbow borders, and no oversaturated accents (`saturation >= 80%`).
- **No gradient text** on headlines or masthead titles.
- **No custom mouse cursors** or scroll-hijacking scripts.
- **No overlapping elements** — text never sits over images or floats across adjacent content zones.

### Layout & Copy Bans
- **No 3-column equal card grids** (use asymmetric 2-column grids or hairline-divided streams).
- **No centered Hero banners** or bloated `100dvh` splash headers pushing today's news off-screen.
- **No filler UI text:** `"Scroll to explore"`, `"Swipe down"`, scroll arrow icons, or bouncing chevrons are banned.
- **No AI copywriting clichés:** `"Elevate"`, `"Seamless"`, `"Unleash"`, `"Next-Gen"`.
- **No `LABEL // YEAR` formatting** (e.g., `"BRIEFING // 2026"`).
- **No generic placeholder names** (`"John Doe"`, `"Acme"`, `"Nexus"`) and **no fabricated metrics or fake telemetry blocks** (never invent `"99.98% UPTIME"`, `"124ms AVG"`, `"18.5k READS"`, or `"BY THE NUMBERS"` cards — display only real archive counts or `[metric]` placeholders).
- **No broken Unsplash links** — use only local verified brief media or clean SVG marks.

### Bilingual Mobile Reader Bans
- **No side-by-side 2-column translation tables on mobile (`< 1024px`)** — narrow columns shred both Chinese and English line lengths.
- **No equal-tone, equal-size Chinese + English walls of text** — always anchor Chinese primary text in darker ink and larger size above muted, slightly tighter English original text.
- **No duplicated code blocks** rendered twice in both Chinese and English rows — deduplicate technical code blocks into a single shared `overflow-x: auto` container.
- **No nested boxed cards inside cards** on 375px screens — use `1px` hairline rules and crisp whitespace to preserve full horizontal reading width.
