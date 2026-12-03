---
name: core-ui-primitives
description: Architects and implements native-first, accessible HTML/CSS core UI primitives—Buttons (canonical .ds-btn, explicit type, 44px targets, aria-pressed), Form Fields (<label for>, 1rem zoom-safe inputs, autocomplete, aria-invalid + aria-describedby), Cards (stretched ::after primary link), Modals (top-layer <dialog>, showModal(), closedby), Data Tables (<caption>, <th scope>, keyboard-scrollable wrapper), Popover menus ([popover="auto"]), and non-color-only Badges. Use when building component libraries, forms, dialogs, menus, cards, or tables. Triggers on: "UI primitives", "accessible button", "form input", "card stretched link", "native dialog", "popover menu", "data table", "status badge". Do not use for async loading/empty/skeleton lifecycles (see interactive-data-states), toast/undo feedback (see ui-feedback-system), or OKLCH palette math (see color-token-system).
license: MIT
compatibility: Modern browsers supporting CSS @layer, HTML5 <dialog>, showModal(), Popover API (popover / popovertarget), :focus-visible, :has(), and overscroll-behavior.
metadata:
  version: "2.0.0"
  author: "Senior Frontend Engineering"
  tags: [html, css, ui-primitives, accessibility, dialog, popover, forms, tables, cards, buttons]
  updated: "2026-12-03"
---

# Native-First Core UI Primitives System

## Overview

Establishes the seven foundational interactive and display primitives of a frontend interface—**Buttons, Inputs, Cards, Modals, Tables, Dropdowns/Popovers, and Badges**—engineered as **native-first, zero-fragility HTML & CSS primitives**.

Follow the **First Rule of ARIA and Platform Primitives**: choose semantic HTML elements and native browser top-layer APIs (`<button>`, `<label>`, `<dialog>`, `<table>`, `<select>`, `popover`, `commandfor` / `command`) before writing custom `role="..."` scaffolding, manual `z-index` portals, or JavaScript focus traps.

---

## When to Use

Use this skill when:
- Building or auditing design-system primitives (`Button`, `Field`/`Input`, `Select`, `Card`, `Dialog`/`Modal`, `PopoverMenu`, `DataTable`, `Badge`).
- Replacing `<div onClick>` buttons, placeholder-only inputs, full-card `<a href>` wrappers, custom `<div>` modal portals, or hover-only dropdowns with native HTML APIs.
- Wiring accessible inline form validation (`aria-invalid` + hint-preserving `aria-describedby`), mobile virtual keyboards (`inputmode` + `autocomplete`), or responsive scrollable data tables.

Do NOT use this skill when:
- Designing OKLCH primitive ramps or dark-mode contrast math -> [`../color-token-system/SKILL.md`](../color-token-system/SKILL.md).
- Defining fluid `clamp()` font scales or `@font-face` fallbacks -> [`../typography-system/SKILL.md`](../typography-system/SKILL.md).
- Authoring multi-layer `box-shadow`, concentric radii, or `backdrop-filter` tokens -> [`../surface-elevation-system/SKILL.md`](../surface-elevation-system/SKILL.md).
- Structuring 12-column macro page grids or container queries -> [`../grid-spacing-system/SKILL.md`](../grid-spacing-system/SKILL.md).
- Designing app-level navigation hierarchies, breadcrumbs, or `tablist` flows -> [`../navigation-flows-system/SKILL.md`](../navigation-flows-system/SKILL.md).

---

## Verify With What the Project Has

Before creating new primitive components:
1. Check existing component wrappers (`components/ui/*`), form libraries, and CSS token names so new primitives inherit project tokens cleanly.
2. Check target browser matrix for **Invoker Commands (`commandfor` / `command`, Baseline Dec 2025)** and **`<dialog closedby>`**—include the 20-line progressive fallback in [`src/scripts/primitives-enhancements.js`](src/scripts/primitives-enhancements.js) (`8–33`) if older browsers must be supported.

---

## Core Primitive & Platform API Decision Matrix

| User Intent | Native Primitive | Mandatory Attributes / Structure | Never Use |
| :--- | :--- | :--- | :--- |
| **In-page action, toggle, or overlay trigger** | `<button>` | Explicit `type="button\|submit\|reset"`, `min-block-size: 2.75rem` (`44px`), `aria-pressed` (toggle) or `commandfor`/`popovertarget` | `<div onClick>`, `<a href="#">` |
| **Route / URL navigation** | `<a href="...">` | Valid destination `href`, descriptive link text | `<button onClick={() => router.push(...)}>` |
| **Data entry & validation** | `<input>`, `<textarea>`, `<select>` | Explicit `<label for="id">`, `name`, `autocomplete`, matching `type` + `inputmode`, `aria-describedby`, `aria-invalid` | Placeholder-as-label, `<input type="number">` for PINs/ZIPs |
| **Summary item with primary destination** | `<article class="card">` (or `<li>` in `<ul>`) | Heading link `<h2><a href="...">` stretched via `::after`; secondary buttons at `position: relative; z-index: 2` | Wrapping the entire multi-element card inside `<a href="...">` |
| **Blocking confirmation or focused task** | `<dialog>` via `showModal()` or `command="show-modal"` | `aria-labelledby`, `closedby="closerequest"` (or `"any"` / `"none"`), `<form method="dialog">`, `overscroll-behavior: contain` | `<div role="dialog" aria-modal="true">`, `<dialog open>`, `body { overflow: hidden }` |
| **Single value choice vs. action menu** | `<select>` (value) or `[popover="auto"]` (menu) | `<button popovertarget="id">` + `<ul id="..." popover="auto">`; non-hover click/tap & keyboard triggers | Hover-only CSS `:hover` dropdown menus |
| **2D structured dataset** | `<table>` inside `.table-wrap` | `<caption>`, `<thead>`, `<tbody>`, `<th scope="col">`, `<th scope="row">`, `tabindex="0"` scroll region | CSS `<div>` fake tables or `<table>` used for page layout |
| **Concise status / count tag** | `<span class="badge">` | 1–2 words + subtle border + decorative dot/icon marked `aria-hidden="true"` | Color-only status dots with no visible/accessible text |

---

## Execution Protocol by Primitive

### 1. Buttons (`<button>`)
See [`src/styles/components/buttons-and-badges.css`](src/styles/components/buttons-and-badges.css) (`4–59`):
- **Action vs. Navigation**: `<button>` mutates state, submits forms, or opens overlays; `<a href>` changes URLs.
- **Explicit `type`**: Unspecified `<button>` defaults to `type="submit"` inside `<form>`, causing accidental submissions. Always declare `type="button"`, `type="submit"`, or `type="reset"`.
- **Target Size**: Size interactive buttons to `min-block-size: 2.75rem` (`44px`, WCAG 2.5.5 comfortable touch standard; never below `24x24px` WCAG 2.5.8 AA).
- **Stateful & Declarative Attributes**: Use `aria-pressed="true|false"` for stateful toggles (e.g., Mute, Pin), `aria-expanded` for custom disclosures, `popovertarget` for popovers, and `commandfor="dialog-id" command="show-modal"` for modal `<dialog>` triggers.

### 2. Form Inputs (`<label>`, `<input>`, `<textarea>`, `<select>`)
See [`src/styles/components/form-fields.css`](src/styles/components/form-fields.css) (`1–56`) and [`src/scripts/primitives-enhancements.js`](src/scripts/primitives-enhancements.js) (`39–55`):
- **Explicit `<label for="...">`**: Pair every control with a persistent `<label for="id">`. Placeholders vanish on typing and fail as labels.
- **Mobile Keypads & Autofill**: Set `autocomplete` tokens (`email`, `name`, `one-time-code`, `current-password` per WCAG 1.3.5) and match `inputmode`. For PINs, OTPs, credit cards, and postal codes, use `<input type="text" inputmode="numeric" pattern="[0-9]*">`—never `type="number"` (which strips leading zeros and increments values on scroll wheel). Keep font size `>= 1rem` (`16px`) to prevent iOS Safari focus auto-zoom.
- **Error Wiring**: Initialize `aria-invalid="false"` and keep `<p id="field-error" hidden></p>`. On validation failure, set `aria-invalid="true"`, unhide the error with an icon/prefix + clear fix instructions, append the error `id` to `aria-describedby` **without overwriting existing hint IDs**, and `.focus()` the first invalid field.

### 3. Cards (`<article>` / `<li>` + Stretched `::after` Link)
See [`src/styles/components/cards.css`](src/styles/components/cards.css) (`1–71`):
- Group peer cards inside `<ul class="card-list"><li><article class="card">...` so screen readers announce list length and item boundaries.
- **Never wrap an entire multi-element card in `<a>`**: Assistive technologies concatenate the heading, metadata, badges, and paragraphs into one giant verbose link name, and HTML forbids nesting secondary `<button>` or `<a>` controls inside an `<a>`.
- Stretch the heading link's pseudo-element (`h2 a::after { position: absolute; inset: 0; z-index: 1; }`), project keyboard focus onto the card shell via `.card:has(.card__title a:focus-visible)`, and elevate secondary card buttons via `.card__actions { position: relative; z-index: 2; }`.

### 4. Modal Dialogs (`<dialog>` + `showModal()`)
See [`src/styles/components/dialogs-and-popovers.css`](src/styles/components/dialogs-and-popovers.css) (`1–32`):
- Open blocking modals exclusively with `dialog.showModal()` or `<button type="button" commandfor="id" command="show-modal">`—never by toggling the HTML `open` attribute or `dialog.show()` (which leaves background content interactive and outside the top layer).
- **Mandatory Omissions (Chrome `modern-web-guidance`)**: Do **not** add `role="dialog"`, `aria-modal="true"`, or `tabindex` on `<dialog>`—native `showModal()` supplies dialog semantics, background inertness, `Esc` / Android back-gesture dismissal, and focus return automatically.
- **Dismissal Policy (`closedby`)**: Use `closedby="closerequest"` (Esc + explicit buttons, default for `showModal()`), `closedby="any"` (adds backdrop light-dismiss), or `closedby="none"` (unsaved-changes guard). Use `<form method="dialog">` with `<button type="submit" value="cancel|confirm">` to close without page reload and inspect `dialog.returnValue`.
- **Scroll-Chaining Lock (Zero Layout Shift)**: Prevent background scrolling via `dialog:modal { overscroll-behavior: contain; }` + `dialog::backdrop { overflow: hidden; overscroll-behavior: contain; }`—never mutate `body { overflow: hidden }`, which shifts layout when the scrollbar disappears.

### 5. Structured Data Tables (`<table>`)
See [`src/styles/components/data-tables.css`](src/styles/components/data-tables.css) (`1–58`):
- Reserve `<table>` strictly for 2D relational datasets. Always include `<caption>` (accessible table name), `<thead>` with `<th scope="col">`, and `<tbody>` using `<th scope="row">` for each row's primary identifier.
- Right-align numeric/currency columns (`text-align: end; font-variant-numeric: tabular-nums lining-nums`).
- Wrap wide tables in `<div class="table-wrap" tabindex="0" role="region" aria-labelledby="caption-id">` (`overflow-x: auto`) so keyboard-only users can scroll horizontally with Arrow keys.

### 6. Dropdowns (`<select>` vs. Top-Layer `[popover]`)
See [`src/styles/components/dialogs-and-popovers.css`](src/styles/components/dialogs-and-popovers.css) (`34–75`) and [`src/scripts/primitives-enhancements.js`](src/scripts/primitives-enhancements.js) (`60–81`):
- For single-value form choices, prefer native `<select>` (OS-native wheel/sheet on mobile, zero JS bundle, instant typeahead).
- For action menus, filters, or rich pickers, pair `<button type="button" popovertarget="menu-id">` with `<ul id="menu-id" popover="auto">`. The browser promotes `[popover]` to the top layer (escaping `overflow: hidden` ancestors), handles click-outside light-dismiss and `Esc`, and restores focus. Never gate dropdowns behind `:hover` alone.

### 7. Badges (`.badge`)
See [`src/styles/components/buttons-and-badges.css`](src/styles/components/buttons-and-badges.css) (`62–98`):
- Keep labels concise (`1–2` words: `Active`, `Pending`, `Blocked`, or compact count `12`).
- Never convey status by color alone (WCAG 1.4.1): pair background/text/border contrast with explicit status text or shape, and silence decorative indicator dots (`<span class="badge__dot" aria-hidden="true"></span>`).

---

## Baseline Modern HTML & CSS Representation

See [`src/styles/components/`](src/styles/components/) and [`demo/index.html`](demo/index.html):

```html
<!-- 1. Labeled Input with mobile keyboard hints & error container -->
<div class="field">
  <label for="work-email">Work email</label>
  <input
    id="work-email"
    name="email"
    type="email"
    inputmode="email"
    autocomplete="email"
    aria-describedby="email-error"
    aria-invalid="false"
  />
  <p id="email-error" class="field__error" hidden></p>
</div>

<!-- 2. Declarative Invoker Command button (44px touch target) -->
<button type="button" class="btn btn--primary" commandfor="invite-dialog" command="show-modal">
  Invite member
</button>

<!-- 3. Card with non-color-only badge & stretched primary link -->
<article class="card">
  <div class="card__header">
    <h2 class="card__title"><a href="/projects/design-system">Design System</a></h2>
    <span class="badge badge--active"><span class="badge__dot" aria-hidden="true"></span>Active</span>
  </div>
  <p class="card__meta">Updated today</p>
</article>

<!-- 4. Native Top-Layer Modal Dialog -->
<dialog id="invite-dialog" class="dialog" closedby="closerequest" aria-labelledby="dialog-title">
  <h2 id="dialog-title">Invite team member</h2>
  <form method="dialog">
    <button type="submit" value="cancel" class="btn">Cancel</button>
    <button type="submit" value="confirm" class="btn btn--primary">Send invite</button>
  </form>
</dialog>

<!-- 5. Accessible Data Table inside focusable scroll region -->
<div class="table-wrap" tabindex="0" role="region" aria-labelledby="role-caption">
  <table class="data-table">
    <caption id="role-caption">Team role summary</caption>
    <thead>
      <tr>
        <th scope="col">Member</th>
        <th scope="col">Role</th>
        <th scope="col">Status</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">Ada Lovelace</th>
        <td>Staff Engineer</td>
        <td><span class="badge badge--active">Active</span></td>
      </tr>
    </tbody>
  </table>
</div>
```

---

## Common Rationalizations & Red Flags

| Rationalization (Excuse) | Engineering Reality |
| :--- | :--- |
| *"Wrapping `<a href>` around the whole `<article>` card is valid HTML5."* | Screen readers read the entire card body as a single run-on link label, and adding any secondary button inside the card breaks HTML parsing. |
| *"`placeholder='Work email'` looks cleaner than a visible `<label>`."* | Placeholders disappear as soon as the user types, fail low-vision contrast defaults, and hurt cognitive recall. Always render `<label for="...">`. |
| *"`<input type='number'>` is right for 6-digit OTPs and ZIP codes."* | `type="number"` represents mathematical quantities—it strips leading zeros (`01923`) and changes digits on trackpad scroll. Use `type="text" inputmode="numeric"`. |
| *"We need `body { overflow: hidden }` when opening a modal."* | Mutating `<body>` causes scrollbar-width layout shift and breaks scroll position on iOS; `dialog:modal` + `dialog::backdrop { overflow: hidden; overscroll-behavior: contain; }` locks background scroll cleanly. |

**Red Flags during code review**:
- `<button>` inside `<form>` missing an explicit `type` attribute.
- `<div onClick>` or `<span role="button">` lacking `tabindex="0"` and `Enter`/`Space` key handlers where native `<button>` works directly.
- `<dialog open>` hardcoded in markup or opened with `.show()` for a blocking modal.
- `<table>` missing `<caption>` or `<th scope="col|row">`.
- Dropdown menus triggered solely via CSS `:hover` with no keyboard/touch `popover` or click state.

---

## Verification Checklist

- [ ] **Buttons**: Every `<button>` declares explicit `type`, measures `>= 44x44px` (`2.75rem`) on primary actions (`>= 24x24px` AA floor), and exposes visible `:focus-visible` outlines.
- [ ] **Inputs**: Every control has a programmatic `<label for="id">`, `autocomplete` + matching `inputmode`, `>= 1rem` mobile font size, and hint-preserving `aria-describedby` + `aria-invalid` error state.
- [ ] **Cards**: Zero full-card `<a>` wrappers; primary link uses `::after` stretched hit box and secondary actions sit at `position: relative; z-index: 2`.
- [ ] **Modals & Popovers**: Blocking modals use `<dialog>` + `showModal()` (or `command="show-modal"` with fallback), `aria-labelledby`, `overscroll-behavior: contain`, and restore focus to the invoker on `Esc` / close.
- [ ] **Tables & Badges**: Data tables include `<caption>`, `<th scope="col|row">`, and keyboard-scrollable `.table-wrap`; badges pair color with concise text and `aria-hidden="true"` on decorative dots.

---

## Verified External References

Full annotated table of **14 live-fetched & dated official/reputable URLs** (verified `2026-12-01`) in [`references/urls.md`](references/urls.md):
- **W3C WAI-ARIA APG — Patterns**: [https://www.w3.org/WAI/ARIA/apg/patterns/](https://www.w3.org/WAI/ARIA/apg/patterns/) *(Official, verified 2026-12-01)*
- **GoogleChrome `modern-web-guidance` — Dialog & Popover Guide**: [https://github.com/GoogleChrome/modern-web-guidance/blob/main/skills/modern-web-guidance/guides/ui-components/dialog.md](https://github.com/GoogleChrome/modern-web-guidance/blob/main/skills/modern-web-guidance/guides/ui-components/dialog.md) *(Official, verified 2026-12-01)*
- **Orange Digital Accessibility Guidelines — Modal Dialogs (2026)**: [https://a11y-guidelines.orange.com/en/articles/modal-dialogs/](https://a11y-guidelines.orange.com/en/articles/modal-dialogs/) *(Reputable, verified 2026-12-01)*
- **BrowserStack — Design Accessibility Checklist (2026)**: [https://www.browserstack.com/accessibility-testing/design/accessibility-checklist](https://www.browserstack.com/accessibility-testing/design/accessibility-checklist) *(Reputable, verified 2026-12-01)*
- **MDN — `<dialog>`, `<button>`, Invoker Commands & Popover API**: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dialog](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dialog), [https://developer.mozilla.org/en-US/docs/Web/API/Invoker_Commands_API](https://developer.mozilla.org/en-US/docs/Web/API/Invoker_Commands_API) & [https://developer.mozilla.org/en-US/docs/Web/API/Popover_API](https://developer.mozilla.org/en-US/docs/Web/API/Popover_API) *(Official, verified 2026-12-01)*
- **Inclusive Components — Cards**: [https://inclusive-components.design/cards/](https://inclusive-components.design/cards/) *(Reputable, verified 2026-12-01)*
- **W3C WCAG 2.2 SC 2.5.8 — Target Size (Minimum)**: [https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) *(Official, verified 2026-12-01)*

---

## Package Directory & Code Reference Map

Line-by-line index in [`references/code-refs.md`](references/code-refs.md):
- [`src/styles/tokens/primitive-tokens.css`](src/styles/tokens/primitive-tokens.css) — `44px` target tokens, `>= 3:1` control borders, and Light/Dark/Forced-Colors status trios (`1–80`).
- [`src/styles/components/buttons-and-badges.css`](src/styles/components/buttons-and-badges.css) — `.btn` (`44px`, `aria-pressed`, `:focus-visible`) & non-color-only `.badge` (`1–98`).
- [`src/styles/components/form-fields.css`](src/styles/components/form-fields.css) — Explicit `<label>`, `1rem` mobile-zoom-safe inputs, and `[aria-invalid="true"]` error states (`1–56`).
- [`src/styles/components/cards.css`](src/styles/components/cards.css) — `.card__title a::after` stretched link, `:has(:focus-visible)` card ring, and `z-index: 2` secondary actions (`1–71`).
- [`src/styles/components/dialogs-and-popovers.css`](src/styles/components/dialogs-and-popovers.css) — Top-layer `.dialog:modal` + `::backdrop` overscroll containment and `:popover-open` action menus (`1–75`).
- [`src/styles/components/data-tables.css`](src/styles/components/data-tables.css) — Keyboard-scrollable `.table-wrap`, `<caption>`, `<th scope="col|row">`, and `tabular-nums` (`1–58`).
- [`src/scripts/primitives-enhancements.js`](src/scripts/primitives-enhancements.js) — `wireInvokerCommandsFallback()` (`8–33`), hint-preserving `setFieldValidity()` (`39–55`), and `wirePopoverActionMenu()` (`60–81`).
- [`demo/index.html`](demo/index.html) — Self-contained interactive Core UI Primitives Workbench uniting `44px` Target Box inspector, Dark Mode, `[popover="auto"]` menu, stretched-link Cards with independent Pin buttons, accessible Form validation, filterable Data `<table>`, and live `<dialog closedby="closerequest">` member invitation (`1–881`).

---

## Front-End Pipeline Position & Connected Skills

- **Master 13-Step Roadmap:** [`../FRONTEND_UI_DESIGN_SYSTEM_ROADMAP.md`](../FRONTEND_UI_DESIGN_SYSTEM_ROADMAP.md) *(Step 7 of 13 · Layer 3: Components & States)*
- **Upstream Token & Layout Providers (Steps 1–6):** [`../grid-spacing-system/SKILL.md`](../grid-spacing-system/SKILL.md) (`--space-*` & card grids), [`../color-token-system/SKILL.md`](../color-token-system/SKILL.md) (`3:1` control borders & status trios), [`../typography-system/SKILL.md`](../typography-system/SKILL.md) (`1rem` inputs & `tabular-nums`), [`../surface-elevation-system/SKILL.md`](../surface-elevation-system/SKILL.md) (radii, `--z-*` layers & popover/dialog shadows)
- **Next Pipeline Step (Step 8):** [`../interactive-data-states/SKILL.md`](../interactive-data-states/SKILL.md) — Adds hover/focus/active/disabled/busy/skeleton/empty/error state machines onto these primitives
- **Downstream Feedback, Motion & Quality Gates (Steps 9–13):** [`../ui-feedback-system/SKILL.md`](../ui-feedback-system/SKILL.md) (inline save, optimistic rollback & toasts), [`../transitions-micro-interactions/SKILL.md`](../transitions-micro-interactions/SKILL.md) (`@starting-style` `<dialog>`/`[popover]` motion), [`../responsive-behavior-system/SKILL.md`](../responsive-behavior-system/SKILL.md) (`44px` touch targets), [`../accessibility-a11y-system/SKILL.md`](../accessibility-a11y-system/SKILL.md) (form `aria-describedby` & focus return), [`../design-systems-handoff/SKILL.md`](../design-systems-handoff/SKILL.md) (Figma Code Connect `*.figma.ts`)
