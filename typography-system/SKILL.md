---
name: typography-system
description: Architects and implements accessible, zero-CLS modern CSS typography systems using variable .woff2 fonts, metric-matched @font-face fallbacks (size-adjust, ascent-override, descent-override, line-gap-override), WCAG 1.4.4 zoom-safe fluid clamp(rem, rem + vw, rem) scales, unitless line-height rhythm, optical wrapping (text-wrap: balance, pretty), 65ch prose measures, and tabular-nums alignment. Use when defining --font-* and --text-* scales, loading custom webfonts without layout shift, styling editorial prose, or aligning numeric telemetry. Triggers on: "typography tokens", "@font-face", "variable fonts", "zero-CLS fonts", "fluid type scale", "tabular-nums", "65ch measure". Do not use for page-level CTA focal weight and scan order (see visual-hierarchy-system) or color contrast ramps (see color-token-system).
license: MIT
compatibility: Modern browsers supporting CSS @layer, variable .woff2 fonts, @font-face metric descriptors, clamp(), text-wrap: balance/pretty, and font-variant-numeric: tabular-nums.
metadata:
  version: "2.0.0"
  author: "Senior Frontend Engineering"
  tags: [css, typography, fluid-scale, variable-fonts, cls-performance, wcag-accessibility]
  updated: "2026-12-03"
---

# CSS Typography, Fluid Scales & Zero-CLS Fallback Engineering

## Purpose & Core Thesis

Treat typography as an **optical, performance, and accessibility system** governed by **fluid modular scales, metric-matched font fallbacks, and proportional vertical rhythm**—never brittle `@media` pixel jumps, `html { font-size: 62.5% }` overrides, or unadjusted webfont swaps that trigger Cumulative Layout Shift (CLS).

1. **Variable Fonts & Zero-CLS Fallbacks**: Load one subsetted variable `.woff2` font (`font-weight: 100 900`) paired with `font-display: swap` and a local `@font-face` fallback calibrated with `size-adjust`, `ascent-override`, `descent-override`, and `line-gap-override`. Lock dashboard/financial digits with `font-variant-numeric: tabular-nums lining-nums`.
2. **Zoom-Safe Fluid Type Scales**: Keep `html` at `100%` (`16px` user default) and interpolate semantic roles (`--text-xs` through `--text-display`) via `clamp(minRem, interceptRem + slopeVw, maxRem)` so browser zoom (`Ctrl/Cmd +` up to `200%`) scales smoothly per WCAG 2.2 SC 1.4.4.
3. **Unitless Leading & Optical Wrapping**: Declare unitless `line-height` ratios (`1.12` display, `1.3` subheadings/UI, `1.6` prose) so descendants inherit ratios rather than frozen pixel line boxes. Pair headings with `text-wrap: balance`, prose with `text-wrap: pretty`, and live editors with `text-wrap: stable`.
4. **Cross-Screen Measure & Inverse Tracking**: Cap reading width at `55–75` characters (`max-inline-size: 65ch`), anchor interactive UI controls on stable `rem` steps (`>= 1rem` on mobile inputs), and scale `letter-spacing` inversely to size (`-0.025em` display, `0` body, `+0.06em` micro-caps).

---

## When to Apply vs. Out of Scope

- **Apply this skill when**:
  - Defining `:root` typography tokens (`--font-*`, `--text-*`, `--leading-*`, `--tracking-*`, `--measure-*`).
  - Eliminating webfont swap CLS (`@font-face` metric overrides + preload discipline).
  - Engineering responsive headings, long-form articles, data tables, KPI counters, or rich-text editors.
  - Auditing WCAG 2.2 **SC 1.4.4 (Resize Text — 200%)** and **SC 1.4.12 (Text Spacing)**.
- **Out of scope (delegate to sibling skills)**:
  - OKLCH ink/surface contrast pairs (`4.5:1` / `3:1`) -> [`../color-token-system/SKILL.md`](../color-token-system/SKILL.md).
  - Visual focal weight, elevation, and squint-test hierarchy -> [`../visual-hierarchy-system/SKILL.md`](../visual-hierarchy-system/SKILL.md).
  - Macro 12-column grids, `4px`/`8px` spacing primitives, and container queries -> [`../grid-spacing-system/SKILL.md`](../grid-spacing-system/SKILL.md).

---

## Typographic Role Decision Matrix

| Content Role | Size Token | Weight (`wght`) | Unitless Leading | Tracking (`em`) | Wrapping & OpenType | Max Measure |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero / Display (`h1`)** | `--text-display` (fluid) | `750` | `1.12` (`--leading-tight`) | `-0.025em` | `text-wrap: balance` | `20–24ch` |
| **Section Heading (`h2`)** | `--text-xl` (fluid) | `650` | `1.30` (`--leading-snug`) | `-0.015em` | `text-wrap: balance` | `28–34ch` |
| **Subheading / Card Title (`h3`)** | `--text-lg` (fluid) | `600` | `1.30` (`--leading-snug`) | `-0.01em` | `text-wrap: balance` | `36–45ch` |
| **Long-Form Body Prose (`p`)** | `--text-base` (gentle fluid) | `400` | `1.60` (`--leading-normal`) | `0em` | `text-wrap: pretty` | `65ch` (`55–75ch`) |
| **Buttons & Form Inputs** | `--text-ui-md` (`1rem` fixed) | `500` | `1.30` (`--leading-snug`) | `0em` | `white-space: nowrap` / normal | Content / container |
| **Uppercase Eyebrow / Badge** | `--text-xs` | `600–700` | `1.20` | `+0.06em` | `<= 3` words only | Single line |
| **Prices, KPIs & Table Cells** | Role-appropriate | `500–750` | `1.05–1.30` | `0em` / `-0.02em` | `tabular-nums lining-nums` | Right-aligned (`text-align: end`) |
| **Live Rich-Text / `contenteditable`** | `--text-base` or `1rem` | `400` | `1.60` | `0em` | `text-wrap: stable` | `65ch` |

---

## Core Engineering Workflow (Step-by-Step)

### Step 1: Load Subsetted Variable `.woff2` & Metric-Matched Local Fallback
See [`src/styles/fonts/font-faces.css`](src/styles/fonts/font-faces.css) (`1–26`) and [`src/scripts/fluid-and-fallback-calc.js`](src/scripts/fluid-and-fallback-calc.js) (`30–47`):
1. Serve **WOFF2** exclusively (`format("woff2")`) with a continuous weight range (`font-weight: 100 900`), `font-display: swap`, and explicit `unicode-range` subsetting.
2. Preload **at most 1–2 above-the-fold `.woff2` files** (`<link rel="preload" as="font" type="font/woff2" crossorigin>`). Over-preloading starves LCP hero assets.
3. Compute a synthetic `@font-face` wrapper around ubiquitous system fonts (`Arial`, `Helvetica Neue`, `Liberation Sans`):
   $$\text{size-adjust} = \frac{\text{Webfont avg glyph width}}{\text{Fallback avg glyph width}}, \quad \text{override} = \frac{\text{Webfont metric}}{\text{UPM} \times \text{size-adjust}}$$
4. Use high-level CSS properties (`font-weight: 750`, `font-optical-sizing: auto`) rather than raw `font-variation-settings` (which resets unmentioned variable axes on cascade updates).

### Step 2: Construct Bounded, WCAG 1.4.4 Zoom-Safe `clamp()` Tokens
See [`src/styles/tokens/typography-scale.css`](src/styles/tokens/typography-scale.css) (`1–21`) and [`src/scripts/fluid-and-fallback-calc.js`](src/scripts/fluid-and-fallback-calc.js) (`8–24`):
1. Keep `html { font-size: 100%; }` (`1rem = 16px` default) so OS and browser font-size settings propagate untouched.
2. Given `minPx` at `minVw` (e.g., `320px`) and `maxPx` at `maxVw` (e.g., `1280px`):
   $$\text{slope} = \frac{\text{maxPx} - \text{minPx}}{\text{maxVw} - \text{minVw}}, \quad \text{interceptRem} = \frac{\text{minPx} - \text{slope} \times \text{minVw}}{16}$$
   $$\text{clamp}\!\left(\frac{\text{minPx}}{16}\text{rem},\; \text{interceptRem} + (100 \times \text{slope})\text{vw},\; \frac{\text{maxPx}}{16}\text{rem}\right)$$
3. **WCAG 1.4.4 Cap Rule**: Keep `maxRem <= 2.5 * minRem`. If `maxRem` is excessively wide or the middle operand omits `rem` (e.g., `font-size: 4vw`), zooming to `200%` fails to double rendered text size.
4. **Input Auto-Zoom Guard**: Keep `<input>`, `<select>`, and `<textarea>` at `>= 1rem` (`16px`) on narrow viewports so iOS Safari does not hijack viewport zoom on focus.

### Step 3: Baseline Production CSS Representation
See [`src/styles/fonts/font-faces.css`](src/styles/fonts/font-faces.css), [`src/styles/tokens/typography-scale.css`](src/styles/tokens/typography-scale.css), and [`src/styles/components/`](src/styles/components/):

```css
/* 1. Variable Font + Metric-Matched Zero-CLS Fallback */
@font-face {
  font-family: "Inter Variable";
  src: url("/fonts/InterVariable.woff2") format("woff2");
  font-weight: 100 900;
  font-display: swap;
}

@font-face {
  font-family: "Inter Fallback";
  src: local("Arial"), local("Helvetica Neue");
  size-adjust: 107%;
  ascent-override: 90%;
  descent-override: 22%;
  line-gap-override: 0%;
}

/* 2. Fluid Type Scale & Rhythm Tokens */
:root {
  --font-sans: "Inter Variable", "Inter Fallback", system-ui, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, monospace;

  /* Fluid scale: clamp(min, rem + vw, max) — preserves WCAG 1.4.4 zoom */
  --text-xs: clamp(0.75rem, 0.72rem + 0.15vw, 0.8125rem);
  --text-sm: clamp(0.875rem, 0.84rem + 0.18vw, 0.9375rem);
  --text-base: clamp(1rem, 0.96rem + 0.22vw, 1.125rem);
  --text-lg: clamp(1.125rem, 1.05rem + 0.4vw, 1.375rem);
  --text-xl: clamp(1.375rem, 1.2rem + 0.9vw, 1.875rem);
  --text-display: clamp(2rem, 1.5rem + 2.5vw, 3.5rem);

  --leading-tight: 1.12;
  --leading-snug: 1.3;
  --leading-normal: 1.6;
  --measure-prose: 65ch;
}

/* 3. Semantic Application & Optical Refinements */
html { font-size: 100%; text-size-adjust: 100%; }

body {
  font-family: var(--font-sans);
  font-size: var(--text-base);
  line-height: var(--leading-normal);
  font-optical-sizing: auto;
  font-kerning: normal;
  -webkit-font-smoothing: antialiased;
}

h1, .heading-display {
  font-size: var(--text-display);
  font-weight: 750;
  line-height: var(--leading-tight);
  letter-spacing: -0.025em;
  text-wrap: balance;
}

h2, .heading-section {
  font-size: var(--text-xl);
  font-weight: 650;
  line-height: var(--leading-snug);
  letter-spacing: -0.015em;
  text-wrap: balance;
}

.prose p {
  max-inline-size: var(--measure-prose);
  text-wrap: pretty;
}

.data-cell, .price-tag {
  font-variant-numeric: tabular-nums lining-nums;
}
```

### Step 4: Enforce Optical Wrapping Scope & Performance Budgets
- **`text-wrap: balance`**: Apply **only** to short headings, pull-quotes, captions, and empty-state titles (`<= 6` lines in Chromium, `<= 10` lines in Firefox). Never apply globally to `body` or long lists—browsers run an iterative binary search over line boxes.
- **`text-wrap: pretty`**: Apply to editorial `.prose p` containers where preventing single-word last-line orphans justifies multi-line lookahead layout.
- **`text-wrap: stable`**: Apply to `[contenteditable="true"]`, live Markdown/comment previews, and streaming AI output surfaces so lines above the active cursor never jump backward mid-word.

### Step 5: Guarantee WCAG 2.2 SC 1.4.12 Text-Spacing Resilience
Users with dyslexia or low vision apply custom stylesheets forcing `line-height: 1.5`, paragraph spacing `2em`, `letter-spacing: 0.12em`, and `word-spacing: 0.16em`.
- Size buttons, badges, nav pills, and table rows with `min-block-size` + `padding`—**never** fixed `height: 36px; overflow: hidden;`, which slices descenders (`g`, `j`, `p`, `y`) when line-height expands to `1.5`.
- Separate prose paragraphs with **either** block margin (`margin-block-start: 1.25em`) **or** first-line indent—never both (Practical Typography).

---

## Anti-Patterns to Avoid

1. **`html { font-size: 62.5% }` Hacks**: Shrinks unstyled third-party components and browser defaults to `10px`. Keep `html` at `100%` and compute `rem` tokens cleanly (`14px = 0.875rem`).
2. **Pure-Viewport Font Sizing (`font-size: 3.5vw` or `clamp(1rem, 4vw, 3rem)`)**: Pure `vw` ignores browser zoom (`Ctrl/Cmd +`), failing WCAG 2.2 SC 1.4.4. Always combine `rem + vw` in the preferred value.
3. **Unit-Bearing `line-height` (`line-height: 24px` or `1.5rem`) on Containers**: Descendant headings inherit a fixed `24px` line box, causing multi-line `36px` headings to collide vertically. Always use unitless numbers (`1.12`, `1.3`, `1.6`).
4. **Unadjusted `font-display: swap` Without Fallback Overrides**: Swapping directly from raw `Times New Roman` or unscaled `Arial` into `Inter` shifts paragraph line counts and triggers CLS spikes (`> 0.1`).
5. **Proportional Digits in Live Counters or Financial Columns**: Default proportional numerals (`1` narrower than `8`) make live timers jitter horizontally and break decimal alignment in tables. Always set `font-variant-numeric: tabular-nums lining-nums`.
6. **Negative Tracking on Body Text or Untracked All-Caps**: Negative tracking (`< -0.01em`) blurs lowercase `16px` body copy, while `text-transform: uppercase` without positive tracking (`+0.05em` to `+0.08em`) cramps capital vertical stems together.
7. **Combining Bold + Italic + All-Caps**: Stacked emphasis signals cancel out legibility; change **one** typographic parameter at a time (weight **or** italic **or** scale).

---

## Engineering Verification Checklist

- [ ] **Zero-CLS Swap**: Switching between primary webfont and metric-matched `@font-face` fallback produces `<= 2px` vertical delta across hero + prose blocks (`CLS < 0.01`).
- [ ] **WCAG 1.4.4 Zoom (`200%`)**: Every `clamp()` token includes a `rem` term and doubles cleanly from default `100%` without horizontal scrolling or text truncation.
- [ ] **WCAG 1.4.12 Spacing Stress Test**: Injecting `line-height: 1.5 !important; letter-spacing: 0.12em !important; word-spacing: 0.16em !important;` clips zero characters or badges.
- [ ] **Mobile Input Guard**: Interactive `<input>`, `<select>`, and `<textarea>` compute to `>= 16px` (`1rem`) on mobile viewports.
- [ ] **Measure & Numeric Discipline**: Long-form paragraphs stay within `55–75ch` (`max-inline-size: 65ch`), and every price, KPI, timer, and numeric table column applies `tabular-nums`.

---

## Verified External References

Full annotated table of all **12 live-fetched & dated official/reputable URLs** (verified `2026-12-01`) lives in [`references/urls.md`](references/urls.md). Key anchors:
- **Utopia Fluid Type Scale Calculator**: [https://utopia.fyi/type/calculator/](https://utopia.fyi/type/calculator/) *(Reputable, verified 2026-12-01)*
- **Smashing Magazine — Modern Fluid Typography Using CSS `clamp()`**: [https://www.smashingmagazine.com/2022/01/modern-fluid-typography-css-clamp/](https://www.smashingmagazine.com/2022/01/modern-fluid-typography-css-clamp/) *(Reputable, verified 2026-12-01)*
- **MDN — CSS `text-wrap` (`balance`, `pretty`, `stable`)**: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-wrap](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-wrap) *(Official, verified 2026-12-01)*
- **Chrome for Developers — Improved Font Fallbacks (Zero-CLS)**: [https://developer.chrome.com/blog/font-fallbacks](https://developer.chrome.com/blog/font-fallbacks) *(Official, verified 2026-12-01)*
- **Butterick's Practical Typography — Summary of Key Rules**: [https://practicaltypography.com/summary-of-key-rules.html](https://practicaltypography.com/summary-of-key-rules.html) *(Reputable, verified 2026-12-01)*
- **MDN — `@font-face` `size-adjust` & `font-variant-numeric`**: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@font-face/size-adjust](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@font-face/size-adjust) & [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-variant-numeric](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-variant-numeric) *(Official, verified 2026-12-01)*
- **W3C WCAG 2.2 SC 1.4.4 & SC 1.4.12**: [https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html](https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html) & [https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html](https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html) *(Official, verified 2026-12-01)*

---

## Package Directory & Code Reference Map

Detailed line-by-line index in [`references/code-refs.md`](references/code-refs.md):
- [`src/styles/fonts/font-faces.css`](src/styles/fonts/font-faces.css) — `"Inter Variable"` `.woff2` (`1–12`) + `"Inter Fallback"` metric-matched zero-CLS fallback (`14–26`).
- [`src/styles/tokens/typography-scale.css`](src/styles/tokens/typography-scale.css) — Font stacks, bounded `clamp(rem, rem + vw, rem)` scale, variable weights, unitless leading, tracking, and `ch` measures (`1–44`).
- [`src/styles/components/base-reset.css`](src/styles/components/base-reset.css) — `html { font-size: 100% }`, optical sizing, kerning, and WCAG 1.4.12 wrap safety (`1–25`).
- [`src/styles/components/headings-display.css`](src/styles/components/headings-display.css) — Display/section heading roles (`750`/`650`), negative tracking, and `text-wrap: balance` (`1–31`).
- [`src/styles/components/editorial-prose.css`](src/styles/components/editorial-prose.css) — `65ch` prose container, `1.25em` owl spacing, `text-wrap: pretty`, inline `0.88em` `code`, and balanced `blockquote` (`1–38`).
- [`src/styles/components/ui-controls.css`](src/styles/components/ui-controls.css) — Stable `1rem` buttons/inputs, `+0.06em` micro-caps badges, and `text-wrap: stable` live editors (`1–30`).
- [`src/styles/components/tabular-data.css`](src/styles/components/tabular-data.css) — `tabular-nums lining-nums` & `slashed-zero` for prices, KPIs, timers, and numeric table columns (`1–30`).
- [`src/scripts/fluid-and-fallback-calc.js`](src/scripts/fluid-and-fallback-calc.js) — Zero-dependency `buildFluidClamp()` (`8–24`) and `computeFallbackMetrics()` (`30–47`).
- [`demo/index.html`](demo/index.html) — Self-contained interactive Typography Lab featuring live Font-Swap CLS Δpx measurement, User Root Size (`100%–200%`) live `px` readout, WCAG 1.4.12 spacing stress-test toggle, `balance` vs `wrap`, live `65ch` measure slider, live `tabular-nums` vs proportional ticker, and `text-wrap: stable` rich editor (`1–598`).

---

## Front-End Pipeline Position & Connected Skills

- **Master 13-Step Roadmap:** [`../FRONTEND_UI_DESIGN_SYSTEM_ROADMAP.md`](../FRONTEND_UI_DESIGN_SYSTEM_ROADMAP.md) *(Step 5 of 13 · Layer 2: Visual & Brand)*
- **Previous Step (Step 4):** [`../color-token-system/SKILL.md`](../color-token-system/SKILL.md) — Supplies `--text-primary`, `--text-muted`, and surface contrast pairings
- **Upstream Hierarchy Contract (Step 2):** [`../visual-hierarchy-system/SKILL.md`](../visual-hierarchy-system/SKILL.md) — Defines semantic heading/DOM scan roles implemented by these fluid scales
- **Next Pipeline Step (Step 6):** [`../surface-elevation-system/SKILL.md`](../surface-elevation-system/SKILL.md) — Tonal card planes, concentric radii, and media scrims under overlaid type
- **Downstream Consumers & Gates:** [`../core-ui-primitives/SKILL.md`](../core-ui-primitives/SKILL.md) (`1rem` zoom-safe inputs & `tabular-nums` tables), [`../responsive-behavior-system/SKILL.md`](../responsive-behavior-system/SKILL.md) (`200%` zoom & `@container` fluid type), [`../accessibility-a11y-system/SKILL.md`](../accessibility-a11y-system/SKILL.md) (`WCAG 1.4.4` & `1.4.12`), [`../design-systems-handoff/SKILL.md`](../design-systems-handoff/SKILL.md) (DTCG `fontFamily`/`typography` tokens)
