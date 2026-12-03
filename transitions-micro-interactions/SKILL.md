---
name: transitions-micro-interactions
description: Engineers 60fps compositor-only UI transitions (transform & opacity), top-layer <dialog> and [popover] entry/exit animations (@starting-style, transition-behavior: allow-discrete, overlay), CSS Anchor Positioning tooltips (position-anchor + @supports fallback + WCAG 1.4.13 hover bridge), and prefers-reduced-motion collapse. Use when animating drawers, modals, popovers, tooltips, or interactive press/hover physics. Triggers on: "micro-interactions", "CSS transitions", "@starting-style", "allow-discrete", "anchor positioning", "drawer animation", "prefers-reduced-motion". Do not use for static z-index/shadow tokens (see surface-elevation-system) or optimistic mutation rollback logic (see ui-feedback-system).
license: MIT
compatibility: Modern browsers supporting CSS @layer, transform/opacity compositor animations, @starting-style, transition-behavior: allow-discrete, CSS Anchor Positioning (with @supports fallback), and @media (prefers-reduced-motion: reduce).
metadata:
  version: "2.0.0"
  author: "Senior Frontend Engineering"
  tags: [css, animations, micro-interactions, starting-style, anchor-positioning, reduced-motion]
  updated: "2026-12-03"
---

# Transitions, Top-Layer Motion & Micro-Interactions

**Transitions & micro-interactions** shape how UI elements enter, exit, and respond to user input—directing attention and communicating spatial relationships without adding sluggish wait times or layout jitter. Engineered as **compositor-safe, purposeful, and vestibular-accessible**, modern CSS handles state shifts, anchored tooltips, and top-layer drawers without brittle JavaScript timer hacks.

---

## When to Apply This Skill

- Designing **micro-interaction timing and easing scales** (`90ms–300ms`) for buttons, cards, disclosures, icons, and continuous spinners.
- Animating **top-layer drawers, `<dialog>` modals, and `popover` panels** entering from and exiting to `display: none` (`@starting-style` + `transition-behavior: allow-discrete` + `overlay` + `::backdrop`).
- Building **accessible tooltips and anchored popovers** with CSS Anchor Positioning (`anchor-name`, `position-anchor`, `position-area`, `position-try-fallbacks`) that satisfy [WCAG 2.2 SC 1.4.13](https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html).
- Auditing animations to eliminate layout thrashing (`transition: all`, `width`/`height`/`top` animations) and honor `@media (prefers-reduced-motion: reduce)`.

---

## Motion Timing, Easing & Compositor Matrix

| UI Motion Category | Target Duration | Easing Curve | Compositor Properties | Why |
| :--- | :--- | :--- | :--- | :--- |
| **Tactile press / release** (`:active`) | `90ms–120ms` | `ease-out` | `transform: scale(0.98)` | Instant acknowledgment without main-thread paint lag |
| **Tooltips, chevrons & hover shifts** | `120ms–160ms` | `ease-out` | `opacity`, `transform` (`translateY`, `rotate`) | Crisp response; never delays reading supplementary labels |
| **Drawer / `<dialog>` / popover entry** | `200ms–260ms` | `cubic-bezier(0.22, 1, 0.36, 1)` (`ease-out`) | `transform: translateX(0)`, `opacity` (+ discrete `display`, `overlay`) | Decelerates smoothly into rest so spatial origin is clear |
| **Drawer / `<dialog>` / popover exit** | `160ms–200ms` | `cubic-bezier(0.4, 0, 1, 1)` (`ease-in`) | `transform: translateX(100%)`, `opacity` (+ discrete `display`, `overlay`) | Accelerates ~20% faster than entry so dismissal never blocks work |
| **Continuous spinners / progress** | `800ms–1200ms` | `linear` **only** | `transform: rotate(360deg)` / `scaleX()` | Constant velocity avoids visible 360° loop hitches |

---

## Core Engineering Pillars

### 1. Compositor-Only Properties & Explicit Transition Lists
- **Animate on the GPU compositor**: Restrict continuous motion to `transform` (`translate`, `scale`, `rotate`) and `opacity` ([web.dev Animations Guide](https://web.dev/articles/animations-guide)). Never animate layout- or paint-triggering geometry (`width`, `height`, `top`, `left`, `margin`, `padding`).
- **Ban `transition: all`**: `transition: all` inadvertently animates padding, borders, focus outlines, and layout reflows ([CSS Awwwards 2026 Guide](https://cssawwwards.com/blog/css-transitions-animations-guide-2026)). Always enumerate exact properties (`transition-property: transform, opacity, background-color;`) ([`src/styles/components/micro-controls.css`](./src/styles/components/micro-controls.css) lines `20–24`).

### 2. Top-Layer Drawers (`@starting-style` + `allow-discrete` + `overlay`)
Slide-over drawers built on `<aside popover="auto">` or `<dialog>` jump between `display: none` and the browser's top layer ([Chrome Top-Layer Guide](https://developer.chrome.com/docs/modern-web-guidance/guides/ui-behaviors/animate-to-from-top-layer), [Smashing Magazine](https://www.smashingmagazine.com/2025/01/transitioning-top-layer-entries-display-property-css/)):
- **Include both `display` and `overlay` in `transition-property`**: Without `overlay`, the browser yanks the drawer and its `::backdrop` out of the top layer at `0ms` on close, clipping the exit slide ([MDN `overlay`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/overlay)).
- **Declare `transition-behavior: allow-discrete` separately after `transition`**: Putting `allow-discrete` inside a single `transition` shorthand causes older parsers to discard the entire declaration ([Chrome Top-Layer Guide](https://developer.chrome.com/docs/modern-web-guidance/guides/ui-behaviors/animate-to-from-top-layer)).
- **Place `@starting-style` *after* the open-state selector**: `@starting-style` has the exact same specificity as `.drawer:popover-open`; placing it before the open rule silently breaks entry animations ([MDN `@starting-style`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@starting-style)).
- **Progressive exit fallback (`getAnimations()`)**: Firefox parses `allow-discrete` before supporting `overlay` exit retention. Entry works in pure CSS everywhere; if guaranteed cross-engine exit motion is required, probe via `canTransitionDisplay()` and await `panel.getAnimations()` with `[data-closing]` before calling `.close()` / `.hidePopover()` ([`src/scripts/motion-controllers.js`](./src/scripts/motion-controllers.js) lines `16–78`).

### 3. CSS Anchor-Positioned Tooltips & WCAG 2.2 SC 1.4.13
- **Never hide critical labels behind hover**: Primary action names belong in visible button text or `aria-label`; use `role="tooltip"` referenced via `aria-describedby` strictly for supplementary clarification.
- **Pair `anchor-name` with `position-anchor` + `flip-block`**: Setting `anchor-name: --export-btn` on the trigger requires `position-anchor: --export-btn` on `.tooltip` alongside `position: fixed; position-area: top center; position-try-fallbacks: flip-block;` so the tooltip tethers to the right button and flips cleanly at viewport edges ([MDN Anchor Positioning](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Anchor_positioning)). Wrap in `@supports (position-area: top center)` over an absolute-positioned `.tooltip-group` fallback ([`src/styles/components/anchored-tooltip.css`](./src/styles/components/anchored-tooltip.css) lines `36–79`).
- **Satisfy all 3 [WCAG 2.2 SC 1.4.13](https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html) rules**:
  1. **Keyboard + Hover Parity**: Show on `@media (hover: hover)` `:hover` **and** `:focus-visible`.
  2. **Hoverable**: Keep `.tooltip:hover` visible with an invisible `::before` gap bridge so screen-magnifier users can move the pointer onto the tooltip without it vanishing.
  3. **Dismissible**: Pressing `Escape` sets `data-tooltip-dismissed="true"` so users can clear an obscuring tooltip **without moving focus or pointer hover** ([`src/scripts/motion-controllers.js`](./src/scripts/motion-controllers.js) lines `85–104`).

### 4. Vestibular Accessibility (`prefers-reduced-motion`)
- Strip spatial translations and scales (`transform: none !important`) inside `@media (prefers-reduced-motion: reduce)` ([MDN `prefers-reduced-motion`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion)).
- Collapse durations to `0.01ms` (or a gentle `80ms` opacity dissolve) rather than `0s` when JavaScript controllers listen for `transitionend` or `getAnimations()` completion ([`src/styles/tokens/motion-tokens.css`](./src/styles/tokens/motion-tokens.css) lines `52–61`).

---

## Production Baseline: Modern HTML, CSS & Progressive JS

```html
<!-- 1. Trigger + CSS anchor-positioned tooltip (WCAG 1.4.13 compliant) -->
<span class="tooltip-group">
  <button type="button" class="icon-trigger" aria-describedby="export-tip">
    Export CSV
  </button>
  <div id="export-tip" class="tooltip" role="tooltip">
    Downloads current filtered rows
  </div>
</span>

<!-- 2. Native top-layer popover drawer with zero-timer entry/exit transitions -->
<button type="button" popovertarget="filter-drawer" class="drawer-btn">
  Filters
</button>

<aside id="filter-drawer" class="drawer" popover="auto" aria-label="Filter options">
  <div class="drawer__header">
    <h2>Filters</h2>
    <button type="button" popovertarget="filter-drawer" popovertargetaction="hide">
      Close
    </button>
  </div>
  <p>Refine results by status or date range.</p>
</aside>
```

```css
.tooltip-group { position: relative; display: inline-flex; }

.icon-trigger {
  anchor-name: --export-btn;
  min-block-size: 2.75rem;
  padding: 0.5rem 0.875rem;
  border-radius: 0.5rem;
  border: 1px solid #cbd5e1;
  background: #ffffff;
  color: #0f172a;
  font: inherit;
  cursor: pointer;
}

.tooltip {
  position: absolute;
  inset-block-end: calc(100% + 0.5rem);
  inset-inline-start: 50%;
  inline-size: max-content;
  padding: 0.375rem 0.625rem;
  border-radius: 0.375rem;
  background: #0f172a;
  color: #ffffff;
  font-size: 0.8125rem;
  opacity: 0;
  visibility: hidden;
  transform: translate(-50%, 4px);
  pointer-events: none;
  transition: opacity 150ms ease-out, transform 150ms ease-out, visibility 150ms;
  transition-behavior: allow-discrete;
}

.tooltip::before { content: ""; position: absolute; inset: auto 0 -0.6rem; block-size: 0.6rem; }

@supports (position-area: top center) {
  .tooltip {
    position: fixed;
    position-anchor: --export-btn; /* Explicitly binds to trigger's anchor-name */
    position-area: top center;
    position-try-fallbacks: flip-block;
    inset: auto;
    margin-block-end: 0.5rem;
    transform: translateY(4px);
  }
}

@media (hover: hover) {
  .icon-trigger:not([data-tooltip-dismissed="true"]):hover + .tooltip,
  .tooltip:hover {
    opacity: 1;
    visibility: visible;
    pointer-events: auto;
    transform: translateY(0);
  }
}

.icon-trigger:not([data-tooltip-dismissed="true"]):focus-visible + .tooltip {
  opacity: 1;
  visibility: visible;
  pointer-events: auto;
  transform: translateY(0);
}

.drawer {
  position: fixed;
  inset: 0 0 0 auto;
  inline-size: min(22rem, 88vw);
  block-size: 100dvh;
  margin: 0;
  padding: 1.25rem;
  border: 0;
  border-inline-start: 1px solid #e2e8f0;
  background: #ffffff;
  color: #0f172a;
  transform: translateX(100%);
  opacity: 0;
  transition-property: transform, opacity, display, overlay;
  transition-duration: 190ms, 180ms, 190ms, 190ms;
  transition-timing-function: cubic-bezier(0.4, 0, 1, 1);
  transition-behavior: allow-discrete; /* Kept separate from shorthand for parser safety */
}

.drawer:popover-open {
  transform: translateX(0);
  opacity: 1;
  transition-duration: 240ms, 200ms, 240ms, 240ms;
  transition-timing-function: cubic-bezier(0.22, 1, 0.36, 1), ease-out, linear, linear;
}

@starting-style {
  .drawer:popover-open {
    transform: translateX(100%);
    opacity: 0;
  }
}

.drawer::backdrop {
  background-color: transparent;
  transition-property: background-color, display, overlay;
  transition-duration: 220ms;
  transition-timing-function: ease-out;
  transition-behavior: allow-discrete;
}

.drawer:popover-open::backdrop { background-color: rgb(15 23 42 / 0.4); }

@starting-style {
  .drawer:popover-open::backdrop { background-color: transparent; }
}

@media (prefers-reduced-motion: reduce) {
  .tooltip, .drawer, .drawer::backdrop {
    transition-duration: 0.01ms !important;
    transform: none !important;
  }
}
```

---

## Anti-Patterns to Reject

1. **Declaring `anchor-name` without `position-anchor`**: Without `position-anchor: --export-btn` on `.tooltip`, `position-area: top center` has no anchor reference and positions relative to the viewport instead of the button.
2. **Writing `@starting-style` *before* `:popover-open` / `dialog[open]`**: Equal specificity means the open rule wins and entry animations silently vanish.
3. **Omitting `overlay` on top-layer transitions**: Causes `::backdrop` and the drawer to drop out of the top layer at `0ms` when closing.
4. **Hover-only or non-dismissible tooltips**: Violates keyboard parity (`WCAG 2.1.1`) and [WCAG 1.4.13](https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html) (`Escape` dismiss + hoverable pointer path).
5. **Animating `width`, `right`, or `transition: all` on drawers**: Forces per-frame layout recalculation and drops frame rates on mid-tier mobile devices; always slide via `transform: translateX(...)`.

---

## Verification & Audit Checklist

- [ ] **Compositor Purity**: Zero transitions animate `width`, `height`, `top`, `left`, `right`, or `all`; routine durations stay inside `90ms–300ms`.
- [ ] **Top-Layer Lifecycle**: Drawers/dialogs declare `transition-property: transform, opacity, display, overlay` with a separate `transition-behavior: allow-discrete` and `@starting-style` placed **after** the open selector.
- [ ] **Tooltip Accessibility (WCAG 1.4.13)**: Tooltips bind `position-anchor` + `position-try-fallbacks: flip-block`, appear on both `:hover` and `:focus-visible`, stay open when hovered, and dismiss on `Escape` without moving focus.
- [ ] **Reduced-Motion Guard**: `@media (prefers-reduced-motion: reduce)` neutralizes `transform` movement and collapses durations (`0.01ms`) without breaking `getAnimations()` / `transitionend` listeners.

---

## Directory & Reference Index

- **Verified Reference URLs (Chrome, MDN, Google `web.dev`, W3C WCAG 2.2, Smashing Magazine & Motion Guides)**: [`./references/urls.md`](./references/urls.md)
- **Workspace Code & Line-Number Map**: [`./references/code-refs.md`](./references/code-refs.md)
- **Modular CSS & ES Module Source**:
  - [`./src/styles/tokens/motion-tokens.css`](./src/styles/tokens/motion-tokens.css)
  - [`./src/styles/components/micro-controls.css`](./src/styles/components/micro-controls.css)
  - [`./src/styles/components/anchored-tooltip.css`](./src/styles/components/anchored-tooltip.css)
  - [`./src/styles/components/top-layer-drawer.css`](./src/styles/components/top-layer-drawer.css)
  - [`./src/scripts/motion-controllers.js`](./src/scripts/motion-controllers.js)
- **Interactive Offline Lab (Runtime CSS Feature Telemetry, Entry/Exit Curve Runner, Anchor-Positioned Tooltips & Popover/`<dialog>` Drawers)**: [`./demo/index.html`](./demo/index.html)

---

## Front-End Pipeline Position & Connected Skills

- **Master 13-Step Roadmap:** [`../FRONTEND_UI_DESIGN_SYSTEM_ROADMAP.md`](../FRONTEND_UI_DESIGN_SYSTEM_ROADMAP.md) *(Step 10 of 13 · Layer 4: Interaction & Motion)*
- **Previous Steps (Steps 3, 6–9):** [`../navigation-flows-system/SKILL.md`](../navigation-flows-system/SKILL.md) (mobile disclosure & View Transitions), [`../surface-elevation-system/SKILL.md`](../surface-elevation-system/SKILL.md) (`::after` shadow opacity lift), [`../core-ui-primitives/SKILL.md`](../core-ui-primitives/SKILL.md) (`<dialog>` & `[popover="auto"]`), [`../interactive-data-states/SKILL.md`](../interactive-data-states/SKILL.md), [`../ui-feedback-system/SKILL.md`](../ui-feedback-system/SKILL.md)
- **Next Pipeline Step (Step 11 · Layer 5):** [`../responsive-behavior-system/SKILL.md`](../responsive-behavior-system/SKILL.md) — Viewport & `@container` adaptation plus touch-target ergonomics
- **Accessibility & Token Compilation Gates (Steps 12–13):** [`../accessibility-a11y-system/SKILL.md`](../accessibility-a11y-system/SKILL.md) (`WCAG 1.4.13` hover/focus tooltip persistence & `WCAG 2.3.3` reduced motion) · [`../design-systems-handoff/SKILL.md`](../design-systems-handoff/SKILL.md) (DTCG `duration` & `cubicBezier`/`transition` tokens)
