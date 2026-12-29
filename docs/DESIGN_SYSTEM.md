# Design System — ShreyanshTripathi.me

All tokens defined here map directly to CSS custom properties and Tailwind CSS v4 `@theme inline` directives in `src/app/globals.css`.

---

## 1. Color System

### Core Palette (Archival Paper & Carbon Ink)

| Token          | CSS Variable             | Value                  | Usage                                            | Contrast vs Canvas (`#F6F3EC`) |
| :------------- | :----------------------- | :--------------------- | :----------------------------------------------- | :----------------------------- |
| Paper Canvas   | `--color-paper`          | `#F6F3EC`              | Primary page background                          | —                              |
| Paper Subtle   | `--color-paper-subtle`   | `#ECE7DC`              | Inset panels, drafting bands, table headers      | —                              |
| Paper Elevated | `--color-paper-elevated` | `#FBF9F4`              | Crisp framed dossier surfaces, form inputs       | —                              |
| Ink Primary    | `--color-ink`            | `#141412`              | Primary headings, body text, dark contrast bands | **16.5:1** (AAA)               |
| Ink Secondary  | `--color-ink-muted`      | `#52504A`              | Long-form supporting prose                       | **7.1:1** (AAA)                |
| Ink Subtle     | `--color-ink-subtle`     | `#66635B`              | Monospace metadata, captions, index labels       | **5.2:1** (AA)                 |
| Hairline Rule  | `--color-rule`           | `rgb(20 20 18 / 0.14)` | Section dividers, table rows, grid guides        | Decorative                     |
| Strong Rule    | `--color-rule-strong`    | `rgb(20 20 18 / 0.85)` | Active folder tabs, dossier borders, buttons     | Graphic                        |

### Accent Palette (Restrained Highlighter System)

| Token              | CSS Variable                | Value                     | Pairing Rule                                                                               |
| :----------------- | :-------------------------- | :------------------------ | :----------------------------------------------------------------------------------------- |
| Highlighter Lime   | `--color-accent`            | `#DDF247`                 | **Always** pair with `#141412` ink text (**> 13:1**). Never use as body text on `#F6F3EC`. |
| Highlighter Hover  | `--color-accent-hover`      | `#CBE030`                 | Active/hover state for chartreuse surfaces.                                                |
| Sticky Butter      | `--color-note`              | `#F4E48E`                 | Max 1–2 margin note slips per viewport, paired with `#141412`.                             |
| Dark Surface Text  | `--color-paper`             | `#F6F3EC`                 | Primary copy on `#141412` contrast bands.                                                  |
| Dark Surface Muted | `--color-ink-on-dark-muted` | `#B8B3A7`                 | Secondary copy on `#141412` (**8.9:1**).                                                   |
| Dark Hairline      | `--color-rule-dark`         | `rgb(246 243 236 / 0.16)` | Dividers inside dark Experience/Footer bands.                                              |

### Semantic Status Tokens (Forms & Case Studies Only)

| Token             | CSS Variable           | Value     | Usage                                     |
| :---------------- | :--------------------- | :-------- | :---------------------------------------- |
| Success           | `--color-status-ok`    | `#2F5E41` | Form submitted, verified status           |
| Warning / Pending | `--color-status-warn`  | `#8A5A12` | Unverified flag notes, in-progress states |
| Error             | `--color-status-error` | `#A83226` | Form validation errors, failure states    |
| Info              | `--color-status-info`  | `#2C4A63` | Technical reference callouts              |

---

## 2. Typography System

Loaded via `next/font/google` in `src/app/layout.tsx` with `display: "swap"` and attached as CSS variables on `<html>`:

| Role           | Font Family             | CSS Variable            | Weights               | Usage                                                                       |
| :------------- | :---------------------- | :---------------------- | :-------------------- | :-------------------------------------------------------------------------- |
| Display        | **Bricolage Grotesque** | `--font-bricolage`      | Variable (`400..800`) | Hero display title, section headers, oversized index numbers, project names |
| Body / UI      | **IBM Plex Sans**       | `--font-ibm-plex-sans`  | `400`, `500`, `600`   | Editorial prose, case studies, navigation, buttons, form controls           |
| Technical Mono | **JetBrains Mono**      | `--font-jetbrains-mono` | `400`, `500`          | `[01]` indices, dates, stack metadata, spec rows, route labels              |
| Margin Note    | **Caveat**              | `--font-caveat`         | `500`, `600`          | Sparing handwritten annotations (short phrases, SVG arrow labels)           |

### Fluid Type Scale

| Level             | Size (`clamp`)                     | Line Height | Tracking   | Family / Weight        |
| :---------------- | :--------------------------------- | :---------- | :--------- | :--------------------- |
| `hero-display`    | `clamp(3rem, 8.2vw, 7.25rem)`      | `0.94`      | `-0.04em`  | Display / `700`        |
| `section-display` | `clamp(2.25rem, 4.8vw, 4.25rem)`   | `0.98`      | `-0.03em`  | Display / `650`        |
| `project-title`   | `clamp(1.75rem, 3.2vw, 2.75rem)`   | `1.04`      | `-0.025em` | Display / `600`        |
| `lead`            | `clamp(1.125rem, 1.5vw, 1.375rem)` | `1.5`       | `-0.01em`  | Sans / `400`           |
| `body`            | `1rem` (`16px`)                    | `1.65`      | `0`        | Sans / `400`           |
| `body-sm`         | `0.875rem` (`14px`)                | `1.55`      | `0`        | Sans / `400`           |
| `meta`            | `0.75rem` (`12px`)                 | `1.4`       | `0.06em`   | Mono / `500` uppercase |
| `annotation`      | `clamp(1.125rem, 1.4vw, 1.375rem)` | `1.2`       | `0.01em`   | Caveat / `500`         |

**Reading measure:** Cap long-form prose at `62ch`–`68ch` (`max-w-[65ch]`). Always use `tabular-nums` for dates, section indices, and tabular metrics.

---

## 3. Spacing, Layout & Grid

- **Base unit:** `4px` (Tailwind default spacing scale).
- **Container:** `max-w-[1360px]` centered, responsive horizontal padding:
  - Mobile (`< 640px`): `20px` (`px-5`)
  - Tablet (`640px–1023px`): `32px` (`sm:px-8`)
  - Desktop (`>= 1024px`): `48px` (`lg:px-12`)
- **Grid:** 12-column CSS Grid on desktop (`gap-x-6 lg:gap-x-8`), collapsing cleanly to 6-column on tablet and single-column flow on mobile.
- **Section vertical rhythm:** `clamp(4.5rem, 9vw, 8.5rem)` top/bottom padding between homepage bands, punctuated by crisp `1px` full-width horizontal rules.
- **Header height:** `64px` (`h-16`) sticky minimal editorial bar with subtle ivory backing and bottom hairline border.

### Breakpoints (Tailwind v4 defaults)

| Token | Width       | Target Layout                                           |
| :---- | :---------- | :------------------------------------------------------ |
| Base  | `0px–639px` | Single-column editorial flow, stacked folder dossiers   |
| `sm`  | `640px`     | Two-column metadata strips, expanded type               |
| `md`  | `768px`     | 6-column asymmetric splits                              |
| `lg`  | `1024px`    | Full 12-column editorial monograph grid, sticky indices |
| `xl`  | `1280px`    | Wide asymmetric margins, full annotation placement      |
| `2xl` | `1536px`    | Max-width container anchored with quiet paper margins   |

---

## 4. Borders, Radius & Elevation

- **Philosophy:** Architectural flatness. Depth comes from **contrast, borders, overlap of folder tabs, and whitespace** — not drop shadows.
- **Radius scale:**
  - `--radius-none`: `0px` (dossier bodies, hairline tables, section dividers)
  - `--radius-xs`: `2px` (folder tabs, inline highlighter tags, inputs)
  - `--radius-sm`: `4px` (secondary frames, image crops)
  - `--radius-pill`: `9999px` (reserved for primary header/hero CTA pills and tiny status dots only)
- **Offset hard edge (sparingly):** Optional `3px 3px 0 #141412` on interactive dossier buttons or featured sticky notes only — zero blurry CSS box shadows (`shadow-xl` banned).

---

## 5. Drafting Surface Utilities

Defined in `src/app/globals.css`:

- `.bg-paper-grid`: Subtle `48px × 48px` drafting grid using `1px` lines of `rgb(20 20 18 / 0.045)` — intended for the Hero band and subtle structural strips.
- `.bg-ruled-paper`: Horizontal ruled line texture (`32px` cadence at `rgb(20 20 18 / 0.05)`) — subtle editorial reference for About / Beyond Engineering notes.
- `.highlighter-mark`: Inline chartreuse underline/swipe (`linear-gradient` anchored cleanly behind lower 38% of word height) with crisp contrast.
- `.editorial-rule`: `1px solid var(--color-rule)` divider helper.
- `.folder-tab`: Sharp upper-left tab treatment for Selected Work dossiers (`clip-path` / top border alignment).

---

## 6. Motion Principles

- **Engines:**
  - **GSAP + ScrollTrigger** (Prompt 4): Scroll-linked reveals, editorial rule-drawing (`scaleX`), dossier entrance choreography, pinned narrative moments where purposeful.
  - **Motion (`motion/react`)** (Prompt 3/4): Micro-interactions, route/filter transitions, drawer/modal presence, hover state physics.
- **Easing tokens:**
  - Primary editorial ease: `[0.22, 1, 0.36, 1]` (`--ease-editorial`) — confident deceleration, zero bouncy overshoot.
  - Micro-interaction ease: `[0.2, 0, 0, 1]` (`--ease-snappy`), duration `150–220ms`.
  - Section reveal duration: `550–750ms`, staggered `55–80ms`.
- **Performance rules:**
  - Animate only GPU-composited properties (`transform`, `opacity`, `clip-path`).
  - Never animate `width`, `height`, `top`, `left`, `margin`, or `filter: blur(...)`.
  - Respect `prefers-reduced-motion: reduce` globally via CSS `@media` rule AND Motion/GSAP checks (`useReducedMotion()` / `gsap.matchMedia()`).

---

## 7. Component Styling Conventions

- **Primary Button:** Carbon ink background (`#141412`), ivory text (`#F6F3EC`), sharp `2px` or pill radius, trailing diagonal/right arrow icon (`lucide-react`), hover shifts to `#DDF247` background with `#141412` ink and `1px` dark border.
- **Secondary Button:** Transparent ground, `1px solid rgb(20 20 18 / 0.85)`, `#141412` ink, hover fills subtle `#ECE7DC`.
- **Text Action Link:** Underlined editorial link with `1px` rule offset `4px` and subtle hover arrow translation (`translate-x-1`).
- **Focus Ring:** High-visibility `2px solid #141412` with `2px` offset (and `#DDF247` on dark bands) on `:focus-visible`.
- **Inputs (Prompt 5 Contact Form):** Flat archival `#FBF9F4` background, bottom-only or crisp `1px` hairline border, sharp `2px` radius, monospace labels, accessible inline error text in `--color-status-error`.
- **Icons:** `lucide-react` at consistent `16px–20px` size and `1.75` stroke weight. Hand-drawn editorial marks (arrows, asterisks, underline strokes) are small inline custom SVGs (`currentColor`, `aria-hidden="true"`).
