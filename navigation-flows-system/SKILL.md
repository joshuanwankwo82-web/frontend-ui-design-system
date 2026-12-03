---
name: navigation-flows-system
description: Designs and implements semantic navigation landmarks, wayfinding, tabs, breadcrumbs, multi-step flows, and deterministic route transitions across Light, Dark, and Forced-Colors modes. Use when building skip links, global mastheads, mobile disclosure drawers, scoped sidebars, WAI-ARIA roving-tabindex tablists, <ol> breadcrumbs, or View Transition route shells. Triggers on: "navigation", "navbar", "mobile menu", "sidebar", "tabs", "tablist", "breadcrumbs", "stepper", "route transitions", "aria-current". Do not use for backend API routing/auth middleware or macro CSS Grid tracks (see grid-spacing-system).
license: MIT
compatibility: Modern browsers supporting CSS @layer, semantic HTML landmarks, WAI-ARIA 1.2, History API, and progressive View Transition API enhancement.
metadata:
  version: "2.0.0"
  author: "Senior Frontend Engineering"
  tags: [navigation, wayfinding, aria, tabs, breadcrumbs, routing, view-transitions, a11y]
  updated: "2026-12-03"
---

# Navigation & Flows System

## Overview

Produces **semantic landmarks, predictable active-state cues, WAI-ARIA keyboard mechanics, and deterministic route/history behavior** so users can move across views, switch in-context subsections, and know their exact location without getting lost. Success means: zero clickable `<div>` soup, distinct labels on every `<nav>` landmark, `aria-current="page"` (or `"step"`) synchronized with the URL, roving-tabindex keyboard support on `role="tablist"`, CSS-only breadcrumb separators silent to screen readers, and route changes free of layout shift or broken Back/Forward history.

As a senior front-end engineer, you treat navigation as **stateful architecture, not decorative chrome**. Every destination has a real `<a href>` URL; every in-page state switch uses `<button type="button">` with explicit ARIA semantics; and visual animations never block keyboard focus or violate `prefers-reduced-motion`.

## When to Use

Use this skill when the user asks to:

- Build or refactor **global masthead menus** (5–7 top-level items), **local/sidebar navigation**, or **mobile disclosure/drawer menus**
- Implement **in-context tabs** (`role="tablist"`, `role="tab"`, `aria-selected`, `role="tabpanel"`) with roving arrow-key focus
- Build **breadcrumb trails** (`<nav aria-label="Breadcrumb">` + `<ol>`) with CSS-generated separators and `aria-current="page"`
- Wire **multi-step flows / steppers** (`aria-current="step"`) or **paths between screens** (deep links, `popstate`, focus restoration, View Transitions)
- Fix **navigation accessibility bugs** — missing skip links (WCAG 2.4.1), unlabeled multiple `<nav>` landmarks, misapplied `role="menu"` on site links, or broken keyboard focus rings
- Eliminate **layout shifts (CLS)** or scroll/focus confusion during SPA/MPA route changes

Do NOT use this skill when:

- The task is **server-side API routing, middleware redirects, or auth token verification** — handle those in the backend/framework router layer.
- The task is **pure macro/micro CSS Grid geometry** without wayfinding state — use `css-grid-spacing-system`.
- The task is **typographic scale or color token authoring** alone — use `css-visual-hierarchy`.

## Verify With What the Project Has

Before writing markup, CSS, or router code, inspect the existing codebase:

- [ ] Check the framework and router (`package.json` for `next/navigation`, `react-router`, `vue-router`, `@sveltejs/kit`, `astro:transitions`, or vanilla History API) — **always use the router's `<Link>` primitive** instead of raw `window.location` mutations.
- [ ] Inspect existing layout shells (`Header`, `Sidebar`, `AppLayout`, `Breadcrumb`) to count how many `<nav>` landmarks render simultaneously on a page and verify each has a unique `aria-label` or `aria-labelledby`.
- [ ] Check if a **Skip to main content** link already exists at the top of `<body>` targeting `<main id="...">`.
- [ ] Inspect existing design tokens (`tokens.css`, Tailwind config, CSS variables) for header height, z-index scale, focus ring styles, and active surface/ink colors.
- [ ] Check whether an accessible primitive library (`@radix-ui/react-tabs`, `react-aria-components`, `@headlessui/react`) is already installed — reuse it instead of hand-rolling duplicate tab/disclosure state.

**Rule:** Never introduce a second client router, a competing z-index scale, or `<div>` click handlers where native `<a>` and `<button>` elements belong.

## Inputs & Prerequisites

| Input | Required? | Format | Example |
|---|---|---|---|
| Information architecture / routes | Yes | Hierarchy of top-level & nested destinations | `Home`, `UI System > Layout`, `Components`, `Flows` |
| Navigation scope | Yes | Global masthead, local sidebar, tabs, breadcrumbs, or flow | "Global nav + section sidebar + layout spec tabs" |
| Router / framework context | No | Framework router or vanilla HTML/JS | Next.js App Router / React Router / Vanilla |
| Mobile breakpoint | No | CSS length (`rem`/`em`) | `48rem` (`768px`) |

**Prerequisites:**

- [ ] Every routable view has a canonical URL path or hash target
- [ ] Page has exactly one visible `<main>` landmark with a stable `id` for skip-link targeting
- [ ] Focus ring tokens meet **≥ 3:1** non-text contrast (WCAG 2.2 SC 1.4.11) and active link text meets **≥ 4.5:1** (SC 1.4.3)
- [ ] Viewport meta tag and `box-sizing: border-box` are present

## Outputs

| Output | Format | Location |
|---|---|---|
| Navigation & z-layer tokens | CSS custom properties | `src/styles/tokens.css` |
| Semantic landmark & widget styles | Modular CSS | `src/styles/components/*.css` |
| Keyboard & history controllers | Accessible JS/TS modules | `src/scripts/*.js` (or framework components) |
| Semantic HTML / JSX | `<nav>`, `<ol>`/`<ul>`, `<a>`, `<button>` | Layout & route templates |
| Verification summary | Markdown | Chat response — landmarks, keyboard checks, route checks |

## Execution Protocol

1. **Confirm trigger:** Verify the request involves wayfinding, menus, tabs, breadcrumbs, steppers, or screen-to-screen transitions.
2. **Inspect project conventions:** Check router primitives, existing `<nav>` landmarks, skip links, UI libraries, and CSS tokens.
3. **Classify `<a>` vs. `<button>`:** Destinations that change the URL use `<a href="...">`. Controls that toggle drawers, dropdowns, or in-context tab panels use `<button type="button">`. Never mix them.
4. **Load references:** Consult [URL References](#url-references) (W3C APG Breadcrumb, Tabs, Disclosure Navigation; MDN `<nav>`, `aria-current`, History/View Transitions) and [Code References](#code-references).
5. **Plan architecture:** State in 3–5 bullets: landmark inventory + unique labels, active-state encoding (`aria-current` vs `aria-selected`), keyboard model, mobile disclosure strategy, and route transition behavior.
6. **Build landmarks & bypass block:** Add the skip link first, then uniquely labeled `<nav>` regions (`aria-label="Primary"`, `aria-labelledby="..."`, `aria-label="Breadcrumb"`).
7. **Implement Menus (Global + Local + Mobile):** Cap primary items around 5–7 clear labels, expose product/core categories directly on mobile, wire `aria-expanded` + `Escape` dismissal on disclosures, and highlight active scope (`aria-current="page"`).
8. **Implement Breadcrumbs & Steppers:** Use `<ol>` for ordered hierarchy/sequence, render visual separators purely in CSS (`::before`), and mark current location with `aria-current="page"` or `aria-current="step"`.
9. **Implement Tabs (when switching in-context panels):** Pair `role="tablist"`, `role="tab"`, `aria-selected`, `aria-controls`, and `role="tabpanel"` with roving `tabindex` (`0` on active, `-1` on inactive) and `ArrowLeft`/`ArrowRight`/`Home`/`End`.
10. **Synchronize Paths & Transitions:** Keep URLs, `history.pushState`/`popstate`, active cues, and post-navigation heading/main focus deterministic. Guard `document.startViewTransition()` behind feature detection and `prefers-reduced-motion`.
11. **Verify:** Run every check in [Verification](#verification) and report **Pass / Fail / Not run (reason)**.

## Architecture / Design Principles

### Principle 1 — Menus: Concise Taxonomy, Distinct Scopes, Disclosure Semantics

Keep top-level items concise (**typically 5–7 items** to respect working-memory limits and leverage primacy/recency), visually and semantically separate **global** vs. **local/sidebar** navigation, highlight active location (`aria-current="page"`), and use the **WAI-ARIA Disclosure pattern** (not `role="menu"`) for site navigation dropdowns and mobile drawers.

```html
<a class="skip-link" href="#main-content">Skip to main content</a>

<header class="site-header">
  <nav class="global-nav" aria-label="Primary">
    <a href="/" class="brand">Acme</a>
    <button type="button" class="mobile-menu-toggle" aria-expanded="false" aria-controls="primary-menu">
      Menu
    </button>
    <ul id="primary-menu" class="global-nav__list">
      <li><a href="/products" aria-current="page">Products</a></li>
      <li><a href="/solutions">Solutions</a></li>
      <li><a href="/pricing">Pricing</a></li>
      <li><a href="/docs">Docs</a></li>
      <li><a href="/company">Company</a></li>
    </ul>
  </nav>
</header>
```

**Prefer Disclosure Pattern over Desktop `role="menubar"` for Website Links:**

```html
<!-- Good: Native list of links + disclosure button with aria-expanded -->
<button type="button" aria-expanded="false" aria-controls="sub-products">Products</button>
<ul id="sub-products" hidden>
  <li><a href="/products/analytics">Analytics</a></li>
</ul>

<!-- Avoid: Application role="menu" on ordinary navigation links -->
<div role="menu">
  <div role="menuitem" onclick="go('/products')">Products</div> <!-- ❌ breaks link context menu, middle-click & AT reading mode -->
</div>
```

**Menu rules:**

- **Multiple `<nav>` landmarks MUST have unique accessible names** (`aria-label="Primary"`, `aria-labelledby="sidebar-heading"`, `aria-label="Breadcrumb"`). Unlabeled duplicate `<nav>` regions announce identically in screen-reader rotor lists.
- **Never hide top-level product categories two taps deep on mobile** if users come to browse them — expose primary categories clearly at the first drawer level and maintain **≥ 44×44px** (`2.75rem`) touch targets.
- **Active scope cues are mandatory:** Baymard research highlights that omitting active location cues disorients deep-linked visitors. Pair `aria-current="page"` with a non-color visual indicator (pill background, border bar, or bold weight) and prevent layout jitter when font-weight changes.
- **Escape & outside focus close open disclosures:** Pressing `Escape` inside an open dropdown/drawer must close it and return focus to its controlling `<button>` (WCAG 1.4.13 / APG Disclosure).

### Principle 2 — Tabs: Same-Context View Switching with Roving Tabindex

Use tabs **only** to switch views or panels *within the same page context* (e.g., Specification / Code / Accessibility tabs on a component page). Never use `role="tab"` for top-level site navigation across unrelated pages.

```html
<div class="tabs" role="tablist" aria-label="Layout specifications">
  <button type="button" role="tab" aria-selected="true" aria-controls="panel-grid" id="tab-grid" tabindex="0">
    Grid &amp; Spacing
  </button>
  <button type="button" role="tab" aria-selected="false" aria-controls="panel-hierarchy" id="tab-hierarchy" tabindex="-1">
    Visual Hierarchy
  </button>
</div>

<div role="tabpanel" id="panel-grid" aria-labelledby="tab-grid">
  <!-- Active panel content -->
</div>
<div role="tabpanel" id="panel-hierarchy" aria-labelledby="tab-hierarchy" hidden>
  <!-- Inactive panel content -->
</div>
```

**Tab rules (WAI-ARIA APG):**

- **Single `Tab` stop via roving `tabindex`:** The active tab has `tabindex="0"` and `aria-selected="true"`; all inactive tabs have `tabindex="-1"` and `aria-selected="false"`. Pressing `Tab` moves focus from the active tab directly into the active `tabpanel`, not through 6 inactive tabs.
- **Never put `aria-current` on `role="tab"`:** WAI-ARIA explicitly forbids `aria-current` as a substitute for `aria-selected` on `tab`, `option`, `row`, and `gridcell` roles.
- **Arrow-key orientation:** Horizontal tablists respond to `ArrowLeft` / `ArrowRight` (wrapping start ↔ end) plus `Home` and `End`, and ignore `ArrowUp` / `ArrowDown` so normal page scrolling keeps working. Vertical tablists set `aria-orientation="vertical"` and map `ArrowUp` / `ArrowDown`.
- **Automatic vs. manual activation:** Activate tabs automatically on arrow focus **only** when panel content is preloaded/instant. If switching triggers network fetches or heavy rendering, keep focus movement separate and activate on `Enter` / `Space` (manual activation).
- **Focusable `tabpanel` fallback:** If a `tabpanel` contains no focusable controls inside it, set `tabindex="0"` on the `tabpanel` so keyboard users can still reach it.

### Principle 3 — Breadcrumbs: Ordered Hierarchy & Silent CSS Separators

Breadcrumbs reveal hierarchical depth (`Home / UI System / Layout`), orient users who land directly on deep pages from search/links, and offer one-click upward escape routes without relying on browser Back history.

```html
<nav aria-label="Breadcrumb" class="breadcrumb">
  <ol class="breadcrumb__list">
    <li class="breadcrumb__item"><a href="/">Home</a></li>
    <li class="breadcrumb__item"><a href="/ui-system">UI System</a></li>
    <li class="breadcrumb__item"><a href="/ui-system/layout" aria-current="page">Layout</a></li>
  </ol>
</nav>
```

```css
.breadcrumb__list {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
  list-style: none;
  margin: 0;
  padding: 0;
  font-size: 0.875rem;
}

.breadcrumb__item + .breadcrumb__item::before {
  content: "/";
  margin-inline-end: 0.5rem;
  color: var(--ink-separator, #64748b);
}

.breadcrumb__item [aria-current="page"] {
  font-weight: 600;
  color: var(--ink-primary, #0f172a);
  text-decoration: none;
  pointer-events: none;
}
```

**Breadcrumb rules:**

- **Use `<ol>`, never `<ul>` or bare `<div>`s:** A breadcrumb is strictly ordered from root ancestor to current leaf.
- **Reflect hierarchy, not session history:** Breadcrumbs show structural parent levels, never the messy path of pages the user happened to click earlier (that is the browser `Back` button's job).
- **Hide visual dividers from assistive tech:** Render `/` or `›` via CSS `::before` / border transforms, or mark inline SVG icons `aria-hidden="true"` so screen readers do not announce `"Home, slash, UI System, slash, Layout"`.
- **Current page item:** Either render an `<a href="..." aria-current="page">` styled as non-interactive text or render a plain `<span>` without `<a>`. Never leave an unmarked self-referential link looking identical to parent links.

### Principle 4 — Paths Between Screens: Deterministic URLs, History & View Transitions

Align URLs, browser history (`pushState` / `replaceState` / `popstate`), route shells, focus management, and visual transitions so deep links load the exact view, Back/Forward never traps the user, and route swaps cause **zero Cumulative Layout Shift (CLS)**.

```js
// Progressive View Transition wrapper with reduced-motion guard
function transitionToRoute(renderNextRoute, { focusTarget } = {}) {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const apply = () => {
    renderNextRoute();
    if (focusTarget) {
      focusTarget.setAttribute('tabindex', '-1');
      focusTarget.focus({ preventScroll: true });
    }
  };

  if (document.startViewTransition && !reduced) {
    document.startViewTransition(apply);
  } else {
    apply();
  }
}
```

**Path & flow rules:**

- **`pushState` vs. `replaceState`:** Use `pushState` for distinct page/step navigations where the user expects `Back` to return to the prior view. Use `replaceState` for transient filter tweaks or optional tab hash updates when you do not want 15 Back clicks to exit a page. Never push duplicate consecutive entries for the exact same URL.
- **Stable shell geometry:** Reserve `--nav-height`, `--sidebar-width`, and minimum viewport block-size on the route shell so headers and sidebars never jump when child routes load.
- **Multi-step process flows:** Represent linear wizards/checkouts with `<ol>` and mark the active stage with `aria-current="step"` (not `"page"`). Allow backward navigation to completed steps without wiping entered form state.
- **Post-navigation focus & scroll:** On full client route changes, reset scroll to top (except on `popstate` back/forward where scroll position should restore) and move focus predictably (e.g., to the new page `<h1>` with `tabindex="-1"` or announce via live route announcer).
- **Reduced motion:** Wrap both SPA `document.startViewTransition()` and MPA `@view-transition { navigation: auto; }` with `@media (prefers-reduced-motion: reduce)` fallbacks.

### Principle 5 — Bypass Blocks & Landmark Hygiene (WCAG 2.4.1)

Keyboard and screen-reader users must never be forced to tab through 30+ repeated header/sidebar links on every page load.

```css
.skip-link {
  position: fixed;
  inset-block-start: 0.75rem;
  inset-inline-start: 0.75rem;
  z-index: var(--z-skip-link, 60);
  transform: translateY(-200%);
}
.skip-link:focus-visible { transform: translateY(0); }
```

**Landmark rules:**

- Place `<a class="skip-link" href="#main-content">Skip to main content</a>` as the **first focusable element** in `<body>`.
- Do not wrap every stray footer link list in `<nav>`; reserve `<nav>` for major navigation blocks (Primary, Local Section, Breadcrumb, Pagination, Table of Contents) so landmark navigation stays concise.

## State Management / Data Handling

Navigation state has **one source of truth: the URL** (pathname + search params + hash), paired with transient UI disclosure state (`isDrawerOpen`, `openDropdownId`).

```text
URL (pathname + ?query + #hash)
  ├── derives -> Global active link / active section cue (aria-current="page")
  ├── derives -> Local sidebar active item (aria-current="page")
  ├── derives -> Breadcrumb ancestor chain (<ol> + aria-current="page")
  └── derives -> Deep-linked active tab or wizard step (aria-selected / aria-current="step")
```

**Rules:**

- **Derive `aria-current`, never store it separately:** Storing `activeMenuIndex` in React/Vue state independent of the router guarantees desynchronization on browser `Back`, `Forward`, or direct deep-link refresh.
- **Close transient overlays on route change:** Mobile drawers and disclosure dropdowns must automatically collapse when `pathname` changes.
- **Preserve scroll & form state across steps:** Multi-step flows persist draft payloads in state/session storage keyed by flow ID so clicking `Back` never destroys user input.

## Quality Standards

### Standard 1 — Keyboard Completeness & Visible Focus

Every navigation link, disclosure trigger, tab, and step control must be operable via keyboard alone with an unmistakable `:focus-visible` indicator (`≥ 3:1` contrast).

```css
/* Good: :focus-visible ring with clear offset */
.global-nav__link:focus-visible { outline: 2px solid var(--accent-primary); outline-offset: 2px; }

/* Avoid: Removing outlines without a high-contrast replacement */
.global-nav__link:focus { outline: none; } /* ❌ instant accessibility failure */
```

### Standard 2 — Zero Bold-Shift / Route-Swap Jitter

Highlighting an active horizontal menu item with `font-weight: 600` or swapping routes must not nudge sibling links or jump the header height.

**Check:** Fix `--nav-height`, use background/underline active indicators or reserve inline width, and keep scrollbar gutter stable (`scrollbar-gutter: stable` where appropriate).

### Standard 3 — Touch & Overflow Resilience

Horizontal tab bars and breadcrumbs must survive narrow `320px` viewports and long localized labels without clipping or overlapping controls.

**Check:** Breadcrumb `<ol>` uses `flex-wrap: wrap`; horizontal `.tabs` uses `overflow-x: auto` + `white-space: nowrap` with visible scroll affordance and `≥ 44px` tap height.

## Responsive / Compatibility / Portability

Design mobile-first: prioritize core destinations on small viewports, use accessible disclosure drawers below `48rem`, and expand to inline horizontal bars + persistent local rails on wide screens.

| Feature | Baseline Support | Progressive Fallback |
|---|---|---|
| `<nav>`, `<main>`, `aria-current` | Widely available (2015+) | Native across all modern engines |
| `:focus-visible` | Widely available (2022+) | `:focus` fallback if legacy targets exist |
| History API (`pushState` / `popstate`) | Widely available (2015+) | Standard full-document `<a href>` navigation |
| `document.startViewTransition()` | Modern evergreen browsers | Direct synchronous DOM update (`if (document.startViewTransition)`) |
| CSS `@view-transition` (MPA) | Progressive enhancement | Standard instant cross-document navigation |

## Loading, Errors & Edge Cases

| Situation | Required Engineering Behavior |
|---|---|
| **Deep link to invalid tab/step** | Fall back deterministically to the first valid tab (`tabs[0]`) or earliest incomplete wizard step; `replaceState` canonical URL |
| **Async tab panel or route load** | Show inline skeleton inside reserved panel height; set `aria-busy="true"` on the region; switch tabs manually on `Enter`/`Space` if latency > 100ms |
| **Route 404 / missing parent** | Render semantic 404 inside `<main>` while keeping global `<nav>` and `<nav aria-label="Breadcrumb">` intact as escape routes |
| **200% browser zoom** | Wrap header items or trigger mobile disclosure toggle earlier (`rem`-based media queries, never `px`) so links never clip off-screen |
| **RTL (`dir="rtl"`)** | Use logical properties (`margin-inline-end`, `border-inline-start`, `inset-inline`) and flip horizontal tab arrow keys if RTL reading order requires |
| **JS disabled / slow hydration** | `<a href="/...">` links in global nav, local nav, and breadcrumbs still navigate natively via server/document URLs |

## Real-World Implementation Patterns

### Pattern A — Global Masthead + Mobile Disclosure Drawer

5–7 top-level destinations, sticky `--nav-height` bar, skip link first in DOM, and `aria-expanded` mobile drawer that closes on `Escape` and route change. (Implemented in [`src/styles/components/global-nav.css`](./src/styles/components/global-nav.css) and [`src/scripts/disclosure-nav.js`](./src/scripts/disclosure-nav.js).)

### Pattern B — Documentation / SaaS App Shell with Local Sidebar

Global top masthead paired with a section-scoped `<nav aria-labelledby="local-nav-heading">` sidebar. Global nav highlights the active parent section while local nav marks the exact leaf route with `aria-current="page"`. (Implemented in [`src/styles/components/local-sidebar.css`](./src/styles/components/local-sidebar.css).)

### Pattern C — Deep Hierarchy Breadcrumb Trail

Ordered list `<ol>` inside `<nav aria-label="Breadcrumb">`, CSS `::before` slash dividers hidden from the accessibility tree, clickable parent links, and `aria-current="page"` on the current page. (Implemented in [`src/styles/components/breadcrumb.css`](./src/styles/components/breadcrumb.css).)

### Pattern D — In-Context Specification / Dashboard Tabs

`role="tablist"` with `<button type="button" role="tab">`, roving `tabindex`, `ArrowLeft`/`ArrowRight`/`Home`/`End` support, and `role="tabpanel"` panels toggled via `hidden` + URL `#hash` sync. (Implemented in [`src/styles/components/tabs.css`](./src/styles/components/tabs.css) and [`src/scripts/roving-tabs.js`](./src/scripts/roving-tabs.js).)

### Pattern E — Deterministic Multi-Step Flow & View-Transition Router

Ordered stepper (`aria-current="step"`), Back/Forward history synchronization, heading focus restoration on route change, and `document.startViewTransition()` guarded by `prefers-reduced-motion`. (Implemented in [`src/styles/components/stepper-flow.css`](./src/styles/components/stepper-flow.css) and [`src/scripts/route-transitions.js`](./src/scripts/route-transitions.js).)

## URL References

Full annotated library of **12 verified W3C WAI-ARIA APG, WCAG 2.2, MDN, and Baymard UX sources** (`2026-12-01`) lives in [`references/urls.md`](./references/urls.md). Key normative specs:
- **W3C WAI-ARIA APG — Breadcrumb, Tabs & Disclosure Navigation:** https://www.w3.org/WAI/ARIA/apg/patterns/breadcrumb/examples/breadcrumb/, https://www.w3.org/WAI/ARIA/apg/patterns/tabs/ & https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/examples/disclosure-navigation/
- **W3C WCAG 2.2 SC 2.4.1 (Bypass Blocks) & MDN `<nav>` / `aria-current` / View Transitions:** https://www.w3.org/WAI/WCAG22/Understanding/bypass-blocks.html, https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/nav, https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-current & https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API

## Code References

Production reference directory included directly inside this skill package. Adapt paths to match the target project's conventions (`app/`, `src/components/`, CSS Modules, etc.).

```text
navigation-flows-system/
├── SKILL.md
├── references/
│   ├── urls.md                       # Verified URL reference library
│   └── code-refs.md                  # Annotated directory & snippet index
├── src/
│   ├── styles/
│   │   ├── tokens.css                # Nav height, 44px targets, z-layers, state colors
│   │   └── components/
│   │       ├── skip-link.css         # WCAG 2.4.1 bypass link
│   │       ├── global-nav.css        # Primary masthead + mobile disclosure drawer
│   │       ├── local-sidebar.css     # Scoped section sidebar navigation
│   │       ├── breadcrumb.css        # <ol> breadcrumb + CSS-only "/" separator
│   │       ├── tabs.css              # WAI-ARIA tablist + overflow-safe bar
│   │       └── stepper-flow.css      # Multi-step indicator + stable route viewport
│   └── scripts/
│       ├── roving-tabs.js            # Roving tabindex + Arrow/Home/End + hash sync
│       ├── disclosure-nav.js         # aria-expanded + Escape & outside-focus close
│       └── route-transitions.js      # History API + startViewTransition + reduced-motion
└── demo/
    └── index.html                    # Self-contained interactive demo (Patterns A–E)
```

| # | File | Lines | Symbol / Selector | Purpose & Reuse Mode |
|---|---|---|---|---|
| 1 | [`src/styles/tokens.css`](./src/styles/tokens.css) | `L1–L33` | `:root` | Nav geometry, z-layers, focus ring, state tokens — **REUSE AS-IS** |
| 2 | [`src/styles/components/skip-link.css`](./src/styles/components/skip-link.css) | `L1–L28` | `.skip-link` | Focus-revealed bypass block link — **REUSE AS-IS** |
| 3 | [`src/styles/components/global-nav.css`](./src/styles/components/global-nav.css) | `L1–L98` | `.global-nav`, `.mobile-menu-toggle` | Sticky 5–7 item masthead + mobile drawer — **ADAPT** breakpoint/brand |
| 4 | [`src/styles/components/local-sidebar.css`](./src/styles/components/local-sidebar.css) | `L1–L56` | `.local-nav`, `.local-nav__link` | Section-scoped sidebar navigation — **ADAPT** |
| 5 | [`src/styles/components/breadcrumb.css`](./src/styles/components/breadcrumb.css) | `L1–L48` | `.breadcrumb__list`, `.breadcrumb__item` | Ordered trail + silent CSS `/` separator — **REUSE AS-IS** |
| 6 | [`src/styles/components/tabs.css`](./src/styles/components/tabs.css) | `L1–L47` | `.tabs`, `[role="tab"]`, `[role="tabpanel"]` | Horizontal scroll-safe tab bar — **REUSE AS-IS** |
| 7 | [`src/styles/components/stepper-flow.css`](./src/styles/components/stepper-flow.css) | `L1–L55` | `.stepper`, `.route-viewport` | `aria-current="step"` indicator + CLS-free viewport — **ADAPT** |
| 8 | [`src/scripts/roving-tabs.js`](./src/scripts/roving-tabs.js) | `L1–L54` | `initTabs()` | WAI-ARIA APG roving tabindex & arrow keys — **REUSE AS-IS** |
| 9 | [`src/scripts/disclosure-nav.js`](./src/scripts/disclosure-nav.js) | `L1–L37` | `initDisclosureNav()` | Mobile/dropdown disclosure + `Escape` focus return — **REUSE AS-IS** |
| 10 | [`src/scripts/route-transitions.js`](./src/scripts/route-transitions.js) | `L1–L47` | `createRouter()` | History `pushState`/`popstate` + View Transitions — **ADAPT** to router |
| 11 | [`demo/index.html`](./demo/index.html) | `L1–L1059` | Interactive app shell | Live Patterns A–E + simulated URL/history & ARIA telemetry — **REFERENCE** |

## Tools & Permissions

| Tool / API | Permission | Purpose | Forbidden use |
|---|---|---|---|
| `read_file` | Read-only | Inspect router setup, existing `<nav>` landmarks, tokens | — |
| `write_file` / `edit_file` | Write | Author semantic navigation components, styles, controllers | Never overwrite app router config without approval |
| `bash` | Execute | Run existing build, typecheck, linter, Playwright/axe tests | Never install unrequested routing/UI packages |
| `fetch_page` | Network read | Verify W3C APG / MDN / UX documentation | Never fabricate or guess URLs |

## Guardrails & Constraints

- Never use `<div onclick>` or `<span onclick>` for navigation links or tab triggers — use `<a href>` for URLs and `<button type="button">` for in-page controls.
- Never apply WAI-ARIA `role="menu"` / `role="menubar"` to standard website navigation links — use semantic lists inside `<nav>` with the Disclosure pattern (`aria-expanded`).
- Never use `aria-current` on `role="tab"` — use `aria-selected="true"` / `"false"`.
- Never render multiple `<nav>` landmarks on the same page without distinct `aria-label` or `aria-labelledby` names.
- Never place literal `/` or `>` characters as bare text nodes in breadcrumb HTML without hiding them from assistive technology; prefer CSS `::before`.
- Never hijack `Cmd+Click`, `Ctrl+Click`, middle-click, or right-click "Open in new tab" on `<a href>` route links.
- Never run unanimated or motion-heavy route transitions without checking `prefers-reduced-motion: reduce`.

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| "A `<div onClick={() => router.push(...)}>` is cleaner than styling an `<a>`." | Breaks middle-click, open-in-new-tab, SEO crawlability, keyboard `Tab`, and screen-reader link lists. Style the `<a>`. |
| "It's called a navigation menu, so it needs `role='menubar'` and `role='menuitem'`." | W3C APG explicitly warns against `role="menu"` for site navigation: it forces desktop app menu semantics and strips native link behavior. |
| "Users can just hit the browser Back button; we don't need breadcrumbs." | Deep-linked visitors from search or shared URLs have no prior site history — breadcrumbs expose parent levels in one click. |
| "Every tab can stay `tabindex='0'`; keyboard users can just press Tab through them." | Violates WAI-ARIA Tabs pattern and forces extra Tab stops before reaching panel content. Use roving `tabindex` + arrow keys. |
| "Let's put 12 links in the top navbar so stakeholders all get space." | Exceeds working-memory chunking (5–7 items), causes mobile/tablet overflow, and buries primary actions. Group secondary items under local/footer nav. |
| "Removing `:focus` outlines makes the navbar look cleaner." | Locks out sighted keyboard users and fails WCAG 2.4.7 / 2.4.11. Use crisp `:focus-visible` rings. |

## Red Flags

Stop and fix immediately if you spot any of these:

- [ ] `<a href="#">` or `<a onClick>` with no real destination URL used as a button/tab trigger.
- [ ] Multiple `<nav>` elements on a page where two or more lack unique accessible names.
- [ ] `role="tab"` elements missing `aria-selected`, `aria-controls`, or roving `tabindex="-1"` on inactive tabs.
- [ ] `aria-current="page"` missing on active nav/breadcrumb links, or applied to more than one sibling in the same list.
- [ ] Breadcrumb separators (`/` or `>`) placed directly in the DOM without CSS pseudo-elements or `aria-hidden="true"`.
- [ ] Mobile hamburger drawer that cannot be closed with `Escape` or has touch targets smaller than `44×44px`.
- [ ] Client route changes that leave keyboard focus stranded on a destroyed node or fail on browser `Back`/`Forward`.

## Verification

After implementing or refactoring navigation, verify using the project's existing tooling and report each item as **Pass / Fail / Not run (reason)**:

- [ ] **Bypass block:** First `Tab` press reveals "Skip to main content" and moves focus cleanly to `<main>`
- [ ] **Landmark inventory:** Every `<nav>` has a distinct, descriptive `aria-label` or `aria-labelledby`; `<main>` is unique
- [ ] **Menu conciseness & active state:** Top-level global nav stays focused (~5–7 items), active route sets `aria-current="page"`, and active state does not rely on color alone
- [ ] **Mobile disclosure:** Drawer toggle updates `aria-expanded`, closes on `Escape` returning focus to the toggle button, and exposes `≥ 44×44px` touch targets
- [ ] **Breadcrumbs:** Uses `<nav aria-label="Breadcrumb">` + `<ol>`, CSS-only separators silent to AT, and `aria-current="page"` on the current leaf
- [ ] **Tabs (if present):** `role="tablist"` / `role="tab"` / `role="tabpanel"` wired; roving `tabindex` (`0` active, `-1` inactive); `ArrowLeft`/`ArrowRight`/`Home`/`End` work
- [ ] **Deterministic paths:** Direct deep links render the exact view/tab, `Back`/`Forward` (`popstate`) restores state accurately, and modifier-clicks (`Cmd/Ctrl+Click`) still open a new browser tab
- [ ] **Zero CLS & motion safety:** Route/tab switches cause zero header/sidebar jump, and `prefers-reduced-motion: reduce` disables transition animations
- [ ] **Zoom & narrow widths:** Tested at `320px` width and `200%` zoom with no clipped or overlapping navigation items
- [ ] **References integrity:** All URLs in `URL References` verified live; all paths and line ranges in `Code References` match actual files

## See Also & Connected Front-End Pipeline

- **Master 13-Step Roadmap:** [`../FRONTEND_UI_DESIGN_SYSTEM_ROADMAP.md`](../FRONTEND_UI_DESIGN_SYSTEM_ROADMAP.md) *(Step 3 of 13 · Layer 1: Layout & Structure)*
- **Local Package Files:** [`references/urls.md`](./references/urls.md) · [`references/code-refs.md`](./references/code-refs.md) · [`demo/index.html`](./demo/index.html)
- **Previous Steps (Steps 1–2):** [`../grid-spacing-system/SKILL.md`](../grid-spacing-system/SKILL.md) (macro app shells & gutters) · [`../visual-hierarchy-system/SKILL.md`](../visual-hierarchy-system/SKILL.md) (semantic headings & scan priority)
- **Next Pipeline Step (Step 4 · Layer 2):** [`../color-token-system/SKILL.md`](../color-token-system/SKILL.md) — Semantic Light/Dark surface, border, and active-indicator tokens
- **Connected Motion & Primitives (Steps 7–10):** [`../core-ui-primitives/SKILL.md`](../core-ui-primitives/SKILL.md) (`[popover]` menus & `<dialog>` drawers), [`../interactive-data-states/SKILL.md`](../interactive-data-states/SKILL.md) (focus/active/loading states), [`../transitions-micro-interactions/SKILL.md`](../transitions-micro-interactions/SKILL.md) (top-layer drawer motion)
- **Quality & System Gates (Steps 11–13):** [`../responsive-behavior-system/SKILL.md`](../responsive-behavior-system/SKILL.md) (`44px` touch nav), [`../accessibility-a11y-system/SKILL.md`](../accessibility-a11y-system/SKILL.md) (skip links, `scroll-margin-block`, roving tablists), [`../design-systems-handoff/SKILL.md`](../design-systems-handoff/SKILL.md)
