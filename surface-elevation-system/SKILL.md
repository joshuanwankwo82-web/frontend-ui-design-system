---
name: surface-elevation-system
description: Architects and implements layered CSS surface and elevation systems using tonal dark-mode surface lift, hairline logical borders, overhead multi-layer shadows, alpha-contour drop-shadow(), concentric corner radii (max(0px, calc(outer - padding))), @supports-guarded backdrop-filter blurs, and media scrims across Light, Dark, and Forced-Colors modes. Use when styling card depth, z-index planes, nested rounded containers, sticky translucent bars, or transparent cutouts. Triggers on: "surface elevation", "z-index scale", "box-shadow", "drop-shadow", "concentric border-radius", "backdrop-filter", "glassmorphism". Do not use for base OKLCH color ramps (see color-token-system) or keyframe/drawer transitions (see transitions-micro-interactions).
license: MIT
compatibility: Modern browsers supporting CSS @layer, custom properties, box-shadow, filter: drop-shadow(), @supports, backdrop-filter, color-mix(), and forced-colors.
metadata:
  version: "2.0.0"
  author: "Senior Frontend Engineering"
  tags: [css, elevation, surfaces, shadows, border-radius, z-index, backdrop-filter, a11y]
  updated: "2026-12-03"
---

# CSS Surface & Elevation Engineering System

## Overview

Defines how interface planes stack, separate, and receive light along the z-axis—combining **subtle `1px` hairline borders, multi-layer directional shadows, concentric corner radii, compositor-safe `backdrop-filter` blurs, crisp `currentColor` icons, and zero-CLS media frames**.

Treat surface and elevation as **governed z-axis tokens and GPU compositor-aware styling**:
- Cards, tables, sticky bars, and popovers communicate unmistakable spatial depth without muddy single-layer shadows or arbitrary `z-index: 99999` wars.
- Dark mode relies on **tonal surface lightening + light-tinted `1px` hairlines** rather than invisible black shadows on black backgrounds.
- Hover elevation transitions run exclusively on the GPU compositor (`transform` + `::after` `opacity`), causing **zero per-frame `box-shadow` paint invalidation**.

---

## When to Use

Use this skill when:
- Defining `:root` depth, radius (`--radius-*`), z-index (`--z-*`), hairline border, and shadow (`--shadow-*`) tokens across Light, Dark, and Forced-Colors modes.
- Styling **cards, split panes, dense data tables, sticky translucent bars, dropdowns, drawers, or modal dialogs**.
- Fixing **pinched nested corners** inside padded cards, **rectangular shadow boxes** around transparent PNG/SVG cutouts, or **broken `backdrop-filter` blurs** caused by ancestor backdrop roots.
- Standardizing inline SVG UI icons (`16px–24px`) and responsive photography/video containers (`aspect-ratio`, `object-fit`, protective text scrims).

Do NOT use this skill when:
- Building perceptual primitive color ramps or status color trios -> [`../color-token-system/SKILL.md`](../color-token-system/SKILL.md).
- Designing fluid `clamp()` font scales or `@font-face` fallbacks -> [`../typography-system/SKILL.md`](../typography-system/SKILL.md).
- Structuring macro 12-column grids or `4px`/`8px` spacing primitives -> [`../grid-spacing-system/SKILL.md`](../grid-spacing-system/SKILL.md).
- Ordering typographic/CTA focal dominance -> [`../visual-hierarchy-system/SKILL.md`](../visual-hierarchy-system/SKILL.md).
- Wiring ARIA `tablist`, drawers, or route state -> [`../navigation-flows-system/SKILL.md`](../navigation-flows-system/SKILL.md).

---

## Verify With What the Project Has

Before introducing new surface tokens, inspect the repository:
1. Check existing CSS variables or Tailwind/CSS-Module theme configs for `--radius-*`, `--shadow-*`, `--z-*`, and `[data-theme="dark"]` selectors.
2. Audit ancestor wrappers (`<main>`, page transition containers, layout shells) for `opacity < 1`, `filter`, `clip-path`, or `will-change` before placing `backdrop-filter` descendants.

---

## Z-Axis Surface & Elevation Decision Matrix

| Level | Plane Role | Surface Token (Light / Dark) | Edge Definition | Shadow / Filter Token | Typical Radius & `--z-*` |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`-1`** | **Sunken Well** (code blocks, troughs, segmented track) | `--surface-sunken` (`#f1f5f9` / `#020617`) | `1px solid var(--border-hairline)` | `--shadow-flat` (`none`) | `--radius-sm` / `0` |
| **`0`** | **Base Canvas** (scrolling page background, dense tables) | `--surface-base` (`#f8fafc` / `#0b1120`) | Logical `border-inline-start` / `border-block-end` | `--shadow-flat` (`none`) | `0` / `--z-base: 0` |
| **`1`** | **Raised Card** (tiles, KPI panels, interactive cards) | `--surface-raised` (`#ffffff` / `#111827`) | `1px solid var(--border-hairline)` + dark top rim | `--shadow-raised` (contact + ambient) | `--radius-md` (`12px`) / `--z-raised: 10` |
| **`2`** | **Sticky / Frosted Bar** (app header, floating toolbar) | `--surface-overlay` (`82%` tint + `color-mix()`) | `1px solid var(--border-hairline)` | `backdrop-filter: blur(12px) saturate(140%)` | `0` or `--radius-md` / `--z-sticky: 100` |
| **`3`** | **Floating Overlay** (dropdowns, popovers, tooltips) | `--surface-floating` (`#ffffff` / `#1e293b`) | `1px solid var(--border-hairline)` + dark top rim | `--shadow-floating` (`4px` + `32px` layers) | `--radius-lg` (`16px`) / `--z-popover: 200` |
| **`4`** | **Modal / Sheet** (blocking `<dialog>`, side drawer) | `--surface-floating` (`#ffffff` / `#1e293b`) | `1px solid var(--border-hairline)` | `--shadow-modal` (`-8px` negative spread) | `--radius-lg`–`xl` / `--z-modal: 400` |
| **Cutout** | **Alpha Silhouette** (transparent PNG/WebP/SVG product) | `transparent` | None (`overflow: visible`) | `filter: drop-shadow(...)` | N/A (`object-fit: contain`) |

---

## Execution Protocol

### Step 1: Separate Dense Planes with Hairline Logical Borders & Dark-Mode Tonal Lift
See [`src/styles/tokens/surface-elevation-tokens.css`](src/styles/tokens/surface-elevation-tokens.css) (`25–106`) and [`src/styles/components/surfaces-and-cards.css`](src/styles/components/surfaces-and-cards.css) (`1–34`):
- Use `1px` low-alpha borders (`rgb(15 23 42 / 0.12)` in light mode; `rgb(248 250 252 / 0.12)` in dark mode) and logical properties (`border-inline-start`, `border-block-end`) so dense tables and split panes flip cleanly in RTL layouts without heavy shadows.
- **WCAG 2.2 SC 1.4.11 Boundary Rule**: Decorative card hairlines may sit below `3:1`, **but interactive form inputs, checkboxes, and standalone icon buttons without filled contrast MUST use `--border-control` (`>= 3:1` against adjacent surface)**.
- **Dark-Mode Tonal Elevation**: Dark shadows vanish against `#0b1120` canvas backgrounds. Step elevated dark surfaces *lighter* (`#0b1120` -> `#111827` -> `#1e293b`) and optionally add a subtle `inset 0 1px 0 rgb(255 255 255 / 0.07)` top-edge specular catchlight.
- **Forced-Colors Guard**: Under `@media (forced-colors: active)`, browsers strip `box-shadow`; map `--border-hairline: CanvasText` so card and modal boundaries remain visible.

### Step 2: Model Unified Overhead Shadows & Alpha-Mask `drop-shadow()`
See [`src/styles/tokens/surface-elevation-tokens.css`](src/styles/tokens/surface-elevation-tokens.css) (`38–50`), [`src/styles/components/surfaces-and-cards.css`](src/styles/components/surfaces-and-cards.css) (`38–78`), and [`src/scripts/elevation-geometry-calc.js`](src/scripts/elevation-geometry-calc.js) (`17–39`):
- Combine **two shadow layers** lit from one overhead light source (`offset-x: 0`):
  1. **Tight contact shadow** (`0 1px 2px rgb(15 23 42 / 0.06)`) anchoring the card to the plane.
  2. **Diffused ambient shadow** (`0 4px 12px rgb(15 23 42 / 0.08)` or negative spread `0 24px 48px -8px` on modals to keep shadow mass tucked underneath).
- **Alpha Cutouts**: `box-shadow` always draws a rectangle around an element's border box. For transparent PNG/WebP product cutouts or irregular SVGs, apply `filter: drop-shadow(0 8px 16px rgb(15 23 42 / 0.18))` so the shadow conforms to the opaque alpha pixels.
- **Compositor-Safe Hover Lift**: Never `transition: box-shadow 200ms` on interactive card grids—it forces main-thread paint rasterization every frame. Instead, place `--shadow-floating` on an `opacity: 0` `::after` pseudo-element and transition `transform: translateY(-2px)` + `::after { opacity: 1 }` on the GPU compositor.

### Step 3: Enforce Concentric Nested Corner Radii
See [`src/styles/components/concentric-radii.css`](src/styles/components/concentric-radii.css) (`1–32`) and [`src/scripts/elevation-geometry-calc.js`](src/scripts/elevation-geometry-calc.js) (`9–11`):
- Standardize on `--radius-xs` (`4px`), `--radius-sm` (`6px`), `--radius-md` (`12px`), `--radius-lg` (`16px`), `--radius-xl` (`24px`), and `--radius-full` (`9999px`).
- Giving an outer card and an inset child image the **same** `border-radius` causes the diagonal corner thickness to bulge awkwardly. Compute concentric geometry so both arcs share one center point:
  $$R_{\text{inner}} = \max(0\text{px},\; R_{\text{outer}} - P_{\text{inset}})$$
  In CSS: `border-radius: max(0px, calc(var(--radius-md) - 0.25rem));`.

### Step 4: Guard Translucent `backdrop-filter` Blurs & Avoid Backdrop-Root Traps
See [`src/styles/components/frosted-overlays.css`](src/styles/components/frosted-overlays.css) (`1–29`) and [`src/scripts/elevation-geometry-calc.js`](src/scripts/elevation-geometry-calc.js) (`46–71`):
- Limit `backdrop-filter: blur(12px) saturate(140%)` to **1–2 persistent chrome surfaces** per viewport (sticky navbar, floating action bar, sheet header). Blurring dozens of scrolling cards tanks mobile GPU fill-rate.
- Layer progressive resilience in three tiers:
  1. Default high-opacity tint (`rgb(255 255 255 / 0.96)`) for legibility without blur.
  2. `@supports ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px)))` lowering alpha (`0.82` or `color-mix(in oklab, var(--surface-raised) 82%, transparent)`) and enabling blur.
  3. `@media (prefers-reduced-transparency: reduce)` restoring solid `--surface-raised` and `backdrop-filter: none`.
- **The Backdrop-Root Trap (MDN Spec)**: If `backdrop-filter` mysteriously stops blurring page content, check every ancestor! Any parent with `opacity < 1`, `filter != none`, `backdrop-filter != none`, `clip-path`/`mask != none`, `mix-blend-mode != normal`, or `will-change` set to those properties establishes a **CSS Backdrop Root**, preventing descendants from sampling pixels behind that parent. Run `findBackdropRootBlockers(el)` to locate offending ancestors.

### Step 5: Baseline Production CSS Representation
See [`src/styles/tokens/surface-elevation-tokens.css`](src/styles/tokens/surface-elevation-tokens.css) and [`src/styles/components/`](src/styles/components/):

```css
:root {
  /* Corner radii scale */
  --radius-sm: 0.375rem;   /* 6px — inputs, chips */
  --radius-md: 0.75rem;    /* 12px — cards */
  --radius-lg: 1rem;       /* 16px — dialogs, sheets */
  --radius-full: 9999px;   /* pills, avatars */

  /* Surface & border tokens */
  --surface-base: #f8fafc;
  --surface-raised: #ffffff;
  --surface-overlay-solid: rgb(255 255 255 / 0.96);
  --surface-overlay: rgb(255 255 255 / 0.82);
  --border-hairline: rgb(15 23 42 / 0.12);

  /* Multi-layer elevation tokens (contact + ambient) */
  --shadow-flat: none;
  --shadow-raised:
    0 1px 2px rgb(15 23 42 / 0.06),
    0 4px 12px rgb(15 23 42 / 0.08);
  --shadow-floating:
    0 4px 8px rgb(15 23 42 / 0.08),
    0 16px 32px rgb(15 23 42 / 0.14);
}

.card-surface {
  background: var(--surface-raised);
  border: 1px solid var(--border-hairline);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-raised);
}

.sticky-header {
  position: sticky;
  inset-block-start: 0;
  background: var(--surface-overlay-solid);
  border-block-end: 1px solid var(--border-hairline);
}

@supports ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
  .sticky-header {
    background: var(--surface-overlay);
    -webkit-backdrop-filter: blur(12px) saturate(140%);
    backdrop-filter: blur(12px) saturate(140%);
  }
}

.ui-icon {
  inline-size: 1.25rem;
  block-size: 1.25rem;
  flex-shrink: 0;
  color: currentColor;
}

.media-frame {
  position: relative;
  overflow: hidden;
  border-radius: max(0px, calc(var(--radius-md) - 0.25rem));
  aspect-ratio: 16 / 10;
}

.media-frame > img {
  inline-size: 100%;
  block-size: 100%;
  object-fit: cover;
  display: block;
}

.media-frame--cutout {
  overflow: visible;
}

.media-frame--cutout > img {
  object-fit: contain;
  filter: drop-shadow(0 8px 16px rgb(15 23 42 / 0.18));
}
```

### Step 6: Standardize Crisp `currentColor` Icons & Scrimmed Media Frames
See [`src/styles/components/icons-and-media.css`](src/styles/components/icons-and-media.css) (`1–76`):
- **SVG Icons**: Size on `1rem` (`16px`), `1.25rem` (`20px`), or `1.5rem` (`24px`) with `flex-shrink: 0`, consistent stroke weight (`1.75` or `2`), and `stroke="currentColor"` so hover/disabled states inherit automatically.
  - Decorative icon beside visible text -> put `aria-hidden="true"` on `<svg>`.
  - Standalone icon-only `<button>` -> put `aria-label="..."` on the `<button>`, keep `aria-hidden="true"` on the `<svg>`, and enforce `>= 24x24px` (`2.25rem` / `36px` recommended) hit area. **Never put `aria-hidden="true"` on a focusable element.**
- **Media & Scrims**: Always set explicit `aspect-ratio` (`16 / 10`, `16 / 9`, `4 / 3`, `1 / 1`) + `object-fit: cover` + `display: block` to eliminate baseline gaps and image-load CLS. Whenever text overlays photography, insert a directional gradient scrim (`linear-gradient(to top, rgb(2 6 23 / 0.84) 0%, transparent 100%)`) so bright highlights never break WCAG 1.4.3 `4.5:1` text contrast.

---

## Examples: Bad vs. Good

```css
/* ❌ BAD: Muddy single shadow, pinched equal nested radius, raw unguarded blur, per-frame shadow repaint */
.bad-card {
  padding: 8px;
  border-radius: 16px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.45);
  transition: box-shadow 250ms ease;
}
.bad-card:hover { box-shadow: 0 20px 45px rgba(0, 0, 0, 0.6); }
.bad-card img { border-radius: 16px; } /* Pinched corners! */
.bad-header { background: rgba(255,255,255,0.3); backdrop-filter: blur(20px); } /* Unreadable if blur fails */

/* ✅ GOOD: Layered ambient+contact shadow, concentric inner radius, compositor ::after lift */
.good-card {
  --r: var(--radius-lg); /* 16px */
  --p: 0.5rem;           /* 8px  */
  position: relative;
  padding: var(--p);
  border-radius: var(--r);
  border: 1px solid var(--border-hairline);
  box-shadow: var(--shadow-raised);
  transition: transform 180ms cubic-bezier(0.2, 0, 0, 1);
}
.good-card > .media-frame { border-radius: max(0px, calc(var(--r) - var(--p))); } /* 8px concentric! */
```

---

## Common Rationalizations & Red Flags

| Rationalization (Excuse) | Engineering Reality |
| :--- | :--- |
| *"One `0 8px 24px rgba(0,0,0,0.3)` shadow is simpler."* | Single high-opacity blurs look like dirty soot halos; pair a low-alpha `1–2px` contact shadow with a soft ambient shadow. |
| *"Dark mode already inherits the light-mode `box-shadow`."* | Black shadows on `#0f172a` cards have near-zero contrast; step dark surface lightness upward and add light-alpha `1px` hairlines. |
| *"`backdrop-filter` works in modern browsers, no fallback needed."* | Users enabling OS *Reduce Transparency* or busy underlying imagery get illegible `< 2:1` text without a `>= 0.80` tint + `@supports` / `@media` fallback. |
| *"Putting `border-radius: 50%` on a pill button makes rounded ends."* | `border-radius: 50%` turns rectangular buttons into ovals! Use `9999px` (`--radius-full`) for true stadium pills and `50%` only on `1:1` squares. |

**Red Flags during code review**:
- `z-index` literals like `999`, `9999`, or `2147483647` outside `--z-*` tokens.
- `transition: all` or `transition: box-shadow` on repeating card lists.
- `backdrop-filter` inside an animated wrapper using `opacity: 0.99` or `filter` (backdrop-root collision).
- Text positioned directly over `<img object-fit="cover">` with no gradient scrim or badge surface.
- `overflow: hidden` applied to `.media-frame--cutout`, clipping off `filter: drop-shadow(...)` tails.

---

## Verification Checklist

- [ ] **Plane Hierarchy & Dark Mode**: Sunken, Base, Raised, and Floating planes remain clearly distinguishable in both Light Mode, Dark Mode (tonal surface lift + light hairline), and `forced-colors: active`.
- [ ] **Concentric Radii**: Every padded rounded container computes child radii via `max(0px, calc(outer - padding))`, and pills use `9999px` (not `50%` on rectangles).
- [ ] **Shadow & Cutout Accuracy**: Rectangular cards use multi-layer `box-shadow` tokens; transparent cutouts/SVGs use `filter: drop-shadow(...)` without parent `overflow: hidden` clipping.
- [ ] **Backdrop Blur & Ancestor Audit**: Translucent bars include `@supports` + `prefers-reduced-transparency` fallbacks, and zero ancestors trigger accidental backdrop roots (`findBackdropRootBlockers(el).length === 0`).
- [ ] **Compositor Paint Check**: Hovering interactive cards animates only `transform` and `opacity` (zero Paint flashing in DevTools Rendering panel).
- [ ] **Icons, Media CLS & Contrast**: Decorative SVGs carry `aria-hidden="true"`, icon-only controls have accessible names + `>= 24x24px` target size, media frames declare `aspect-ratio`, and text over imagery passes `>= 4.5:1` via scrims.

---

## Verified External References

Full annotated table of **15 live-fetched & dated official/reputable URLs** (verified `2026-12-01`) in [`references/urls.md`](references/urls.md):
- **MDN — `backdrop-filter` & Backdrop Roots**: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/backdrop-filter](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/backdrop-filter) *(Official, verified 2026-12-01)*
- **MDN — `box-shadow` & `drop-shadow()`**: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/box-shadow](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/box-shadow) & [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/filter-function/drop-shadow](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/filter-function/drop-shadow) *(Official, verified 2026-12-01)*
- **Google `web.dev` — Learn CSS: Shadows & High-Performance Animations**: [https://web.dev/learn/css/shadows](https://web.dev/learn/css/shadows) & [https://web.dev/articles/animations-guide](https://web.dev/articles/animations-guide) *(Official, verified 2026-12-01)*
- **DevTools — Modern CSS Shadows and Rounded Corners**: [https://www.devtools.tools/blog/css-box-shadow-and-border-radius-guide](https://www.devtools.tools/blog/css-box-shadow-and-border-radius-guide) *(Reputable, verified 2026-12-01)*
- **Josh W. Comeau — Designing Beautiful Shadows in CSS**: [https://www.joshwcomeau.com/css/designing-shadows/](https://www.joshwcomeau.com/css/designing-shadows/) *(Reputable, verified 2026-12-01)*
- **Material Design 3 — Elevation Overview**: [https://m3.material.io/styles/elevation/overview](https://m3.material.io/styles/elevation/overview) *(Official/Industry, verified 2026-12-01)*
- **W3C WCAG 2.2 SC 1.4.11 — Non-text Contrast**: [https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html) *(Official, verified 2026-12-01)*

---

## Package Directory & Code Reference Map

Line-by-line index in [`references/code-refs.md`](references/code-refs.md):
- [`src/styles/tokens/surface-elevation-tokens.css`](src/styles/tokens/surface-elevation-tokens.css) — Radii, `--z-*` scale, Light/Dark tonal surfaces, hairlines, specular top rim, multi-layer shadows, `color-mix()`, and `forced-colors` (`1–106`).
- [`src/styles/components/surfaces-and-cards.css`](src/styles/components/surfaces-and-cards.css) — Surface planes, RTL-safe logical hairlines, and zero-repaint `::after` hover lift (`1–78`).
- [`src/styles/components/concentric-radii.css`](src/styles/components/concentric-radii.css) — Concentric nested corner geometry `max(0px, calc(outer - padding))` (`1–32`).
- [`src/styles/components/frosted-overlays.css`](src/styles/components/frosted-overlays.css) — Sticky frosted header with `@supports` and `prefers-reduced-transparency` guards (`1–29`).
- [`src/styles/components/icons-and-media.css`](src/styles/components/icons-and-media.css) — `currentColor` SVGs, `36x36px` icon buttons, `16 / 10` `aspect-ratio` frames, `drop-shadow()` cutouts, and bottom gradient scrims (`1–76`).
- [`src/scripts/elevation-geometry-calc.js`](src/scripts/elevation-geometry-calc.js) — `computeConcentricRadius()` (`9–11`), `buildElevationShadow()` (`17–39`), and `findBackdropRootBlockers()` (`46–71`).
- [`demo/index.html`](demo/index.html) — Self-contained interactive Surface & Elevation Lab with Dark Mode & Reduced-Transparency toggles, Z-axis planes, compositor hover card, live Concentric Radius sliders, `box-shadow` vs `drop-shadow()` sneaker cutout, live Backdrop-Root `opacity: 0.98` bug simulator, and `16:10` media scrim toggle (`1–724`).

---

## Front-End Pipeline Position & Connected Skills

- **Master 13-Step Roadmap:** [`../FRONTEND_UI_DESIGN_SYSTEM_ROADMAP.md`](../FRONTEND_UI_DESIGN_SYSTEM_ROADMAP.md) *(Step 6 of 13 · Layer 2: Visual & Brand)*
- **Previous Steps (Steps 4–5):** [`../color-token-system/SKILL.md`](../color-token-system/SKILL.md) (tonal surface palette & `forced-colors` borders) · [`../typography-system/SKILL.md`](../typography-system/SKILL.md) (legible type over raised/scrimmed surfaces)
- **Next Pipeline Step (Step 7 · Layer 3):** [`../core-ui-primitives/SKILL.md`](../core-ui-primitives/SKILL.md) — Applies radii, borders, `--z-*` layers, and elevation shadows to cards, popovers, and `<dialog>` modals
- **Connected Motion & Responsive Peers (Steps 10–12):** [`../transitions-micro-interactions/SKILL.md`](../transitions-micro-interactions/SKILL.md) (compositor `::after` hover lift & top-layer transitions), [`../responsive-behavior-system/SKILL.md`](../responsive-behavior-system/SKILL.md) (`aspect-ratio` zero-CLS media), [`../accessibility-a11y-system/SKILL.md`](../accessibility-a11y-system/SKILL.md) (`WCAG 1.4.11` `3:1` control boundaries), [`../design-systems-handoff/SKILL.md`](../design-systems-handoff/SKILL.md) (DTCG `shadow`/`border`/`dimension` tokens)
