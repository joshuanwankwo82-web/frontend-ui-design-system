---
name: color-token-system
description: Designs and implements a two-tier perceptual OKLCH color token architecture (primitives mapped to canonical --color-* semantic intent tokens) with light, OS dark, [data-theme="dark"], forced-colors theming, runtime color-mix(), and deterministic WCAG 2.2 AA/AAA contrast compliance. Use when authoring palettes, migrating hardcoded hex colors to semantic tokens, adding dark/high-contrast themes, or building status trios (success/warning/danger/info). Triggers on: "color system", "color tokens", "OKLCH", "dark mode tokens", "color-mix", "status colors", "WCAG contrast", "theming". Do not use for macro CSS Grid tracks (see grid-spacing-system), shadow/blur elevation planes (see surface-elevation-system), or Figma Code Connect packaging (see design-systems-handoff).
license: MIT
compatibility: Modern browsers supporting CSS @layer, custom properties, oklch(), color-scheme, color-mix(), and forced-colors media queries.
metadata:
  version: "2.0.0"
  author: "Senior Frontend Engineering"
  tags: [css, color, oklch, design-tokens, dark-mode, color-mix, wcag, accessibility]
  updated: "2026-12-03"
---

# CSS Two-Tier Color Token System

## Overview

Structures UI color as a **two-tier token architecture** — **Tier 1 perceptual `oklch()` primitives** mapped to **Tier 2 semantic intent tokens** — eliminating hardcoded hex/RGB literals across components while guaranteeing seamless Light, Dark, and Forced-Colors (High-Contrast) theming plus deterministic WCAG 2.2 compliance. Success means: components reference semantic tokens exclusively (`--bg-surface`, `--text-primary`, `--brand-primary`, `--status-error-fg`), every text/surface and UI-boundary pair passes WCAG 2.2 AA at the token layer, `color-scheme` syncs native browser chrome, and status/validation states never rely on hue alone.

As a senior front-end engineer, you treat color as **governed mathematical contrast and semantic intent**, never ad-hoc eyedropper values. Fix contrast once in `semantic.css`, and every screen inherits compliance automatically.

## When to Use

Use this skill when the user asks to:

- Architect a **design system color palette** using primitive ramps (`50`–`950`) and semantic intent tokens
- Migrate **hardcoded `#hex` / `rgb()` / `hsl()` values** in components to themeable CSS custom properties
- Implement or fix **Light Mode, Dark Mode (`prefers-color-scheme` / `[data-theme]`), or High-Contrast (`forced-colors: active`)** support
- Build **perceptually uniform `oklch()` ramps** or derive hover/tinted surfaces dynamically with CSS `color-mix(in oklch, ...)`
- Create **semantic status trios** (`success`, `warning`, `error`, `info` — `bg` + `border` + `fg`) with non-color structural redundancy
- Audit and remediate **WCAG 2.2 contrast failures** (SC 1.4.3 text, SC 1.4.11 non-text UI boundaries/focus, SC 1.4.1 color-only cues, placeholder opacity traps, or text over images)

Do NOT use this skill when:

- The task is **pure CSS Grid track/gutter geometry** — use `css-grid-spacing-system`.
- The task is **typographic scale, measure, or heading DOM order** — pair with `css-visual-hierarchy`.
- The task is **routing, `tablist` keyboard mechanics, or `<nav>` landmarks** — use `ui-navigation-flows`.

## Verify With What the Project Has

Before introducing new color files or variables, audit the project's existing setup:

- [ ] Inspect existing stylesheets, `tailwind.config.*`, or `@theme` blocks (`Tailwind v4`) to identify existing primitive/semantic naming conventions (`--bg-*` vs `--surface-*`, `--text-*` vs `--ink-*`).
- [ ] Check how theme switching is wired: OS-automatic (`@media (prefers-color-scheme: dark)`), attribute/class toggle (`[data-theme="dark"]` / `.dark`), or CSS `light-dark()` with `color-scheme: light dark`.
- [ ] Search components (`grep` / ripgrep) for stray `#hex`, `rgb(`, `hsl(`, or raw primitive references (`var(--gray-600)` inside a button/card) that bypass semantic tokens.
- [ ] Check `<head>` for `<meta name="color-scheme" content="light dark">` to prevent white-flash (FOUC) on dark-mode page load.
- [ ] Check whether automated contrast linting (`axe-core`, `@playwright/test`, Stylelint, or token contrast scripts) runs in CI.

**Rule:** Keep component-level tokens (`--button-primary-bg`) minimal — introduce a Tier 3 component token *only* when multiple states or brand overrides prove Tier 2 semantic tokens (`--brand-primary`) insufficient.

## Inputs & Prerequisites

| Input | Required? | Format | Example |
|---|---|---|---|
| Brand primary & secondary seed colors | No | `oklch()`, `#hex`, or hue angle | `--blue-600: oklch(0.545 0.215 262)` |
| Supported theme modes | Yes | Light, Dark, High-Contrast, or all | Light + Dark + `forced-colors` |
| Target conformance level | No | WCAG 2.2 AA (default) or AAA | WCAG 2.2 AA (`4.5:1` text / `3:1` UI) |
| Token target format | No | CSS variables, Tailwind `@theme`, W3C JSON | CSS custom properties in `:root` |

**Prerequisites:**

- [ ] `<meta name="color-scheme" content="light dark">` in document `<head>` and `color-scheme` set on `:root`
- [ ] Contrast verification utility available (e.g., [`src/scripts/contrast-audit.js`](./src/scripts/contrast-audit.js), DevTools, WebAIM, or axe)
- [ ] Clear separation between `primitives.css` (Tier 1) and `semantic.css` (Tier 2)

## Outputs

| Output | Format | Location |
|---|---|---|
| Tier 1 Primitive Ramps | Perceptual `oklch()` CSS custom properties | `src/styles/tokens/primitives.css` |
| Tier 2 Semantic Intent Tokens | Theme-mapped CSS custom properties | `src/styles/tokens/semantic.css` |
| Component Pattern Styles | Semantic-only CSS modules | `src/styles/components/*.css` |
| Contrast Audit Utility | Zero-dependency JS verifier | `src/scripts/contrast-audit.js` |
| Verification Report | Markdown table of token pairs + ratios | Chat response |

## Execution Protocol

1. **Confirm trigger & inspect project:** Read existing token files, theme selectors, and framework conventions before writing CSS.
2. **Establish Tier 1 Primitives (`primitives.css`):** Define perceptual `oklch(L C H)` ramps (`50`–`950`) for neutrals (subtly tinted toward brand hue, `C ≈ 0.002–0.016`), primary/secondary brand hues, and semantic status hues (green, amber, red, info-blue).
3. **Map Tier 2 Semantic Tokens (`semantic.css`):** Bind intent names (`--bg-canvas`, `--bg-surface`, `--border-subtle`, `--border-control`, `--text-primary`, `--text-secondary`, `--brand-primary`, `--status-*-bg/border/fg`) for Light mode, and remap them cleanly for Dark mode (`@media (prefers-color-scheme: dark)` and/or `[data-theme="dark"]`) plus `color-scheme: light dark`.
4. **Verify every semantic pair mathematically:** Compute WCAG 2.2 relative luminance ratios across **all** themes before touching components:
   - Normal text (`< 24px` regular / `< 18.66px` bold): **≥ 4.5:1** (aim ≥ 7:1 AAA for primary prose)
   - Large text (`≥ 24px` regular / `≥ 18.66px` bold): **≥ 3.0:1**
   - Non-text UI boundaries, input borders, checkboxes, & focus rings (SC 1.4.11): **≥ 3.0:1**
5. **Enforce non-color redundancy (SC 1.4.1):** Pair every semantic status or form validation color with an icon, explicit text prefix (`Error:`, `Warning:`), or distinct border geometry (`border-inline-start-width`, `dashed`, `2px` invalid ring).
6. **Apply `color-mix(in oklch, ...)` safely:** Use runtime mixing for systematic hover/muted variants (always summing percentages to `100%` to avoid accidental alpha transparency, wrapped in `@supports` if legacy engines matter), and still verify resulting contrast.
7. **Guard High-Contrast & Media Overlays:** Add `@media (forced-colors: active)` structural fallbacks where shadows disappear, and place explicit dark scrims under text over images/gradients.
8. **Run Verification Checklist:** Report **Pass / Fail / Not run** with exact ratios for every light and dark semantic pair.

## Architecture / Design Principles

### Principle 1 — Neutral Colors: The Perceptual OKLCH Backbone (~60–90% of UI)

Neutral tokens carry 60–90% of the interface (page canvas, elevated cards, wells, dividers, control boundaries, and primary/secondary text). Build grayscale ramps in **`oklch()`** rather than `hsl()`: in `oklch()`, equal `L` jumps produce equal *perceived* brightness jumps across hues, and adding a tiny chroma (`0.002`–`0.016`) at your brand hue (`250`) gives neutrals a cohesive slate warmth/coolness instead of sterile dead gray.

```css
/* Tier 1 Primitives */
:root {
  --gray-50:  oklch(0.985 0.002 250);
  --gray-100: oklch(0.965 0.004 250);
  --gray-300: oklch(0.865 0.008 250);
  --gray-400: oklch(0.630 0.012 250);
  --gray-600: oklch(0.510 0.014 250);
  --gray-900: oklch(0.210 0.016 250);
  --gray-950: oklch(0.145 0.014 250);
}
```

**Neutral architecture rules:**

- **Separate `--border-subtle` from `--border-control`:** Decorative card/section dividers (`--gray-300`, ~`1.35:1`) are intentionally quiet, whereas interactive input/button boundaries (`--border-control: var(--gray-400)`, **`3.49:1`** on `#ffffff`) MUST pass **≥ 3.0:1** per WCAG 2.2 SC 1.4.11. Using `--border-subtle` on text inputs makes form fields invisible to low-vision users.
- **Avoid pure `#000000` canvases and pure `#ffffff` text in standard Dark Mode:** Pure `#ffffff` on `#000000` (`21:1`) causes **halation** (visual blurring/astigmatism bloom) and kills elevation cues because drop shadows cannot darken `#000000`. Use layered dark slates (`--bg-canvas: var(--gray-950)` → `--bg-surface: var(--gray-900)` → `--bg-surface-raised: var(--gray-800)`) with `--text-primary: var(--gray-50)` (**`16.96:1` AAA**). Reserve `#000000` / `#ffffff` for explicit High-Contrast mode.

### Principle 2 — Primary & Secondary Brand Colors: Action Focus & Runtime `color-mix()`

 follow the **60-30-10 distribution**: ~60% neutral canvas/surfaces, ~30% secondary surfaces/typography structure, and **≤ 10% primary brand accent** reserved for the primary CTA, active navigation state, and `:focus-visible` ring. Secondary brand colors support badges, categories, or subtle callouts without competing with the primary CTA.

```css
.btn-primary {
  background-color: var(--brand-primary); /* oklch(0.545 0.215 262) -> 5.18:1 with #fff */
  color: var(--text-on-brand);
  border: 1px solid transparent;
}

@supports (background-color: color-mix(in oklch, #000, #fff)) {
  .btn-primary:hover {
    /* Perceptual hover darkening in oklch without muddy sRGB desaturation */
    background-color: color-mix(in oklch, var(--brand-primary) 88%, black 12%);
  }
}
```

**Brand & `color-mix()` rules:**

- **Flip `--text-on-brand` in Dark Mode when lightening brand accents:** Saturated dark-blue `--blue-600` looks muddy against dark `--gray-900` surfaces. In dark mode, lift `--brand-primary` to a luminous pastel/mid-tone (`oklch(0.660 0.185 262)`) and flip `--text-on-brand` from `#ffffff` to `--gray-950` (**`6.18:1` AA**).
- **Avoid the `color-mix()` Alpha Trap:** If the two percentages in `color-mix(in oklch, var(--a) 40%, var(--b) 40%)` sum to less than `100%` (`80%`), CSS treats the remaining `20%` as alpha transparency! Always make solid mixes sum to `100%` (or omit one percentage so CSS computes `100% - p`).
- **Interpolate in `oklch` or `oklab`, not `srgb`:** Mixing vibrant colors in `srgb` produces muddy gray midpoints; `in oklch` preserves chroma cleanly.

### Principle 3 — Semantic (Status) Colors: Coordinated Trios & Strict Reservation

Reserve semantic status colors strictly for system feedback — **success**, **warning**, **error/danger**, and **info**. Never reuse `--status-success-fg` for a decorative marketing button or "online" branding, or users become desensitized to real alerts.

```css
:root {
  /* Light mode trios (verified >= 5.38:1 to 7.91:1) */
  --status-success-bg: var(--green-100);
  --status-success-border: var(--green-800);
  --status-success-fg: var(--green-800); /* 7.91:1 on --green-100 */

  --status-warning-bg: var(--amber-100);
  --status-warning-border: var(--amber-800);
  --status-warning-fg: var(--amber-800); /* 7.49:1 on --amber-100 */

  --status-error-bg: var(--red-100);
  --status-error-border: var(--red-700);
  --status-error-fg: var(--red-700);     /* 5.38:1 on --red-100 */
}
```

**Status trio rules:**

- **Always remap status trios in Dark Mode!** Leaving light pastel `--red-100` banners inside a dark `--gray-950` dashboard creates blinding glare. Remap dark status backgrounds to deep low-chroma tints (`oklch(0.245 0.065 25)`) paired with luminous foregrounds (`oklch(0.840 0.115 22)` → **`9.26:1` AAA**).
- **Amber/Yellow warning trap:** Raw yellow (`#eab308`) on white is `~2.1:1` and fails catastrophically for text. In light mode, keep `--status-warning-bg` soft (`--amber-100`) and push `--status-warning-fg` to deep ochre/brown (`oklch(0.420 0.110 75)` → **`7.49:1` AAA**).

### Principle 4 — Contrast Accessibility & Non-Color Redundancy (WCAG 2.2)

Enforce WCAG 2.2 Level AA at the token layer and **never rely on color alone** (SC 1.4.1) to communicate status, required fields, validation errors, or chart series.

```css
.alert--error {
  display: flex;
  align-items: flex-start;
  gap: 0.625rem;
  background-color: var(--status-error-bg);
  color: var(--status-error-fg);
  border: 1px solid var(--status-error-border);
  border-inline-start-width: 6px; /* Structural redundancy visible in 100% monochrome */
  padding: 0.75rem 1rem;
}
```

| WCAG 2.2 Criterion | Requirement | Common Engineering Trap to Prevent |
|---|---|---|
| **SC 1.4.1 Use of Color (A)** | Never convey meaning by hue alone | Red input border with no error icon/message; red/green status dots with no shape/text label |
| **SC 1.4.3 Contrast Minimum (AA)** | **4.5:1** normal text; **3.0:1** large text (do not round `4.49:1`) | Browser default `::placeholder { opacity: 0.54 }` dropping `--gray-600` below `2.5:1`; set `opacity: 1` + `--text-secondary` |
| **SC 1.4.11 Non-text Contrast (AA)** | **3.0:1** for control boundaries, state icons & focus rings | Styling `<input>` borders with `--gray-200`/`--gray-300` (`~1.4:1`) on `#ffffff` |
| **Text over Images / Gradients** | Worst-case pixel under text must still meet **4.5:1** | White hero text over bright sky/highlights without a dark `linear-gradient` scrim |

## State Management / Data Handling

Color theming has two clean implementation patterns — pick one and apply it consistently across `:root`:

1. **OS-Automatic + User Override (`[data-theme]`):** Set `:root, [data-theme="light"]` defaults, `@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) { ... } }` for automatic OS sync, and `[data-theme="dark"]` for explicit user toggle persistence (`localStorage` read in a tiny synchronous inline `<head>` script before first paint to prevent FOUC).
2. **Modern CSS `light-dark()` Function:** Set `color-scheme: light dark` on `:root` (and `color-scheme: only light` or `only dark` when overriding), allowing compact declarations like `--bg-surface: light-dark(#ffffff, var(--gray-900));`.

**Always declare `color-scheme`:** Setting `color-scheme: light dark` switches native browser scrollbars, date pickers, `<select>` popups, and spellcheck underlines to match the active theme automatically.

## Quality Standards

### Standard 1 — Zero Raw Color Literals in Components

Running a search across `src/components/` or `src/styles/components/` for `#[0-9a-fA-F]{3,8}`, `rgb(`, `hsl(`, or `var(--gray-` / `var(--blue-` must return **zero** component-level hits (the sole valid exception is locked `#ffffff` over a dark photographic scrim token).

### Standard 2 — `forced-colors: active` Survival

In Windows Contrast Themes (`@media (forced-colors: active)`), browsers strip `box-shadow` and force `background-color` / `color` to system keywords (`Canvas`, `CanvasText`, `ButtonText`, `Highlight`).

**Check:** Cards, modals, and custom toggles must not rely *solely* on `box-shadow` for boundaries — keep a `1px solid` border (even `transparent` in normal mode, which `forced-colors` paints automatically, or `CanvasText` inside `@media (forced-colors: active)`). Never set `forced-color-adjust: none` unless rendering a literal color-picker swatch!

### Standard 3 — Monochrome / Color-Blind Proof

Under `filter: grayscale(100%)` or deuteranopia/protanopia simulation, a user can still distinguish:
1. Primary CTA vs. secondary button (solid fill vs. outlined stroke)
2. Body prose vs. inline links (persistent underline on prose links, not color-only)
3. Success vs. warning vs. error states (distinct iconography + text labels + border weight/style)

## Responsive / Compatibility / Portability

| CSS Feature | Baseline Availability | Progressive Fallback Strategy |
|---|---|---|
| `oklch()` | Widely available (May 2023+) | Optional static `#hex` declaration immediately preceding `oklch()` only if targeting pre-2023 browsers |
| `color-mix()` | Widely available (May 2023+) | Declare static semantic hover token (`--brand-primary-hover`) first, enhance inside `@supports` |
| `color-scheme` | Widely available (Jan 2022+) | Native across all modern desktop & mobile engines |
| `light-dark()` | Widely available (May 2024+) | `@media (prefers-color-scheme: dark)` + `[data-theme="dark"]` block |
| `forced-colors` | Widely available (Sep 2022+) | Native system color substitution |

## Loading, Errors & Edge Cases

| Edge Case | Engineering Resolution |
|---|---|
| **Dark-mode FOUC (white flash on load)** | Add `<meta name="color-scheme" content="light dark">` before stylesheets in `<head>` + tiny blocking `<script>` syncing `documentElement.dataset.theme` from `localStorage` |
| **Input `::placeholder` low contrast** | Explicitly set `color: var(--text-secondary); opacity: 1;` so user-agent `0.54` opacity does not halve contrast |
| **Link `text-decoration-color` trap** | Do not set a faint gray underline on links without verifying contrast; keep underline clear or `currentColor` |
| **Disabled controls** | WCAG SC 1.4.3 / 1.4.11 exempts truly `disabled` / `aria-disabled="true"` controls, **but** keep disabled labels readable (`~3:1`+) and pair with `cursor: not-allowed` |
| **User-uploaded hero images** | Never trust uploaded imagery to be dark — always render an `oklch(... / 0.85+)` gradient scrim or solid text backplate behind overlaid text |

## Real-World Implementation Patterns

### Pattern A — 60-30-10 Neutral Canvas, Layered Surfaces & `color-mix()` Tints

Perceptual `oklch()` slate ramp (`50`–`950`) mapped to `--bg-canvas`, `--bg-surface`, and `--bg-surface-raised`, plus brand-tinted callout cards using `color-mix(in oklch, var(--bg-surface) 92%, var(--brand-primary) 8%)`. (See [`src/styles/components/surfaces.css`](./src/styles/components/surfaces.css).)

### Pattern B — Primary vs. Secondary Brand Actions & Focus Hierarchy

Single high-emphasis `.btn-primary` (`--brand-primary` + `--text-on-brand`), non-competing `.btn-secondary` (`--border-control` `≥ 3:1`), `.badge-secondary` (`--brand-secondary-subtle`), and `:focus-visible` ring. (See [`src/styles/components/buttons-actions.css`](./src/styles/components/buttons-actions.css).)

### Pattern C — Semantic Status Trios with Non-Color Redundancy

Coordinated `bg` + `border` + `fg` tokens for `success` (`7.91:1` light / `10.35:1` dark), `warning` (`7.49:1` / `10.28:1`), `error` (`5.38:1` / `9.26:1`), and `info` (`7.46:1` / `10.05:1`), paired with distinct SVG icons, bold status prefixes, and solid/dashed/thick left borders. (See [`src/styles/components/status-alerts.css`](./src/styles/components/status-alerts.css).)

### Pattern D — Accessible Form Inputs (`≥ 3:1` Control Borders & Validation)

Uses `--border-control` (`3.49:1` light / `3.50:1` dark) instead of decorative `--border-subtle`, fixes the `::placeholder` opacity trap, and pairs `aria-invalid="true"` `2px` error borders with explicit icon+text messages. (See [`src/styles/components/forms-inputs.css`](./src/styles/components/forms-inputs.css).)

### Pattern E — Worst-Case Scrim Protection Over Dynamic Media

Multi-stop `oklch(0.145 0.014 250 / 0.90)` gradient scrim ensuring white overlaid headlines pass WCAG AA/AAA even over pure `#ffffff` or bright yellow image regions. (See [`src/styles/components/media-scrim.css`](./src/styles/components/media-scrim.css).)

## URL References

| # | Title | URL | Purpose | Accessed | Reliability |
|---|---|---|---|---|---|
| 1 | MDN — `oklch()` CSS Function | https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/oklch | Perceptually uniform `oklch(L C H / A)` syntax, chroma scaling, relative colors | 2026-12-01 | Official (MDN) |
| 2 | MDN — `color-mix()` CSS Function | https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/color-mix | CSS Color 5 mixing, why `oklch`/`oklab` beat `srgb`, percentage alpha rules | 2026-12-01 | Official (MDN) |
| 3 | MDN — `light-dark()` CSS Function | https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/light-dark | Compact light/dark token switching powered by `color-scheme` | 2026-12-01 | Official (MDN) |
| 4 | MDN — `color-scheme` Property | https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/color-scheme | Syncing browser canvas, scrollbars, form controls & `<meta name="color-scheme">` | 2026-12-01 | Official (MDN) |
| 5 | MDN — `forced-colors` Media Feature | https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/forced-colors | Windows High Contrast behavior, stripped `box-shadow`, native system colors | 2026-12-01 | Official (MDN) |
| 6 | W3C WCAG 2.2 — SC 1.4.1 Use of Color | https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html | Normative rule against conveying status, errors, or links via hue alone | 2026-12-01 | Official (W3C) |
| 7 | W3C WCAG 2.2 — SC 1.4.11 Non-text Contrast | https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html | Normative **3:1** threshold (unrounded) for control boundaries, states, and focus | 2026-12-01 | Official (W3C) |
| 8 | DevStudio — Design Tokens in UI Systems (2026) | https://devstudioit.com/en/blog/design-tokens-ui-systems-2026 | Primitive vs. semantic token layers (`color.text.primary`, `surface.canvas`) & minimal component tokens | 2026-12-01 | Reputable |
| 9 | Fora Soft — Accessibility-First UX in 2026: 7-Pillar Playbook | https://www.forasoft.com/blog/article/ai-accessibility-ui-ux-design | Token-level light/dark/high-contrast auditing, WebAIM 2026 contrast stats & CI gates | 2026-12-01 | Reputable |
| 10 | Alexander Burgos — Mastering CSS `color-mix()` for Accessible Design Systems | https://alexanderburgos.netlify.app/blog/css-color-mix-accessible-theming | Deriving dynamic tinted surfaces, avoiding the <100% alpha trap, `@supports` fallbacks | 2026-12-01 | Reputable |
| 11 | DEV / SnappyTools — CSS Color Contrast: WCAG Rules Every Developer Should Know | https://dev.to/snappy_tools/css-color-contrast-the-wcag-rules-every-developer-should-know-4gpo | Relative luminance math, `#767676` & `::placeholder` opacity traps, image scrims, SC 1.4.1 | 2026-12-01 | Reputable |
| 12 | Pixso — 10 Modern Website Color Schemes & Web Color Tools (2026) | https://pixso.net/articles/website-color-schemes/ | Layered dark-slate elevation (avoiding `#000000`), categorical palettes & WCAG 2.2 workflows | 2026-12-01 | Reputable |

**URL rules:**

- Only cite URLs fetched and verified during this session — never invent or guess URLs.
- Full annotated library with lookup guidance: [`references/urls.md`](./references/urls.md).

## Code References

Production reference directory included directly inside `color-token-system/`:

```text
color-token-system/
├── SKILL.md
├── references/
│   ├── urls.md                       # Verified URL library (12 sources)
│   └── code-refs.md                  # Annotated directory & snippet index
├── src/
│   ├── styles/
│   │   ├── tokens/
│   │   │   ├── primitives.css        # L1–L50  | Tier 1 perceptual OKLCH ramps
│   │   │   └── semantic.css          # L1–L110 | Tier 2 Light, OS Dark & [data-theme="dark"]
│   │   └── components/
│   │       ├── surfaces.css          # L1–L42  | Canvas, cards, color-mix() & forced-colors
│   │       ├── buttons-actions.css   # L1–L65  | Primary/secondary CTAs, badges & focus rings
│   │       ├── status-alerts.css     # L1–L52  | Status trios + non-color border/icon cues
│   │       ├── forms-inputs.css      # L1–L49  | >= 3:1 control borders, opaque placeholders
│   │       └── media-scrim.css       # L1–L40  | Multi-stop OKLCH scrim over bright media
│   └── scripts/
│       └── contrast-audit.js         # L1–L56  | Zero-dep OKLCH/Hex -> WCAG 2.2 ratio verifier
└── demo/
    └── index.html                    # L1–L779 | Live Light/Dark/High-Contrast + Vision Simulator
```

| # | File | Lines | Symbol / Selector | Purpose & Reuse Mode |
|---|---|---|---|---|
| 1 | [`src/styles/tokens/primitives.css`](./src/styles/tokens/primitives.css) | `L1–L50` | `:root` (`--gray-*`, `--blue-*`, etc.) | Perceptual OKLCH primitive scales — **REUSE AS-IS** (adjust brand hue) |
| 2 | [`src/styles/tokens/semantic.css`](./src/styles/tokens/semantic.css) | `L1–L110` | `:root`, `@media (prefers-color-scheme: dark)`, `[data-theme="dark"]` | Verified Light & Dark semantic mappings — **REUSE AS-IS** |
| 3 | [`src/styles/components/surfaces.css`](./src/styles/components/surfaces.css) | `L1–L42` | `.surface-card`, `.surface-card--brand-tinted` | Layered surfaces, `color-mix()` & `forced-colors` border — **REUSE AS-IS** |
| 4 | [`src/styles/components/buttons-actions.css`](./src/styles/components/buttons-actions.css) | `L1–L65` | `.btn-primary`, `.btn-secondary`, `.badge-secondary` | Primary vs. secondary brand hierarchy — **ADAPT** |
| 5 | [`src/styles/components/status-alerts.css`](./src/styles/components/status-alerts.css) | `L1–L52` | `.alert--success`, `--warning`, `--error`, `--info` | Coordinated status trios + non-color cues — **REUSE AS-IS** |
| 6 | [`src/styles/components/forms-inputs.css`](./src/styles/components/forms-inputs.css) | `L1–L49` | `.field__input`, `[aria-invalid="true"]` | `3:1` input borders + placeholder opacity fix — **REUSE AS-IS** |
| 7 | [`src/styles/components/media-scrim.css`](./src/styles/components/media-scrim.css) | `L1–L40` | `.media-banner`, `.media-banner::after` | Worst-case media contrast scrim — **ADAPT** height/stops |
| 8 | [`src/scripts/contrast-audit.js`](./src/scripts/contrast-audit.js) | `L1–L56` | `getContrastRatio()`, `oklchToLinearSrgb()` | Automated WCAG 2.2 luminance audit script — **REUSE AS-IS** |
| 9 | [`demo/index.html`](./demo/index.html) | `L1–L779` | Interactive color workbench | Live themes, brand hue slider, CVD filters & contrast matrix — **REFERENCE** |

## Tools & Permissions

| Tool / API | Permission | Purpose | Forbidden use |
|---|---|---|---|
| `read_file` | Read-only | Inspect token stylesheets, Tailwind configs, component CSS | — |
| `write_file` / `edit_file` | Write | Author `primitives.css`, `semantic.css`, component styles | Never hardcode hex values in components |
| `bash` | Execute | Run contrast verification scripts, linters, or existing tests | Never install accessibility overlay widgets |
| `fetch_page` | Network read | Verify W3C WCAG & MDN CSS Color Level 4/5 docs | Never invent unverified URLs |

## Guardrails & Constraints

- Never reference Tier 1 primitives (`var(--gray-600)`, `var(--blue-600)`) or raw `#hex` / `oklch()` literals inside component CSS — always route through Tier 2 semantic tokens.
- Never ship a dark mode by inverting `:root` with `filter: invert(1)` or leaving light pastel status backgrounds unmapped in dark mode.
- Never round contrast ratios up (`4.49:1` fails `4.5:1`; `2.99:1` fails `3.0:1`).
- Never assume `color-mix()` preserves WCAG contrast automatically — always verify the resulting foreground/background pair.
- Never convey validation failure, system status, required fields, or inline links through color hue alone (WCAG 1.4.1).
- Never install third-party "accessibility overlay" widgets — encode compliance in tokens and semantic HTML.

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| "I'll just put `#475569` on this one caption and tokenize later." | Hardcoded literals silently break Dark Mode and High-Contrast Mode on day one. Use `var(--text-secondary)`. |
| "`var(--gray-300)` looks sleek and minimal as an `<input>` border." | At `~1.35:1` on white, low-vision users and washed-out screens cannot see where the input box is. Use `--border-control` (`≥ 3:1`, SC 1.4.11). |
| "Yellow warning text on white looks cheerful." | Pure yellow/amber `#eab308` on white is `~2.1:1`. Pair soft `--amber-100` surface with deep `--amber-800` ink (`7.49:1`). |
| "Pure `#000000` background with `#ffffff` text gives maximum 21:1 contrast in dark mode." | Causes halation/astigmatism blur on OLED displays and prevents shadows from showing elevation. Use layered dark slates (`--gray-950` / `--gray-900`) for standard dark mode. |
| "`color-mix(in srgb, ...)` works everywhere, no need for `oklch`." | Mixing in `srgb` desaturates midtones into muddy gray; `in oklch` is Baseline Widely Available and preserves perceptual chroma. |
| "Red border on invalid inputs is standard UX." | Invisible to red-green color-blind users and monochrome displays (fails SC 1.4.1). Pair with `aria-invalid="true"`, heavier border/icon, and text explanation. |

## Red Flags

Stop and remediate immediately if you detect:

- [ ] Raw `#hex`, `rgb()`, `hsl()`, or Tier 1 primitive variables inside `components/*.css` or JSX `style={{ color: '#...' }}`.
- [ ] Missing `color-scheme: light dark` on `:root` or missing dark-mode remappings for `--status-*-bg` / `--status-*-fg`.
- [ ] `color-mix()` percentages summing to `< 100%` when an opaque background/border was intended.
- [ ] Form `<input>` borders with `< 3.0:1` contrast against the adjacent canvas/card surface, or `::placeholder` left at reduced browser opacity.
- [ ] Text placed directly over `<img>` / `<video>` / bright gradients without a verified scrim or solid backplate.
- [ ] `forced-color-adjust: none` applied to UI containers, stripping Windows High Contrast accessibility.

## Verification

Run these checks using the project's tooling or [`src/scripts/contrast-audit.js`](./src/scripts/contrast-audit.js) and report **Pass / Fail / Not run (reason)**:

- [ ] **Two-tier isolation:** Zero raw `#hex`/`rgb()`/`oklch()` or Tier 1 primitive variables inside component styles
- [ ] **Light-mode text contrast (SC 1.4.3):** `--text-primary`, `--text-secondary`, `--text-on-brand`, and all four `--status-*-fg` pairs verified **≥ 4.5:1**
- [ ] **Dark-mode text contrast (SC 1.4.3):** All dark-remapped text, brand, and status pairs verified **≥ 4.5:1** without pure `#000000` halation
- [ ] **Non-text UI contrast (SC 1.4.11):** `--border-control` and `--focus-ring` verified **≥ 3.0:1** against adjacent surfaces in both Light and Dark modes
- [ ] **Placeholder & disabled hygiene:** `::placeholder` sets `opacity: 1` with `≥ 4.5:1` token
- [ ] **Non-color redundancy (SC 1.4.1):** Under `grayscale(100%)` / deuteranopia / protanopia, all status alerts, links, and form errors remain unambiguous via icons, labels, underlines, or border geometry
- [ ] **Browser chrome & `forced-colors`:** `color-scheme` declared; cards/controls retain `1px solid` structural borders when `box-shadow` is stripped in `@media (forced-colors: active)`
- [ ] **References integrity:** All 12 URLs in `URL References` verified live; all paths and line counts in `Code References` match workspace files

## See Also & Connected Front-End Pipeline

- **Master 13-Step Roadmap:** [`../FRONTEND_UI_DESIGN_SYSTEM_ROADMAP.md`](../FRONTEND_UI_DESIGN_SYSTEM_ROADMAP.md) *(Step 4 of 13 · Layer 2: Visual & Brand)*
- **Local Package Files:** [`references/urls.md`](./references/urls.md) · [`references/code-refs.md`](./references/code-refs.md) · [`demo/index.html`](./demo/index.html)
- **Previous Step (Step 3 · Layer 1):** [`../navigation-flows-system/SKILL.md`](../navigation-flows-system/SKILL.md) — Structural shells, landmarks, and active indicators ready for semantic coloring
- **Layer 1 Peers:** [`../grid-spacing-system/SKILL.md`](../grid-spacing-system/SKILL.md) · [`../visual-hierarchy-system/SKILL.md`](../visual-hierarchy-system/SKILL.md)
- **Next Pipeline Steps (Steps 5–6 · Layer 2):** [`../typography-system/SKILL.md`](../typography-system/SKILL.md) (ink hierarchy on tinted surfaces) · [`../surface-elevation-system/SKILL.md`](../surface-elevation-system/SKILL.md) (dark-mode tonal elevation & `forced-colors` borders)
- **Downstream Component & Feedback Consumers (Steps 7–9):** [`../core-ui-primitives/SKILL.md`](../core-ui-primitives/SKILL.md), [`../interactive-data-states/SKILL.md`](../interactive-data-states/SKILL.md), [`../ui-feedback-system/SKILL.md`](../ui-feedback-system/SKILL.md)
- **Audit & Token Compilation Gates (Steps 12–13):** [`../accessibility-a11y-system/SKILL.md`](../accessibility-a11y-system/SKILL.md) (WCAG `4.5:1` / `3:1` luminance math) · [`../design-systems-handoff/SKILL.md`](../design-systems-handoff/SKILL.md) (DTCG `2025.10` JSON → CSS compiler)
