---
name: interactive-data-states
description: Architects and implements orthogonal UI control states (Default, @media (hover: hover) Hover, :active press, dual-color 3:1 :focus-visible with WCAG 2.4.11 scroll-margin, Disabled vs discoverable aria-disabled="true") and finite async data lifecycles (aria-busy="true" double-submit locks, layout-stable Skeletons, Onboarding vs Filter Empty states, and role="alert" Error recovery). Use when wiring interactive state matrices, async forms, skeleton loaders, empty views, or error states. Triggers on: "button states", "hover focus active", "focus-visible", "aria-disabled", "loading skeleton", "aria-busy", "empty state", "error state". Do not use for base semantic HTML markup (see core-ui-primitives) or optimistic toast/undo banners (see ui-feedback-system).
license: MIT
compatibility: Modern browsers supporting CSS @layer, :focus-visible, @media (hover: hover), prefers-reduced-motion, forced-colors, scroll-margin-block, and WAI-ARIA state attributes.
metadata:
  version: "2.0.0"
  author: "Senior Frontend Engineering"
  tags: [css, ui-states, focus-visible, loading-skeleton, empty-state, error-handling, a11y]
  updated: "2026-12-03"
---

# Interactive & Asynchronous Data States Engineering System

## Overview

Prevents ambiguous controls, accidental double submissions, sticky touch-hover bugs, invisible or obscured keyboard focus rings, premature "No results" flashes, and dead-end error screens by strictly separating **two orthogonal state dimensions**:

1. **Interaction States (Input Modality & Availability)**: How an individual control responds to pointer, touch, keyboard focus, and prerequisite availability (`Default`, `Hover`, `Active`, `Focus-Visible`, `Disabled` / `aria-disabled`, and in-flight button `Loading`).
2. **Data Lifecycle States (Asynchronous Region Finite State Machine)**: How a data container transitions cleanly across `'loading' | 'populated' | 'empty-onboarding' | 'empty-filtered' | 'error'`—never boolean soup (`isLoading && isEmpty && isError`).

---

## When to Use

Use this skill when:
- Designing or auditing `:hover`, `:active`, `:focus-visible`, `:disabled`, `[aria-disabled="true"]`, and `[aria-busy="true"]` control states.
- Preventing duplicate form/API mutations while an async request is in flight.
- Building async data feeds, tables, dashboards, or search results requiring layout-stable loading skeletons, onboarding vs. filter-no-match empty states, and accessible retryable error states.
- Remediating WCAG 2.2 **SC 2.4.7 (Focus Visible)**, **SC 1.4.11 (3:1 Focus Contrast)**, **SC 2.4.11 (Focus Not Obscured)**, **SC 2.4.13 (Focus Appearance)**, or **SC 4.1.3 (Status Messages)**.

Do NOT use this skill when:
- Selecting semantic HTML tags (`<dialog>`, `<table>`, `popover`, `<label>`) -> [`../core-ui-primitives/SKILL.md`](../core-ui-primitives/SKILL.md).
- Designing OKLCH primitive color palettes or theme contrast tokens -> [`../color-token-system/SKILL.md`](../color-token-system/SKILL.md).
- Authoring fluid `clamp()` font scales or `@font-face` fallbacks -> [`../typography-system/SKILL.md`](../typography-system/SKILL.md).
- Defining z-axis `box-shadow`, concentric radii, or `backdrop-filter` tokens -> [`../surface-elevation-system/SKILL.md`](../surface-elevation-system/SKILL.md).
- Structuring 12-column page grids or spacing primitives -> [`../grid-spacing-system/SKILL.md`](../grid-spacing-system/SKILL.md).
- Architecting multi-page nav bars, breadcrumbs, or route structures -> [`../navigation-flows-system/SKILL.md`](../navigation-flows-system/SKILL.md).

---

## Verify With What the Project Has

1. Search stylesheets for destructive global resets (`*:focus { outline: none }` or `outline: 0`) and replace them with `:focus-visible` tokens.
2. Inspect async data hooks (React Query / TanStack Query, SWR, Apollo, or fetch stores) and map their status enums (`status === 'pending' | 'error' | 'success'`) directly to mutually exclusive UI branches.

---

## Orthogonal State Decision Matrices

### Matrix A: Control Interaction States

| State | CSS / HTML Selector | Visual & Timing Rule | Accessibility & Guardrail Rule |
| :--- | :--- | :--- | :--- |
| **Default** | `.action-btn` | Clear affordance; `>= 4.5:1` label contrast; `>= 44px` (`2.75rem`) target | Action-oriented verb label ("Save changes", not "Submit") |
| **Hover** | `@media (hover: hover) and (pointer: fine)` | `140ms` subtle background/border shift; `cursor: pointer` | Exclude `:disabled`, `[aria-disabled="true"]`, `[aria-busy="true"]`; **never hide essential actions behind hover** |
| **Active** | `:active` (momentary press) | `90ms` `transform: scale(0.98)` or darker press surface | Reverses immediately on pointer/key release; respect `prefers-reduced-motion` |
| **Focus** | `:focus-visible` (persistent) | `>= 2px` (`3px` recommended) solid outline + inner halo (`>= 3:1` contrast) | Add `scroll-margin-block` so sticky bars never obscure focused items (WCAG 2.4.11) |
| **Disabled** | `:disabled` vs `[aria-disabled="true"]` | `opacity: 0.55`, `cursor: not-allowed` (`GrayText` in `forced-colors`) | Use `aria-disabled="true"` + `aria-describedby` reason when users need Tab focus to learn *why* submission is blocked (suppress click in JS!) |
| **Loading** | `[aria-busy="true"]` | Inline spinner + `cursor: progress`; preserve control dimensions | Block duplicate clicks in JS while `aria-busy="true"`; announce completion politely |

### Matrix B: Data Region Finite State Machine (`DATA_STATES`)

| State Enum | Trigger Condition | UI Presentation | ARIA & Live-Region Contract |
| :--- | :--- | :--- | :--- |
| **`loading`** | Initial fetch in flight (`> 150ms`) | Layout-matched `.skeleton-row` placeholders (zero CLS) | `<section aria-live="polite" aria-busy="true">` |
| **`populated`** | `items.length > 0` | Semantic list/table/cards | `aria-busy="false"` |
| **`empty-onboarding`** | `totalItems === 0` (no active filter) | Explains feature value + primary **"+ Create first X"** CTA | `aria-busy="false"`; never flash before fetch resolves! |
| **`empty-filtered`** | `totalItems > 0 && matched === 0` | Names active query/filter + **"Clear filters"** button | `aria-busy="false"`; restores focus to search/filter or list on clear |
| **`error`** | Network / HTTP `4xx`/`5xx` failure | Non-color icon + human explanation + data-safety reassurance + **"Retry"** CTA | `aria-busy="false"`; inject error text into **pre-mounted** `role="alert"` node |

---

## Execution Protocol

### Step 1: Gate `:hover` & Differentiate Momentary `:active` from Persistent `:focus-visible`
See [`src/styles/components/interaction-states.css`](src/styles/components/interaction-states.css) (`38–58`):
- Touch browsers emulate `:hover` on tap and leave it stuck until the user taps elsewhere. Always wrap hover rules inside `@media (hover: hover) and (pointer: fine)` and guard with `:not(:disabled):not([aria-disabled="true"]):not([aria-busy="true"])`.
- `:active` confirms physical press (`90ms` `scale(0.98)`) only while the mouse button or `Space`/`Enter` key is depressed; `:focus-visible` persists until keyboard focus moves.

### Step 2: Engineer Universal Two-Color Focus Rings & Unobscured Scroll Clearance
See [`src/styles/tokens/state-tokens.css`](src/styles/tokens/state-tokens.css) (`7–14`) and [`src/styles/components/interaction-states.css`](src/styles/components/interaction-states.css) (`6–9`, `53–58`):
- A single-color blue focus ring passes on white cards (`#ffffff`) but vanishes when the same component renders over a dark blue banner (`#1e3a8a`). Combine a **`3px` outer `outline`** with a **`2px` inner `box-shadow` halo** (`>= 9:1` contrast between the two tones) so focus achieves `>= 3:1` against *every* background (Level Access / WCAG 1.4.11 & 2.4.13).
- Set `scroll-margin-block-start` equal to your sticky header height (`+ 0.75rem`) on focusable elements so `Tab` / `Shift+Tab` never traps focused controls behind sticky bars (WCAG 2.2 SC 2.4.11).

### Step 3: Choose Deliberately Between Native `disabled` and `aria-disabled="true"`
See [`src/styles/components/interaction-states.css`](src/styles/components/interaction-states.css) (`61–72`) and [`src/scripts/state-machines.js`](src/scripts/state-machines.js) (`17–38`):
- **Native `disabled`**: Removes the element from Tab order, blocks click/submit natively, and skips form serialization. Use when unavailability is self-evident (e.g., "Previous page" on Page 1).
- **`aria-disabled="true"`**: Keeps the button in keyboard Tab order so screen-reader and keyboard users can reach it and hear its `aria-describedby` explanation (e.g., *"Check confirmation box above to deploy"*). **Critical guardrail**: `aria-disabled="true"` does *not* stop clicks or keyboard activation automatically—suppress activation in your event handler and style `[aria-disabled="true"] { color: GrayText; border-color: GrayText; }` inside `@media (forced-colors: active)`.

### Step 4: Lock Duplicate Submissions & Batch Live Announcements with `aria-busy`
See [`src/scripts/state-machines.js`](src/scripts/state-machines.js) (`17–68`):
- When an async button is activated, immediately set `aria-busy="true"`, display `.action-btn__spinner` (`aria-hidden="true"`), and reject re-entrant clicks until the `Promise` settles (`finally { btn.setAttribute('aria-busy', 'false'); }`).
- On async data containers (`<section aria-live="polite">`), set `aria-busy="true"` before mutating children and flip `aria-busy="false"` only after the final DOM state is committed so screen readers announce one coherent result rather than fragmented skeleton updates.

### Step 5: Model Mutually Exclusive Data States (Skeletons, 2 Empty Types & Pre-Mounted Alerts)
See [`src/styles/components/data-lifecycle-states.css`](src/styles/components/data-lifecycle-states.css) (`1–80`) and [`demo/index.html`](demo/index.html) (`460–545`):
- **Loading**: Match skeleton row heights (`3.5rem–3.75rem`) to real rows so resolving data causes zero CLS. Disable sweeping background animations inside `@media (prefers-reduced-motion: reduce)`.
- **Empty (Never Flash Prematurely!)**: Never initialize state to `items = []` without `status = 'loading'`—flashing *"No projects"* for `400ms` before real data arrives erodes user trust (NN/G). Separate **First-Time Onboarding** (educate + create CTA) from **Filter/Search Zero-Matches** (echo query + one-click *"Clear filters"* button).
- **Error (`role="alert"` Priming Rule)**: Screen readers watch live regions for *content changes*. Keep an empty `<div id="error-live-alert" role="alert"></div>` mounted in the DOM from initial render and populate its `textContent` on failure—dynamically inserting a brand-new `<div role="alert">Error</div>` node often fails to announce (MDN). Always pair error color with an icon (`⚠`), plain-language cause, data-safety reassurance, and a concrete **Retry** action.

---

## Baseline Modern HTML & CSS Representation

See [`src/styles/components/interaction-states.css`](src/styles/components/interaction-states.css) and [`src/styles/components/data-lifecycle-states.css`](src/styles/components/data-lifecycle-states.css):

```html
<!-- Action button supporting disabled, loading, and keyboard focus states -->
<button type="button" class="action-btn" aria-busy="false" aria-disabled="false">
  <span class="action-btn__spinner" aria-hidden="true"></span>
  <span class="action-btn__label">Save changes</span>
</button>

<!-- Pre-mounted live alert container + finite-state data region -->
<div id="region-alert" role="alert"></div>
<section class="data-region" aria-live="polite" aria-busy="false">
  <div class="skeleton-list" hidden>
    <div class="skeleton-row"></div>
    <div class="skeleton-row"></div>
  </div>

  <div class="state-card" hidden>
    <h3>No matching projects</h3>
    <p>Try clearing your active filters or create a new project.</p>
    <button type="button" class="action-btn action-btn--secondary">Clear filters</button>
  </div>

  <div class="state-card state-card--error" hidden>
    <h3>⚠ Could not load projects</h3>
    <p>Network connection interrupted. Your changes are safe.</p>
    <button type="button" class="action-btn">Retry</button>
  </div>
</section>
```

```css
:is(a, button, input, select, textarea, [tabindex]):not([tabindex="-1"]) {
  scroll-margin-block-start: 4.75rem; /* WCAG 2.4.11 sticky-header clearance */
}

@media (hover: hover) and (pointer: fine) {
  .action-btn:not(:disabled):not([aria-disabled="true"]):not([aria-busy="true"]):hover {
    background: #1e40af;
  }
}

.action-btn:not(:disabled):not([aria-disabled="true"]):not([aria-busy="true"]):active {
  transform: scale(0.98);
}

.action-btn:focus-visible {
  outline: 3px solid #1d4ed8;
  outline-offset: 2px;
  box-shadow: 0 0 0 2px #ffffff; /* Two-color focus ring */
}

@media (prefers-reduced-motion: reduce) {
  .action-btn, .action-btn[aria-busy="true"] .action-btn__spinner, .skeleton-row {
    transition: none;
    animation: none;
  }
}
```

---

## Common Rationalizations & Red Flags

| Rationalization (Excuse) | Engineering Reality |
| :--- | :--- |
| *"Designers hated the click ring so we added `button:focus { outline: none }`."* | `:focus-visible` already hides focus rings on mouse clicks while preserving mandatory WCAG 2.4.7 keyboard rings. Never strip outlines globally. |
| *"`pointer-events: none` + `opacity: 0.5` disables a button cleanly."* | `pointer-events: none` only blocks mice—keyboard users can still `Tab` to the button and press `Enter`/`Space` to fire it! |
| *"Showing `'No items yet'` while `fetch()` runs is harmless."* | Premature empty states trick users into thinking their data was deleted or filters failed (NN/G). Use an explicit `'loading'` state. |
| *"Red border + `'Something went wrong'` is enough for errors."* | Fails WCAG 1.4.1 (color-only) and leaves users stranded without knowing whether local work was lost or how to recover. |

**Red Flags during code review**:
- Ungated `.btn:hover` rules causing stuck hover highlights on iOS/Android touchscreens.
- Boolean state flags (`isLoading`, `isError`, `data`) rendered without mutual exclusion, allowing a spinner and an error banner to appear simultaneously.
- `[aria-disabled="true"]` applied in JSX/HTML without a click/submit guard in JavaScript.
- Action icons or row toolbars visible *only* on `:hover` with no keyboard `:focus-within` or mobile touch access.

---

## Verification Checklist

- [ ] **Hover & Press Hygiene**: `:hover` is scoped to `@media (hover: hover) and (pointer: fine)`, never hides critical actions, and `:active` does not fire on disabled/busy controls.
- [ ] **Focus Ring & Clearance**: Every interactive element displays a `>= 2px` (`>= 3:1` dual-color) `:focus-visible` indicator and clears sticky headers/footers via `scroll-margin-block` (WCAG 2.4.11).
- [ ] **Duplicate-Submit & `aria-disabled` Guards**: Rapid double-clicks during `aria-busy="true"` execute the handler only once, and `aria-disabled="true"` suppresses activation while preserving Tab focus + explanation.
- [ ] **Finite Data States**: Async regions transition cleanly across `loading` (CLS-free skeletons), `populated`, `empty-onboarding` vs. `empty-filtered`, and `error` (pre-mounted `role="alert"` + Retry CTA) with zero premature empty flash.
- [ ] **Reduced Motion & Forced Colors**: `@media (prefers-reduced-motion: reduce)` halts shimmer/scale motion, and `@media (forced-colors: active)` styles `[aria-disabled="true"]` with `GrayText`.

---

## Verified External References

Full annotated table of **13 live-fetched & dated official/reputable URLs** (verified `2026-12-01`) in [`references/urls.md`](references/urls.md):
- **NN/G — Button States: Communicate Interaction**: [https://www.nngroup.com/articles/button-states-communicate-interaction/](https://www.nngroup.com/articles/button-states-communicate-interaction/) *(Reputable, verified 2026-12-01)*
- **NN/G — Designing Empty States in Complex Applications**: [https://www.nngroup.com/articles/empty-state-interface-design/](https://www.nngroup.com/articles/empty-state-interface-design/) *(Reputable, verified 2026-12-01)*
- **UXPin — Button States Explained: Complete Guide for 2026**: [https://www.uxpin.com/studio/blog/button-states/](https://www.uxpin.com/studio/blog/button-states/) *(Reputable, verified 2026-12-01)*
- **Level Access — Focus Indicators: WCAG Requirements & CSS Best Practices (2026)**: [https://www.levelaccess.com/blog/focus-indicators-wcag-requirements-and-best-practices/](https://www.levelaccess.com/blog/focus-indicators-wcag-requirements-and-best-practices/) *(Reputable, verified 2026-12-01)*
- **XCODX — Accessibility Best Practices (2026): Practical WCAG 2.2 Guide**: [https://xcodx.io/blog/best-practices/accessibility-best-practices](https://xcodx.io/blog/best-practices/accessibility-best-practices) *(Reputable, verified 2026-12-01)*
- **MDN — `:focus-visible`, `@media (hover)`, `aria-disabled`, `aria-busy` & `role="alert"`**: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:focus-visible](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:focus-visible), [https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-disabled](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-disabled) & [https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-busy](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-busy) *(Official, verified 2026-12-01)*
- **W3C WCAG 2.2 SC 2.4.11 & SC 2.4.13**: [https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html) & [https://www.w3.org/WAI/WCAG22/Understanding/focus-appearance.html](https://www.w3.org/WAI/WCAG22/Understanding/focus-appearance.html) *(Official, verified 2026-12-01)*

---

## Package Directory & Code Reference Map

Line-by-line index in [`references/code-refs.md`](references/code-refs.md):
- [`src/styles/tokens/state-tokens.css`](src/styles/tokens/state-tokens.css) — Universal two-color focus halo/ring, `scroll-margin` clearance, skeleton stops, and Light/Dark/`forced-colors` error trios (`1–76`).
- [`src/styles/components/interaction-states.css`](src/styles/components/interaction-states.css) — `scroll-margin-block`, `@media (hover: hover)` gating, `90ms` `:active` scale, dual-ring `:focus-visible`, `aria-disabled` (`GrayText`), and `[aria-busy="true"]` spinner (`1–108`).
- [`src/styles/components/data-lifecycle-states.css`](src/styles/components/data-lifecycle-states.css) — CLS-free `.skeleton-row` shimmer, `.state-card` empty states, `.state-card--error`, and `prefers-reduced-motion` static fallback (`1–80`).
- [`src/scripts/state-machines.js`](src/scripts/state-machines.js) — `DATA_STATES` finite enum (`5–11`), duplicate-click & `aria-disabled` guarded `wireGuardedActionButton()` (`17–38`), and `transitionDataRegion()` (`44–68`).
- [`demo/index.html`](demo/index.html) — Self-contained Interactive & Data States Lab featuring Touch-Mode (`hover: none`), Reduced-Motion & Dark-Mode toggles, dark-hero dual-color focus proof, live duplicate-submit blocker counter, focus-discoverable `aria-disabled` deploy flow, and a 5-state async Data Region machine (`1–692`).

---

## Front-End Pipeline Position & Connected Skills

- **Master 13-Step Roadmap:** [`../FRONTEND_UI_DESIGN_SYSTEM_ROADMAP.md`](../FRONTEND_UI_DESIGN_SYSTEM_ROADMAP.md) *(Step 8 of 13 · Layer 3: Components & States)*
- **Previous Step (Step 7):** [`../core-ui-primitives/SKILL.md`](../core-ui-primitives/SKILL.md) — Semantic `<button>`, `<input>`, card, and `<table>` primitives receiving these 8 interactive & async lifecycle states
- **Upstream Color & Elevation Providers (Steps 4 & 6):** [`../color-token-system/SKILL.md`](../color-token-system/SKILL.md) · [`../surface-elevation-system/SKILL.md`](../surface-elevation-system/SKILL.md)
- **Next Pipeline Step (Step 9):** [`../ui-feedback-system/SKILL.md`](../ui-feedback-system/SKILL.md) — Connects state transitions (`busy -> saved | error`) to `<= 100ms` user feedback, optimistic rollback, undo banners, and `aria-live` announcements
- **Motion, Responsive, Accessibility & Handoff Gates (Steps 10–13):** [`../transitions-micro-interactions/SKILL.md`](../transitions-micro-interactions/SKILL.md) (`90ms` press & reduced-motion), [`../responsive-behavior-system/SKILL.md`](../responsive-behavior-system/SKILL.md) (`hover: none` touch parity), [`../accessibility-a11y-system/SKILL.md`](../accessibility-a11y-system/SKILL.md) (`WCAG 2.4.11` & `2.4.13` focus clearance), [`../design-systems-handoff/SKILL.md`](../design-systems-handoff/SKILL.md) (mandatory 8-state Figma/Storybook handoff gate)
