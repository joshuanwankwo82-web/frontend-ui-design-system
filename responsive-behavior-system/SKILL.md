---
name: responsive-behavior-system
description: Architects mobile-first, intrinsic, context-aware responsive UI systems—320px zero-overflow reflow, svh/dvh dynamic viewport units, CSS @container queries (on dedicated wrapper hosts), cqi fluid typography, zero-CLS aspect-ratio/srcset media, and WCAG 2.2 touch targets (24px AA floor, 44px comfortable standard). Use when adapting widgets across main/sidebar slots, auditing 320px–1920px viewport reflow, or sizing touch targets. Triggers on: "container queries", "@container", "responsive reflow", "320px overflow", "touch targets", "44x44", "svh dvh", "responsive media". Do not use for foundational --space-* token definition (see grid-spacing-system) or @font-face fallback metrics (see typography-system).
license: MIT
compatibility: Modern browsers supporting CSS @layer, @container (inline-size & cqi units), svh/dvh, aspect-ratio, and clamp().
metadata:
  version: "2.0.0"
  author: "Senior Frontend Engineering"
  tags: [responsive, container-queries, mobile-first, touch-targets, aspect-ratio, wcag-reflow]
  updated: "2026-12-03"
---

# Responsive Behavior, Container Queries & Touch-Target System

**Responsive behavior** governs how layouts, media, and interactive hit areas adapt cleanly across phones (`320px+`), tablets, laptops, and ultra-wide monitors—without duplicating markup, breaking layout stability (`CLS <= 0.1`), blocking `200%–400%` browser zoom, or shrinking tap targets. Treat responsive engineering as **mobile-first, intrinsic, and slot-aware**.

---

## When to Apply This Skill

- Structuring **mobile-first page shells** from `320px` single-column reflow ([WCAG 2.2 SC 1.4.10](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html)) up to multi-column workspace + sidebar layouts using `rem`-based `@media` queries and `svh` / `dvh` viewport units.
- Building **reusable components** (metric cards, media tiles, callouts, dashboard widgets) that adapt to their **actual slot width** via CSS Container Queries (`container-type: inline-size` + `@container`) whether placed in a narrow sidebar or wide main canvas.
- Authoring **intrinsic fluid grids, zoom-safe `clamp()` typography/spacing, and zero-CLS responsive images** (`width`/`height` + `aspect-ratio` + `srcset`/`sizes`).
- Sizing **touch and pointer hit areas** around `44x44px` (`2.75rem`) comfortable ergonomics ([WCAG 2.5.5](https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html)) with [WCAG 2.2 SC 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) (`24x24px` + spacing) as the hard floor.

---

## Architectural Decision Matrix: Which Responsive Mechanism Owns What?

| Layout / Adaptation Job | Correct CSS / HTML Mechanism | Why (Ref: [Scrimba 2026](https://scrimba.com/articles/responsive-web-design-a-complete-guide-2026-2/), [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Containment/Container_queries)) |
| :--- | :--- | :--- |
| **Page-level shell** (nav collapse, main + rail columns) | `@media (min-width: 64rem)` (or `(width >= 64rem)`) | Responds to macro viewport width AND scales breakpoints when user raises root font size |
| **Reusable component** (card in main column vs. narrow rail) | `.card-container { container-type: inline-size }` + `@container (min-width: 26rem)` | Adapts to the component's **actual slot width**, independent of viewport width |
| **Equal-weight card grids** | `grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr))` | Wraps columns intrinsically with **zero media queries** and zero `<16rem` overflow |
| **One-dimensional action bars / tag clusters** | `display: flex; flex-wrap: wrap; gap: 0.5rem;` | Wraps cleanly while preserving `>= 8px` anti-mis-tap spacing |
| **Full-height mobile hero vs. app drawer** | `min-block-size: 100svh` (hero) / `block-size: 100dvh` (drawer) | Prevents `100vh` clipping behind mobile browser address/toolbar chrome ([web.dev](https://web.dev/blog/viewport-units)) |
| **Fluid type & gutters** | `clamp(0.95rem, 0.9rem + 0.25vw, 1.125rem)` (or `rem + cqi`) | Smoothly interpolates while preserving `200%` zoom scaling ([WCAG 1.4.4](https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html)) |

---

## Core Engineering Pillars

### 1. Mobile-First Progression, `320px` Reflow & Dynamic Viewport Units
- **Permissive viewport meta**: Always include `<meta name="viewport" content="width=device-width, initial-scale=1">`. **Never** add `maximum-scale=1` or `user-scalable=no` ([MediaPlus 2026 Checklist](https://mediaplusdigital.com.my/responsive-web-design-best-practices/), [WCAG 1.4.4](https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html)).
- **Start at `320px` with `minmax(0, 1fr)`**: Base CSS handles `320px–360px` single-column flow (`1280px` desktop at `400%` zoom per [WCAG 1.4.10](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html)). Use `minmax(0, 1fr)` and `min-inline-size: 0` on Grid/Flex children so long strings, `<pre>` blocks, or nested grids never blow out column width ([`src/styles/components/workspace-shell.css`](./src/styles/components/workspace-shell.css) lines `8–28`).
- **Replace raw `100vh` with `svh` / `dvh`**: On mobile browsers, `100vh` equals the *large* viewport (`lvh`), hiding bottom buttons behind expanded toolbars. Use `100svh` for static hero sections (zero resize jump on scroll) and `100dvh` for drawers/sheets that track live visible height ([web.dev Viewport Units](https://web.dev/blog/viewport-units)).

### 2. Container Queries (`@container`) — Four Non-Negotiable Rules
1. **A container cannot query itself**: `@container` measures the nearest containment **ancestor**; query `.metric-card` inside `.card-container`, never `.card-container` itself ([MDN Container Queries](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Containment/Container_queries)).
2. **Keep `container-type: inline-size` off bare CSS Grid tracks when needed—use a dedicated wrapper**: Wrapping `<article class="metric-card">` inside `<div class="card-container">` isolates inline size containment cleanly inside auto-fit grids and sidebars ([`src/styles/components/container-metric-card.css`](./src/styles/components/container-metric-card.css) lines `9–34`).
3. **Never pass `var(--bp)` inside `@container (...)` conditions**: CSS custom properties are not evaluated in `@container (min-width: ...)` conditions and fail silently—always write literal `rem` / `em` thresholds (`@container (min-width: 26rem)`).
4. **Pair `cqi` with a `rem` floor**: `clamp(1.25rem, 1rem + 2.4cqi, 1.85rem)` scales numbers with card width while honoring browser zoom.

### 3. Intrinsic Fluid Tracks, Zoom-Safe `clamp()` & Zero-CLS Media
- **Guard `minmax()` against narrow slots**: Always write `minmax(min(100%, 16rem), 1fr)` rather than `minmax(16rem, 1fr)`—otherwise any slot narrower than `16rem` (`256px` inside `320px` with padding) overflows horizontally!
- **Avoid W3C Failure F94 on `clamp()`**: Sizing text purely in `vw` (`font-size: 3vw`) freezes text size when users zoom to `200%`. Always include a `rem` term (`0.9rem + 0.25vw`) ([Scrimba Guide](https://scrimba.com/articles/responsive-web-design-a-complete-guide-2026-2/)).
- **Eliminate media CLS (`<= 0.1`)**: Pair intrinsic `width` and `height` HTML attributes with CSS `aspect-ratio` and responsive `srcset` + slot-accurate `sizes` (or `<picture>` for art direction) so space is reserved before bytes arrive ([MDN Responsive Images](https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Responsive_images), [web.dev Optimize CLS](https://web.dev/articles/optimize-cls)).

### 4. Ergonomic Touch Targets & Invisible Hit-Box Expansion
- **Target `44x44px` (`2.75rem`), enforce `24x24px` (`1.5rem`) floor**: Give primary buttons, menu rows, and standalone actions `min-block-size: 2.75rem; min-inline-size: 2.75rem;` ([WCAG 2.5.5](https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html), [Accessibility.com](https://www.accessibility.com/glossary/touch-target)), never dropping below [WCAG 2.2 SC 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) (`24x24` CSS px) with `>= 0.5rem` (`8px`) `gap` between neighbors.
- **Dense toolbar trick (`::after` hit-area expansion)**: When a visual icon button must stay `2rem x 2rem` (`32px`), add `position: relative` and an `::after { content: ""; position: absolute; inset: -0.375rem; }` pseudo-element to expand its real tap area to `44x44px` without bloating visual chrome ([`src/styles/components/media-and-targets.css`](./src/styles/components/media-and-targets.css) lines `45–64`).

---

## Production Baseline: Modern HTML & CSS Implementation

```html
<div class="workspace">
  <main class="workspace__main">
    <div class="card-shelf">
      <!-- Non-grid-item wrapper acts as the container query host -->
      <div class="card-container">
        <article class="metric-card">
          <div class="metric-card__body">
            <h2 class="metric-card__title">Weekly Active Sessions</h2>
            <p class="metric-card__value">48,920</p>
          </div>
          <button type="button" class="metric-card__action">Inspect</button>
        </article>
      </div>
    </div>
  </main>

  <aside class="workspace__rail" aria-label="Secondary summary">
    <div class="card-container">
      <article class="metric-card">
        <div class="metric-card__body">
          <h2 class="metric-card__title">Conversion Rate</h2>
          <p class="metric-card__value">4.6%</p>
        </div>
        <button type="button" class="metric-card__action">Inspect</button>
      </article>
    </div>
  </aside>
</div>
```

```css
/* 1. Mobile-first page shell (320px single-column -> 64rem main + rail) */
.workspace {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: clamp(1rem, 0.75rem + 1.5vw, 2rem);
  padding-inline: clamp(1rem, 0.75rem + 1.8vw, 2rem);
  max-inline-size: 90rem;
  margin-inline: auto;
}

@media (min-width: 64rem) {
  .workspace {
    grid-template-columns: minmax(0, 1fr) minmax(18rem, 22rem);
    align-items: start;
  }
}

.workspace__main,
.workspace__rail {
  min-inline-size: 0;
}

/* 2. Intrinsic auto-wrapping shelf (zero overflow below 16rem) */
.card-shelf {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
  gap: 1rem;
}

/* 3. Container query host & slot-aware component */
.card-container {
  container-type: inline-size;
  container-name: metric-slot;
  min-inline-size: 0;
}

.metric-card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 1rem;
  padding: 1rem;
  border: 1px solid #e2e8f0;
  border-radius: 0.75rem;
  background: #ffffff;
}

@container metric-slot (min-width: 26rem) {
  .metric-card {
    flex-direction: row;
    align-items: center;
  }
}

.metric-card__title {
  margin: 0;
  font-size: clamp(0.95rem, 0.9rem + 0.25vw, 1.125rem);
}

.metric-card__value {
  margin: 0.25rem 0 0;
  font-size: clamp(1.25rem, 1rem + 2.4cqi, 1.75rem);
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}

/* 4. Ergonomic touch target (>= 44x44px / 2.75rem) + dual-ring focus */
.metric-card__action {
  min-block-size: 2.75rem;
  min-inline-size: 2.75rem;
  padding-inline: 1rem;
  border: 1px solid #cbd5e1;
  border-radius: 0.5rem;
  background: #f8fafc;
  color: #0f172a;
  font: 600 0.9375rem/1 system-ui, sans-serif;
  cursor: pointer;
}

.metric-card__action:focus-visible {
  outline: 3px solid #1d4ed8;
  outline-offset: 2px;
  box-shadow: 0 0 0 2px #ffffff;
}
```

---

## Anti-Patterns to Reject

1. **Styling reusable cards with `@media` instead of `@container`**: Breaks immediately when the same card is dropped into a `20rem` sidebar rail on a `1440px` desktop monitor.
2. **Querying the container element itself or using `var(--bp)` inside `@container (...)`**: Both fail silently in CSS—always query a child inside an ancestor `.card-container` using literal `rem` units.
3. **Writing `minmax(16rem, 1fr)` without `min(100%, ...)` or omitting `minmax(0, 1fr)`**: Causes horizontal page scrollbars at `320px` (`WCAG 1.4.10` failure).
4. **Pure viewport font sizing (`font-size: 2.5vw`) or `user-scalable=no`**: Prevents low-vision users from scaling text to `200%` (`WCAG 1.4.4` / Failure `F94`).
5. **Dimensionless `<img>` tags or raw `100vh` mobile drawers**: Causes jarring post-load layout shifts (`CLS > 0.1`) and clips sticky mobile footer actions behind browser chrome.

---

## Verification & Audit Checklist

- [ ] **320px Reflow & 200% Zoom**: Sweeping viewport width from `320px` to `1920px` produces `0px` unintended horizontal page scroll (`documentElement.scrollWidth <= clientWidth`), and `clamp()` tokens include `rem`.
- [ ] **Slot-Aware Component Reuse**: Dropping `.card-container > .metric-card` into both a wide main column (`>= 26rem`) and a narrow rail (`< 26rem`) renders horizontal vs. stacked layouts simultaneously with identical HTML.
- [ ] **Zero-CLS Media**: Every `<img>` / `<video>` declares `width` + `height` or `aspect-ratio` alongside `srcset` + `sizes` where multi-resolution assets exist.
- [ ] **Touch Target Ergonomics**: Primary interactive controls measure `>= 44x44` CSS px (`2.75rem`)—or expand compact icons via `::after`—and zero non-exempt controls fall below `24x24` CSS px (`WCAG 2.5.8`).

---

## Directory & Reference Index

- **Verified Reference URLs (W3C WCAG 2.2, MDN, Google `web.dev`, Scrimba, MediaPlus, Lovable & Accessibility.com)**: [`./references/urls.md`](./references/urls.md)
- **Workspace Code & Line-Number Map**: [`./references/code-refs.md`](./references/code-refs.md)
- **Modular CSS & ES Module Source**:
  - [`./src/styles/tokens/responsive-tokens.css`](./src/styles/tokens/responsive-tokens.css)
  - [`./src/styles/components/workspace-shell.css`](./src/styles/components/workspace-shell.css)
  - [`./src/styles/components/container-metric-card.css`](./src/styles/components/container-metric-card.css)
  - [`./src/styles/components/media-and-targets.css`](./src/styles/components/media-and-targets.css)
  - [`./src/scripts/responsive-inspector.js`](./src/scripts/responsive-inspector.js)
- **Interactive Offline Lab (320px->Full Stage Switcher, Simultaneous Main vs. Rail `@container` Telemetry, Zero-CLS `srcset` Media & 44px Hit-Box Visualizer)**: [`./demo/index.html`](./demo/index.html)

---

## Front-End Pipeline Position & Connected Skills

- **Master 13-Step Roadmap:** [`../FRONTEND_UI_DESIGN_SYSTEM_ROADMAP.md`](../FRONTEND_UI_DESIGN_SYSTEM_ROADMAP.md) *(Step 11 of 13 · Layer 5: Responsiveness & Accessibility)*
- **Previous Steps Audited & Adapted (Steps 1, 3, 5, 6, 7, 10):** [`../grid-spacing-system/SKILL.md`](../grid-spacing-system/SKILL.md) (macro CSS Grid tracks), [`../navigation-flows-system/SKILL.md`](../navigation-flows-system/SKILL.md) (desktop masthead -> mobile drawer), [`../typography-system/SKILL.md`](../typography-system/SKILL.md) (zoom-safe `clamp(rem, rem + vw, rem)`), [`../surface-elevation-system/SKILL.md`](../surface-elevation-system/SKILL.md) (`aspect-ratio` media frames), [`../core-ui-primitives/SKILL.md`](../core-ui-primitives/SKILL.md), [`../transitions-micro-interactions/SKILL.md`](../transitions-micro-interactions/SKILL.md)
- **Next Pipeline Step (Step 12 · Layer 5 Peer):** [`../accessibility-a11y-system/SKILL.md`](../accessibility-a11y-system/SKILL.md) — Unplugged-mouse keyboard walkthrough, ARIA form error chaining, and WCAG 2.2 AA contrast verification
- **Final System Packaging & Release Gate (Step 13 · Layer 6):** [`../design-systems-handoff/SKILL.md`](../design-systems-handoff/SKILL.md) — Encodes `320px` reflow and `>= 44px` target rules into the 5-Point Handoff Gate
