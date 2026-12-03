---
name: accessibility-a11y-system
description: Engineers native-first WCAG 2.2 Level AA accessibility across web interfaces—keyboard navigation, skip links, roving tabindex, semantic landmarks/headings, ARIA-in-HTML restraint, Label-in-Name voice support, sticky-header focus clearance (WCAG 2.4.11), accessible forms/auth (WCAG 3.3.8), and verified 4.5:1 text / 3:1 non-text contrast. Use when auditing or fixing keyboard operability, screen-reader announcements, form error chaining, or WCAG 2.2 AA compliance. Triggers on: "WCAG 2.2", "accessibility audit", "a11y", "keyboard navigation", "aria-describedby", "focus obscured", "screen reader". Do not use for OKLCH palette generation (see color-token-system), fluid viewport/container queries (see responsive-behavior-system), or W3C DTCG token compilation (see design-systems-handoff).
license: MIT
compatibility: Modern browsers and assistive technologies supporting HTML5 landmarks, WAI-ARIA 1.2, :focus-visible, scroll-margin-block, and @media (forced-colors: active).
metadata:
  version: "2.0.0"
  author: "Senior Frontend Engineering"
  tags: [accessibility, a11y, wcag-2-2, aria, keyboard-navigation, focus-management, forms]
  updated: "2026-12-03"
---

# Accessibility (a11y) & WCAG 2.2 AA Engineering System

**Accessibility (a11y)** ensures every user—including people using screen readers, keyboards, switch devices, voice control, `200%–400%` zoom, or low-vision/high-contrast adaptations—can perceive, operate, and understand an interface without barriers. Treat accessibility as **native-first HTML/CSS architecture and shift-left WCAG 2.2 Level AA compliance built in from day one**, recognizing that automated scanners catch only ~`57%` of real-world defects ([Digital Applied 2026 Audit Reference](https://www.digitalapplied.com/blog/wcag-2-2-accessibility-audit-checklist-2026-reference)).

---

## When to Apply This Skill

- Designing **keyboard-first navigation and composite widgets** (skip links, menus, roving-tabindex tablists/toolbars, `<dialog>` modals, single-pointer alternatives to drag).
- Structuring **screen-reader landmarks, heading outlines, accessible names, SVGs/images, and forms** using native HTML semantics before reaching for ARIA ([ARIA in HTML](https://www.w3.org/TR/html-aria/)).
- Managing **sequential focus order, `:focus-visible` indicators, modal focus restoration, and sticky-header clearance** ([WCAG 2.4.11](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html)).
- Verifying **WCAG 2.2 AA relative luminance contrast** (`4.5:1` normal text, `3:1` large text, `3:1` active input borders/icons/focus rings), non-color status cues, and Windows High Contrast (`forced-colors`).

---

## WCAG 2.2 Level AA Engineering Reference Matrix

| Pillar | Key WCAG 2.2 AA Criteria | Concrete Engineering Rule |
| :--- | :--- | :--- |
| **1. Keyboard & Pointer Operability** | `2.1.1`, `2.1.2`, `2.4.1`, `2.5.7`, `2.5.8` | Native `<button>` / `<a href>`, off-screen `.skip-link` to `<main tabindex="-1">`, roving `tabindex="0"`/`"-1"` inside composite widgets, single-pointer buttons alongside drag UIs, and `>= 24x24px` AA (`44x44px` comfortable) targets. |
| **2. Semantics, Naming & Auth** | `1.1.1`, `1.3.1`, `1.3.5`, `2.5.3`, `3.3.1`, `3.3.8`, `4.1.2`, `4.1.3` | Landmarks (`<header>`, `<nav aria-label>`, `<main>`, `<aside>`, `<footer>`), unskipped `<h1>`–`<h6>`, explicit `<label for>`, `aria-describedby` chaining (`hint + error`), visible text inside `aria-label` ([2.5.3](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name.html)), and paste-permissive `autocomplete` auth ([3.3.8](https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html)). |
| **3. Focus Order & Visibility** | `2.4.3`, `2.4.7`, `2.4.11` | DOM order matches visual order, **zero** positive `tabindex`, dual-ring `:focus-visible`, modal focus return to opener, and `scroll-padding-block-start` / `scroll-margin-block-start` clearing sticky headers. |
| **4. Contrast & Non-Color Cues** | `1.4.1`, `1.4.3`, `1.4.11` | Unrounded contrast `>= 4.5:1` normal text, `>= 3:1` large text (`>= 24px` or `>= 18.66px` bold), `>= 3:1` `<input>` borders/icons/focus rings against actual rendered background, plus icon + text error pairing. |

---

## Core Engineering Pillars

### 1. Keyboard Navigation, Skip Links & Composite Widgets
- **Native interactive primitives**: Use `<a href="...">` for navigation and `<button type="button">` for actions. Never attach click handlers to `<div>` or `<span>`—ARIA adds zero keyboard event handling ([Chrome Accessibility Guidelines](https://developer.chrome.com/docs/modern-web-guidance/guides/accessibility/accessibility), [XCODX 2026 Guide](https://xcodx.io/blog/best-practices/accessibility-best-practices)).
- **Skip-to-main link (`WCAG 2.4.1`)**: Place `<a href="#main-content" class="skip-link">Skip to main content</a>` as the first focusable node in `<body>`, translated off-screen (`transform: translateY(-220%)`—**never** `display: none`) and revealed on `:focus`, targeting `<main id="main-content" tabindex="-1">` ([`src/styles/components/landmarks-and-focus.css`](./src/styles/components/landmarks-and-focus.css) lines `28–48`).
- **Roving `tabindex` (`WAI-ARIA APG`)**: Inside `[role="tablist"]`, `[role="radiogroup"]`, or toolbars, keep exactly one item at `tabindex="0"` and siblings at `tabindex="-1"`, moving focus with `ArrowLeft`/`ArrowRight`, `Home`, and `End` so keyboard users bypass the group in one `Tab` keystroke ([`src/scripts/a11y-controllers.js`](./src/scripts/a11y-controllers.js) lines `43–77`).

### 2. Screen-Reader Semantics, ARIA Restraint & Voice Control
- **Landmarks & heading outline**: Wrap page regions in `<header>`, `<nav aria-label="Primary">` (label every `<nav>` when `2+` exist), `<main>` (one visible per document), `<aside>`, and `<footer>`. Never skip heading levels (`<h1>` → `<h4>`) for visual font size.
- **First Rule of ARIA ([W3C ARIA in HTML](https://www.w3.org/TR/html-aria/))**: Never add redundant roles (`<button role="button">`, `<nav role="navigation">`) or override native semantics (`<h2 role="tab">`). Over-applied ARIA increases real-world screen-reader failures.
- **Images & icons**: Informative images carry concise intent-driven `alt` text; purely decorative images carry explicit empty `alt=""` (omitting `alt` causes screen readers to read filenames); decorative inline `<svg>` icons inside labeled buttons use `aria-hidden="true" focusable="false"`.
- **Voice control (`WCAG 2.5.3 Label in Name`)**: When adding `aria-label` to a control with visible text (e.g., `"Inspect"`), start the accessible name with that exact visible string (`aria-label="Inspect Weekly Active Sessions"`), never a mismatched phrase (`aria-label="Open details"`).
- **Forms & Accessible Authentication (`WCAG 1.3.5`, `3.3.1`, `3.3.8`)**: Pair every field with `<label for="...">` (`placeholder` is **not** a label), wire `autocomplete` tokens, **never block clipboard paste** on password/OTP fields, and chain both hint and error IDs inside `aria-describedby="field-help field-error"` when `aria-invalid="true"`.

### 3. Predictable Focus Order, Modal Return & Sticky Clearance (`WCAG 2.4.11`)
- **DOM order === visual order**: Never scramble focusable items visually using CSS `order` or `flex-direction: row-reverse`, and **ban positive `tabindex` (`tabindex="1"`+)** ([`src/scripts/a11y-controllers.js`](./src/scripts/a11y-controllers.js) lines `101–105`).
- **Sticky header clearance (Failure `F110` fix)**: Sticky headers/footers that cover an element reached via `Tab` violate [WCAG 2.4.11](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html). Apply both `html { scroll-padding-block-start: calc(var(--header-height) + 1rem); }` and `:is(a, button, input, select, textarea, [tabindex]) { scroll-margin-block-start: calc(var(--header-height) + 1rem); }` ([`src/styles/components/landmarks-and-focus.css`](./src/styles/components/landmarks-and-focus.css) lines `5–12`).
- **Modal focus lifecycle**: Open dialogs via `<dialog>.showModal()`, store `const opener = document.activeElement` beforehand, and restore `opener.focus()` on `close` ([`demo/index.html`](./demo/index.html) lines `651–668`).

### 4. Unrounded Luminance Contrast, `3:1` Input Boundaries & Non-Color Clarity
- **Exact W3C thresholds (never round `4.49:1` up to `4.5:1`)**:
  - Normal text (`< 24px` regular or `< 18.66px` bold): **`>= 4.5:1`** ([WCAG 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)).
  - Large text (`>= 24px / 18pt` regular or `>= 18.66px / 14pt` bold): **`>= 3.0:1`**.
  - Non-text UI boundaries, icons & focus rings: **`>= 3.0:1`** ([WCAG 1.4.11](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)).
- **Separate decorative dividers from `<input>` borders**: Faint `#cbd5e1` (`1.48:1` on `#ffffff`) is fine for a `<header>` divider, **but fails `WCAG 1.4.11` as an `<input>` border**. Use `--border-control: #64748b` (`4.76:1` on `#ffffff`) or `#94a3b8` (`5.65:1` on `#0f172a` dark) ([`src/styles/tokens/a11y-tokens.css`](./src/styles/tokens/a11y-tokens.css) lines `22–24`, `51–52`).
- **Preserve Windows Contrast Themes**: Add `@media (forced-colors: active) { :focus-visible { outline: 3px solid Highlight !important; } }` so custom box-shadow rings never vanish when system high-contrast strips backgrounds.

---

## Production Baseline: Modern HTML, CSS & Validation Wiring

```html
<a href="#main-content" class="skip-link">Skip to main content</a>

<header class="site-header">
  <nav aria-label="Primary">
    <a href="/overview" aria-current="page">Overview</a>
    <a href="/reports">Reports</a>
  </nav>
</header>

<main id="main-content" tabindex="-1">
  <h1>Account Accessibility Settings</h1>

  <form class="a11y-form" novalidate>
    <div class="field">
      <label for="notify-email">Alert email</label>
      <input
        id="notify-email"
        name="email"
        type="email"
        autocomplete="email"
        aria-describedby="notify-email-help"
        aria-invalid="false"
        required
      />
      <p id="notify-email-help" class="field__hint">
        We only send security and billing notices here.
      </p>
      <p id="notify-email-error" class="field__error" hidden>
        <span aria-hidden="true">⚠</span> Enter a valid email address.
      </p>
    </div>

    <button type="submit" class="primary-btn">Save preferences</button>
    <div class="form-status" role="status" aria-live="polite" aria-atomic="true"></div>
  </form>
</main>
```

```css
:root {
  --bg-page: #ffffff;
  --fg-text: #0f172a;          /* 17.85:1 on #ffffff */
  --fg-muted: #475569;         /* 7.58:1 on #ffffff (>= 4.5:1) */
  --border-decorative: #cbd5e1;/* 1.48:1 — structural dividers only */
  --border-control: #64748b;   /* 4.76:1 — >= 3:1 input boundary (WCAG 1.4.11) */
  --accent-bg: #1d4ed8;        /* 6.70:1 with #ffffff */
  --accent-fg: #ffffff;
  --focus-ring: #1d4ed8;
  --focus-halo: #ffffff;
  --error-border: #b91c1c;
  --error-fg: #991b1b;
  --header-height: 4rem;
}

html { scroll-padding-block-start: calc(var(--header-height) + 1rem); }

:is(a, button, input, select, textarea, [tabindex]) {
  scroll-margin-block-start: calc(var(--header-height) + 1rem);
}

:focus-visible {
  outline: 3px solid var(--focus-ring);
  outline-offset: 2px;
  box-shadow: 0 0 0 2px var(--focus-halo);
}

main[tabindex="-1"]:focus { outline: none; box-shadow: none; }

.skip-link {
  position: fixed;
  inset-block-start: 0.75rem;
  inset-inline-start: 0.75rem;
  z-index: 100;
  padding: 0.625rem 1rem;
  border-radius: 0.375rem;
  background: var(--accent-bg);
  color: var(--accent-fg);
  font-weight: 600;
  text-decoration: none;
  transform: translateY(-200%);
}

.skip-link:focus { transform: translateY(0); }

.site-header {
  position: sticky;
  inset-block-start: 0;
  min-block-size: var(--header-height);
  display: flex;
  align-items: center;
  padding-inline: 1.5rem;
  background: var(--bg-page);
  border-block-end: 1px solid var(--border-decorative);
}

.field { display: grid; gap: 0.375rem; margin-block-end: 1rem; }

.field input {
  min-block-size: 2.75rem;
  padding: 0.55rem 0.75rem;
  border: 1.5px solid var(--border-control);
  border-radius: 0.5rem;
  font: inherit;
}

.field input[aria-invalid="true"] {
  border-width: 2px;
  border-color: var(--error-border);
}

.field__hint { margin: 0; font-size: 0.875rem; color: var(--fg-muted); }
.field__error { margin: 0; font-size: 0.875rem; font-weight: 600; color: var(--error-fg); }

.primary-btn {
  min-block-size: 2.75rem;
  padding-inline: 1rem;
  border: 0;
  border-radius: 0.5rem;
  background: var(--accent-bg);
  color: var(--accent-fg);
  font: inherit;
  font-weight: 600;
  cursor: pointer;
}
```

---

## Anti-Patterns to Reject

1. **Treating a `100` Lighthouse / `0` axe-core score as "WCAG 2.2 compliant"**: Automated rules catch ~`57%` of issues by volume; manual `Tab`/`Shift+Tab`/`Esc` walkthroughs and NVDA/VoiceOver checks are mandatory ([House of Angular 2026 Guide](https://houseofangular.io/blog/web-content-accessibility-guidelines-wcag-a-practical-2026-guide/)).
2. **Hiding `.skip-link` with `display: none` or omitting `tabindex="-1"` on `<main>`**: `display: none` removes the link from keyboard `Tab` order completely.
3. **Using `placeholder` instead of `<label>` or faint `1.5:1` input borders**: Fails `WCAG 1.3.1` / `3.3.2` and `WCAG 1.4.11` (`3:1` non-text contrast).
4. **Blocking paste in password/2FA fields**: Explicitly fails [WCAG 2.2 SC 3.3.8 Accessible Authentication](https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html).
5. **Stripping `outline: none` without a `>= 3:1` `:focus-visible` + `forced-colors` replacement**: Renders the interface unusable for sighted keyboard and switch-device users.

---

## Verification & Audit Checklist

- [ ] **Unplugged Mouse Walkthrough**: Press `Tab` from browser address bar—`.skip-link` appears first, jumps to `<main>`, every control shows a `>= 3:1` focus indicator unobscured by sticky chrome (`WCAG 2.4.11`), modals trap and restore focus, and zero positive `tabindex` attributes exist.
- [ ] **Semantics & Naming**: Single `<main>` + labeled `<nav>` landmarks, unskipped `<h1>`–`<h6>` outline, explicit `<label for>` on all inputs, `alt=""` on decorative media, and `aria-label` values contain visible label text (`WCAG 2.5.3`).
- [ ] **Forms & Auth**: Invalid submit sets `aria-invalid="true"`, appends the error ID to `aria-describedby`, pairs red border with `⚠` + text (`WCAG 1.4.1`), moves focus to the first invalid input, and allows password-manager autofill + paste (`WCAG 3.3.8`).
- [ ] **Contrast & Zoom**: Unrounded relative luminance meets `>= 4.5:1` (text) and `>= 3.0:1` (large text, input borders, icons, focus rings) in both Light and Dark themes, and layout reflows cleanly at `320px` / `200%` zoom.

---

## Directory & Reference Index

- **Verified Reference URLs (W3C WCAG 2.2, ARIA in HTML, WAI-ARIA APG, Chrome Developers & 2026 Audit Guides)**: [`./references/urls.md`](./references/urls.md)
- **Workspace Code & Line-Number Map**: [`./references/code-refs.md`](./references/code-refs.md)
- **Modular CSS & ES Module Source**:
  - [`./src/styles/tokens/a11y-tokens.css`](./src/styles/tokens/a11y-tokens.css)
  - [`./src/styles/components/landmarks-and-focus.css`](./src/styles/components/landmarks-and-focus.css)
  - [`./src/styles/components/accessible-forms-and-tabs.css`](./src/styles/components/accessible-forms-and-tabs.css)
  - [`./src/scripts/a11y-controllers.js`](./src/scripts/a11y-controllers.js)
- **Interactive Offline Lab (Skip Link, Sticky `scroll-margin` Clearance, Accessible Form + Error Chaining, Roving Tablist, `<dialog>` Focus Return & Live W3C Contrast Calculator)**: [`./demo/index.html`](./demo/index.html)

---

## Front-End Pipeline Position & Connected Skills

- **Master 13-Step Roadmap:** [`../FRONTEND_UI_DESIGN_SYSTEM_ROADMAP.md`](../FRONTEND_UI_DESIGN_SYSTEM_ROADMAP.md) *(Step 12 of 13 · Layer 5: Responsiveness & Accessibility)*
- **Previous Step (Step 11 · Layer 5 Peer):** [`../responsive-behavior-system/SKILL.md`](../responsive-behavior-system/SKILL.md) — `320px` `WCAG 1.4.10` reflow, `200%` zoom, and `>= 44x44px` (`2.5.8` AA `>= 24x24px`) target sizing
- **Upstream Layers Audited by This Skill (Steps 2–10):** [`../visual-hierarchy-system/SKILL.md`](../visual-hierarchy-system/SKILL.md) (`<h1>`–`<h6>` & DOM order), [`../navigation-flows-system/SKILL.md`](../navigation-flows-system/SKILL.md) (skip links, `<nav>`, roving tabs), [`../color-token-system/SKILL.md`](../color-token-system/SKILL.md) (`4.5:1` / `3:1` & `forced-colors`), [`../typography-system/SKILL.md`](../typography-system/SKILL.md) (`1.4.4` & `1.4.12`), [`../core-ui-primitives/SKILL.md`](../core-ui-primitives/SKILL.md) (forms & `<dialog>`), [`../interactive-data-states/SKILL.md`](../interactive-data-states/SKILL.md) (`2.4.11` & `2.4.13` focus), [`../ui-feedback-system/SKILL.md`](../ui-feedback-system/SKILL.md) (`4.1.3` `aria-live`), [`../transitions-micro-interactions/SKILL.md`](../transitions-micro-interactions/SKILL.md) (`1.4.13` & `2.3.3`)
- **Next & Final Pipeline Step (Step 13 · Layer 6):** [`../design-systems-handoff/SKILL.md`](../design-systems-handoff/SKILL.md) — Packages verified components, DTCG tokens, Code Connect specs, and SemVer release notes
