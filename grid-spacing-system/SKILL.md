---
name: grid-spacing-system
description: Builds token-driven CSS Grid and logical spacing systems for macro page shells and micro component layouts. Use when creating page containers, intrinsic auto-fit card grids, dashboard tracks, subgrid card alignment, or fluid --space-* scales with gap and clamp(). Triggers on: "CSS grid", "spacing scale", "gutter", "page shell", "card grid", "subgrid", "fluid spacing". Do not use for @container component queries and touch-target sizing (see responsive-behavior-system), single-axis control groups (see core-ui-primitives), or typographic scale hierarchy (see visual-hierarchy-system).
license: MIT
compatibility: Modern browsers supporting CSS @layer, CSS Grid, subgrid, gap, logical properties, clamp(), and custom properties.
metadata:
  version: "2.0.0"
  author: "Senior Frontend Engineering"
  tags: [css, grid, subgrid, spacing, layout, design-tokens, frontend]
  updated: "2026-12-03"
---

# CSS Grid & Spacing System

## Overview

Produces **token-driven, CSS-native layout geometry** — page shells, card grids, dashboards, and section rhythm — that stays predictable across viewports without ad-hoc pixel nudges. Success means: every spacing value traces to a named token, every track is defined with `fr` / `minmax()` / `repeat()`, gutters use `gap` (never margin hacks), and the layout is fluid via `clamp()` + mobile-first `min-width` queries.

As a senior front-end engineer, you treat layout as a **system**, not a collection of one-off fixes. If a value appears twice, it becomes a token. If a pattern repeats, it becomes a utility or component class.

## When to Use

Use this skill when the user asks to:

- Build or fix a **page layout** (header / sidebar / main / footer, holy grail, dashboard shell)
- Create a **card grid, product grid, or gallery** that must be responsive without breakpoint sprawl
- Define a **spacing scale, gutter system, or container** for a design system
- Align **nested card internals** (title / description / actions) across cards of varying content length
- Implement **full-bleed + constrained text** layouts (article pages, marketing pages)
- Convert **margin-based spacing** to `gap` + tokens, or fixed breakpoints to **fluid `clamp()`** spacing
- Add **subgrid** alignment for nested grids

Do NOT use this skill when:

- The component is **one-dimensional** (a toolbar, nav row, chip group) — use Flexbox instead. Grid is for two-dimensional structure.
- The task is **backend, API, or data** work — this skill covers CSS layout only.
- The project uses a **CSS-in-JS layout engine** (e.g. styled-system, Panda) — adapt the token model, do not force raw CSS.

## Verify With What the Project Has

Before writing any CSS, inspect the project and reuse its conventions:

- [ ] Read the CSS entry point (`src/styles/main.css`, `globals.css`, `index.css`) — where do tokens live?
- [ ] Check `package.json` / `tailwind.config.*` / `postcss.config.*` — is Tailwind, CSS Modules, or vanilla CSS in use? Match it.
- [ ] Find the existing spacing tokens (`--space-*`, `--spacing-*`, Tailwind `spacing` scale). **Reuse them; never invent a parallel scale.**
- [ ] Check the existing container / layout utilities (`.container`, `.shell`, `.wrapper`). Extend, don't duplicate.
- [ ] Check `index.html` for the viewport meta tag — without it, mobile renders at desktop width and every fluid token lies.
- [ ] Confirm the reset: `box-sizing: border-box` on `*, *::before, *::after` and `img, video { max-width: 100%; height: auto; display: block; }`.

**Rule:** If the project already has a token or utility for a value, use it. Adding a duplicate token is a defect.

## Inputs & Prerequisites

| Input | Required? | Format | Example |
|---|---|---|---|
| Target layout / component | Yes | Natural language + optional screenshot/Figma | "3-column product grid, cards align actions at bottom" |
| Existing token file path | Yes | Repo-relative path | `src/styles/tokens.css` |
| Container max-width | No | `rem` / `px` | `80rem` (1280px) |
| Min card width | No | `rem` / `px` | `17.5rem` (280px) |
| Breakpoint strategy | No | Mobile-first `min-width` values | `30rem`, `48rem`, `64rem`, `90rem` |

**Prerequisites:**

- [ ] Viewport meta tag present: `<meta name="viewport" content="width=device-width, initial-scale=1">`
- [ ] `box-sizing: border-box` reset applied
- [ ] Browser targets support Grid + `gap` + `clamp()` (Baseline Widely Available since 2020–2023)
- [ ] Subgrid only where needed — verify target browsers support it (Baseline since Sep 2023); provide a non-subgrid fallback

## Outputs

| Output | Format | Location |
|---|---|---|
| Token layer | CSS custom properties | `src/styles/tokens.css` (or project's token file) |
| Layout layer | Grid shell + container classes | `src/styles/layout.css` |
| Component grids | Card / product / dashboard classes | `src/styles/components/*.css` or co-located |
| Summary report | Markdown | Chat response — what was built, tokens used, checks run |

## Execution Protocol

1. **Confirm trigger:** Verify the request matches "When to Use". If it is a Flexbox-only task, stop and say so.
2. **Inspect the project:** Read the token file, layout file, and every file in [Code References](#code-references). Note existing tokens and utilities.
3. **Check prerequisites:** Viewport meta, reset, browser support. If missing, fix or flag before proceeding.
4. **Load references:** Fetch the URL References you need (MDN Grid, web.dev Grid, CSS-Tricks). Open code reference files at the stated lines.
5. **Plan:** State your approach in 3–5 bullets: shell pattern, token scale, grid pattern, responsive strategy, subgrid need.
6. **Build tokens first:** Define `--space-*`, `--gutter`, `--container-max` in `:root`. Never hardcode a spacing value in a component.
7. **Build the shell:** Page shell with `minmax(gutter, 1fr)` outer tracks + centered max-width column. Children default to `grid-column: 2`.
8. **Build component grids:** Use `repeat(auto-fit, minmax(min(100%, X), 1fr))` for intrinsic responsiveness; add `min-width` queries only for structural change.
9. **Align internals:** Where card internals must align, apply `display: grid; grid-template-rows: subgrid; grid-row: span N`.
10. **Handle edge cases:** Apply the Loading/Errors section (overflow, empty grid, long content, RTL).
11. **Verify:** Run the [Verification](#verification) checklist. Report Pass / Fail / Not run per item.
12. **Report:** Summarize tokens created, patterns used, references consulted, and any checks not run.

## Architecture / Design Principles

### Principle 1 — Columns & Tracks: Two-Dimensional Structure with CSS Grid

Define page structure with `grid-template-columns`, `fr` units, `minmax()`, and `repeat(auto-fit, ...)`. Use **subgrid** when nested cards or rows must align with parent tracks.

**Prefer intrinsic sizing over breakpoint sprawl:**

```css
/* Good: Intrinsic — columns adapt to available width, no media queries needed */
.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 17.5rem), 1fr));
  gap: var(--space-6) var(--gutter);
}

/* Avoid: Breakpoint sprawl — 4 queries to do what one line does */
.card-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 24px;
}
@media (min-width: 640px) { .card-grid { grid-template-columns: repeat(2, 1fr); } }
@media (min-width: 1024px) { .card-grid { grid-template-columns: repeat(3, 1fr); } }
@media (min-width: 1440px) { .card-grid { grid-template-columns: repeat(4, 1fr); } }
```

**Key track functions:**

| Function | Use | Example |
|---|---|---|
| `fr` | Share free space proportionally | `1fr 2fr` (sidebar + main) |
| `minmax(min, max)` | Clamp a track between bounds | `minmax(0, 80rem)` (container), `minmax(280px, 1fr)` (cards) |
| `repeat(auto-fit, ...)` | Fill row, collapse empty tracks | Responsive card grids |
| `repeat(auto-fill, ...)` | Fill row, keep empty tracks | Fixed-count grids that must preserve track count |
| `subgrid` | Inherit parent tracks | Aligned card internals |

> **Senior rule:** Always wrap the min in `min()` for card grids — `minmax(min(100%, 17.5rem), 1fr)` — so a single card never overflows a narrow container. This is the most common Grid overflow bug in production.

### Principle 2 — Gutters: Use `gap`, Never Margin Hacks

Use `gap`, `column-gap`, and `row-gap` to space tracks. Margins on grid items double up at edges, collapse unpredictably, and break when items wrap.

```css
/* Good: gap — clean, no outer-edge doubling, works with wrapping */
.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-6);
}

/* Avoid: margin hacks — outer edges get extra space, last row misaligns */
.grid { display: grid; grid-template-columns: repeat(3, 1fr); }
.grid > * { margin: 12px; } /* ❌ 24px between items, 12px at edges */
```

**Gap rules:**

- `gap: var(--space-6)` sets both axes. `gap: var(--space-8) var(--gutter)` sets row then column.
- Percentage gaps resolve against the container's content box — prefer token lengths for predictability.
- `gap` works identically in Grid, Flexbox, and multi-column layouts — one mental model everywhere.

### Principle 3 — Margins & Outer Containers: Fluid, Centered, Logical

Control outer viewport breathing room with **logical properties** (`padding-inline`, `margin-inline`) and a centered max-width container. Scale fluidly with `clamp()` and mobile-first `min-width` queries.

```css
/* Good: Logical + fluid — RTL-safe, scales without breakpoints */
.page-shell {
  display: grid;
  grid-template-columns:
    minmax(var(--gutter), 1fr)
    minmax(0, var(--container-max))
    minmax(var(--gutter), 1fr);
  row-gap: var(--space-8);
}
.page-shell > * { grid-column: 2; }

/* Avoid: Physical + fixed — breaks in RTL, jumps at breakpoints */
.page-shell { padding-left: 16px; padding-right: 16px; max-width: 1280px; margin: 0 auto; }
```

**Why logical properties matter:** `padding-inline` follows the writing direction. In RTL (Arabic, Hebrew), `inline-start` flips automatically. Physical `padding-left` does not. Every new layout in 2026 should use logical properties by default.

### Principle 4 — Spacing Scales: One Base Unit, Named Tokens

Codify a base unit (commonly `4px` / `0.25rem`) into custom properties (`--space-1` … `--space-12`) plus fluid tokens. Every padding, gap, and section rhythm value must trace to a token.

```css
:root {
  /* Base rhythm: 4px (0.25rem) scale */
  --space-unit: 0.25rem;
  --space-1: calc(var(--space-unit) * 1);    /* 4px  */
  --space-2: calc(var(--space-unit) * 2);    /* 8px  */
  --space-3: calc(var(--space-unit) * 3);    /* 12px */
  --space-4: calc(var(--space-unit) * 4);    /* 16px */
  --space-5: calc(var(--space-unit) * 5);    /* 20px */
  --space-6: calc(var(--space-unit) * 6);    /* 24px */
  --space-8: calc(var(--space-unit) * 8);    /* 32px */
  --space-10: calc(var(--space-unit) * 10);  /* 40px */
  --space-12: calc(var(--space-unit) * 12);  /* 48px */

  /* Fluid section / gutter spacing */
  --gutter: clamp(var(--space-4), 2.5vw, var(--space-8));
  --section-block: clamp(var(--space-8), 6vw, calc(var(--space-12) * 2));
  --container-max: 80rem;
}
```

**Token rules:**

- Name tokens by **role** (`--gutter`, `--section-block`) at the component level; by **scale** (`--space-6`) at the primitive level.
- Never write a raw `px`/`rem` spacing value in a component. If it is not a token, it does not ship.
- Fluid tokens use `clamp(min, preferred, max)` where preferred includes a `vw` term so spacing scales smoothly between breakpoints.

### Principle 5 — Subgrid: Align Nested Internals to Parent Tracks

When sibling cards must align their internals (titles on one row, descriptions on the next, actions pinned to the bottom) regardless of content length, make each card a subgrid of the parent's rows.

```css
/* Good: Subgrid — all card titles align, all actions pin to bottom */
.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 17.5rem), 1fr));
  gap: var(--space-6);
}
.card {
  display: grid;
  grid-template-rows: subgrid;
  grid-row: span 4; /* image, title, description, actions */
  gap: var(--space-4);
}
.card__actions { margin-top: auto; }

/* Avoid: Flexbox + margin-top:auto hack — fragile, breaks with variable rows */
.card { display: flex; flex-direction: column; }
.card__actions { margin-top: auto; } /* works until a card has extra rows */
```

**Subgrid rules:**

- The subgridded element must **span** the parent tracks it inherits (`grid-row: span 4`).
- Line numbering **restarts** inside the subgrid — design components to be position-independent.
- A subgridded dimension has **no implicit grid** — auto-placed overflow items pile into the last track. Only use subgrid when item count is known.
- Always provide a fallback: `@supports not (grid-template-rows: subgrid)` → fall back to flex column + `margin-top: auto`.

## State Management / Data Handling

Layout has no runtime state — but it has **token state**. Treat tokens as the single source of truth.

**Choose the simplest approach that works:**

```css
/* Layer order: tokens → base → layout → components → utilities */
/* 1. Tokens (primitives + fluid)  2. Base (reset, body)  3. Layout (shell, container) */
/* 4. Components (card, product)   5. Utilities (spacing helpers, if needed) */
```

**Rules:**

- Tokens live in **one file** (`tokens.css`). Components consume them; they never redefine them.
- A token change must be **globally safe** — if changing `--space-6` breaks a component, the component was misusing the token.
- Avoid token sprawl: if a token is used once, inline it. Tokens earn their existence through reuse.
- Document every token with its computed `px` value in a comment (see Principle 4).

## Quality Standards

### Standard 1 — No Overflow, Ever

Every grid must survive its narrowest container without horizontal scroll.

```css
/* Good: min(100%, X) prevents single-track overflow */
grid-template-columns: repeat(auto-fit, minmax(min(100%, 17.5rem), 1fr));

/* Avoid: fixed min overflows narrow containers */
grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); /* ❌ overflows < 280px */
```

**Check:** Resize to 320px. No horizontal scrollbar. Also test with the longest unbroken string (a URL, a German compound word) inside a card.

### Standard 2 — Logical Properties by Default

Use `padding-inline`, `margin-inline`, `inset-inline`, `border-inline` — never physical `left`/`right` for layout spacing.

```css
/* Good: RTL-safe */
.container { padding-inline: var(--gutter); margin-inline: auto; }

/* Avoid: LTR-only */
.container { padding-left: 16px; padding-right: 16px; margin-left: auto; margin-right: auto; }
```

**Check:** Set `dir="rtl"` on `<html>`. Layout must mirror correctly with zero CSS changes.

### Standard 3 — Fluid Before Breakpoints

Prefer `clamp()` + intrinsic Grid sizing. Reserve `@media (min-width: ...)` for **structural** change (sidebar appears, columns change count), not for nudging spacing.

```css
/* Good: Fluid section rhythm — no breakpoints */
.section { padding-block: clamp(var(--space-8), 6vw, calc(var(--space-12) * 2)); }

/* Avoid: Breakpoint spacing jumps */
.section { padding-block: 32px; }
@media (min-width: 768px) { .section { padding-block: 64px; } }
@media (min-width: 1200px) { .section { padding-block: 96px; } }
```

**Check:** Drag the viewport slowly. Spacing should scale continuously, never jump.

### Standard 4 — Accessibility of Fluid Values

Fluid type/spacing in viewport units must include a `rem` component so it still scales with user zoom (WCAG 1.4.4, failure F94).

```css
/* Good: rem component keeps zoom working */
--step-1: clamp(1.25rem, 1.1rem + 0.75vw, 1.75rem);

/* Avoid: pure vw — breaks at 200% zoom */
--step-1: clamp(1.25rem, 2.5vw, 1.75rem); /* ❌ no rem term */
```

**Check:** Zoom to 200%. Text and spacing must scale. Max must be ≥ 2× min for text.

## Responsive / Compatibility / Portability

Design mobile-first, then expand with `min-width` queries. Test at these breakpoints: **320px, 768px, 1024px, 1440px** — plus the narrowest container the component will ever live in (e.g. a 280px sidebar).

```css
/* Mobile-first: base = single column, no query */
.layout { display: grid; gap: var(--space-6); }

/* Expand upward only for structural change */
@media (min-width: 48rem) { .layout { grid-template-columns: 2fr 1fr; } }
@media (min-width: 64rem) { .layout { grid-template-columns: 3fr 1fr; gap: var(--space-8); } }
```

**Compatibility matrix:**

| Feature | Baseline | Fallback |
|---|---|---|
| CSS Grid + `gap` | Widely available (2017) | None needed |
| `clamp()` | Widely available (Jul 2020) | Fixed token value |
| Subgrid | Widely available (Sep 2023) | Flex column + `margin-top: auto` |
| Container queries | Widely available (Aug 2025) | Media queries |
| Logical properties | Widely available | Physical properties (legacy only) |

## Loading, Errors & Edge Cases

```css
/* Skeleton loading (not spinners for content) — reserve grid tracks so layout doesn't shift */
.card-grid--loading .card {
  min-height: 20rem;
  background: linear-gradient(90deg, #eee 25%, #f7f7f7 50%, #eee 75%);
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
}

/* Empty state — grid with zero items must not collapse the section */
.card-grid:empty::after {
  content: "No items yet.";
  grid-column: 1 / -1;
  padding: var(--space-8);
  text-align: center;
  color: #666;
}
```

| Situation | Behavior |
|---|---|
| **Loading** | Skeleton cards reserve track space; no layout shift when content arrives |
| **Empty** | `:empty` message spanning `1 / -1`; section keeps its rhythm |
| **Long content** | `min-width: 0` on grid items prevents blowout; `overflow-wrap: anywhere` for URLs |
| **Image overflow** | `img { max-width: 100%; height: auto; display: block; }` — always |
| **RTL** | Logical properties mirror automatically; verify with `dir="rtl"` |
| **Subgrid unsupported** | `@supports not (grid-template-rows: subgrid)` → flex fallback |
| **Single item** | `auto-fit` collapses empty tracks (item stretches); `auto-fill` preserves them — choose deliberately |

## Real-World Implementation Patterns

Pick the canonical pattern from [`src/`](./src/) and [`references/code-refs.md`](./references/code-refs.md) rather than inventing ad-hoc grids:

- **Pattern A — Holy Grail / App Shell** ([`src/styles/layout.css`](./src/styles/layout.css)): Named `grid-template-areas` (`header` / `nav` / `main` / `aside` / `footer`) with `15rem minmax(0, 1fr) 18rem` tracks collapsing cleanly to `1fr` on narrow screens.
- **Pattern B — Intrinsic Card Grid + Subgrid** ([`src/styles/components/card.css`](./src/styles/components/card.css), [`src/styles/components/product.css`](./src/styles/components/product.css)): `repeat(auto-fit, minmax(min(100%, 17.5rem), 1fr))` paired with `@supports (grid-template-rows: subgrid)` so titles, descriptions, and action footers align across sibling cards.
- **Pattern C — Full-Bleed + Constrained Prose** ([`src/pages/article.css`](./src/pages/article.css)): `minmax(var(--gutter), 1fr) minmax(0, 42rem) minmax(var(--gutter), 1fr)` with `.article__media--bleed { grid-column: 1 / -1 }`.
- **Pattern D — Multi-Span Dashboard Widgets** ([`src/styles/components/dashboard.css`](./src/styles/components/dashboard.css)): 4-column `minmax(0, 1fr)` widget grid (`span 2` wide/tall) collapsing to 2 columns (`<= 64rem`) and 1 column (`<= 37.5rem`).
- **Pattern E — Container Query Grid** ([`demo/index.html`](./demo/index.html)): `container-type: inline-size` wrapper adapting the same card component to sidebar vs. main-column slots; see [`../responsive-behavior-system/SKILL.md`](../responsive-behavior-system/SKILL.md) for full `@container` architecture.

> **Senior note:** Grid handles two-dimensional page/section tracks; Flexbox handles one-dimensional control internals. Combine both deliberately.

## URL References

Full annotated table of **12 verified MDN, Google `web.dev`, CSS-Tricks, and 2026 responsive layout sources** (`2026-12-01`) lives in [`references/urls.md`](./references/urls.md). Key anchors:
- **MDN — CSS Grid Layout, Subgrid & `gap`:** https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Grid_layout & https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Grid_layout/Subgrid
- **MDN — `clamp()`, Container Queries & Logical Properties:** https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/clamp, https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Containment/Container_queries & https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Logical_properties_and_values
- **Google `web.dev` — Learn CSS: Grid:** https://web.dev/learn/css/grid

## Code References

Full snippet index in [`references/code-refs.md`](./references/code-refs.md):

| # | File | Lines | Symbol / Function | Purpose |
|---|---|---|---|---|
| 1 | [`src/styles/tokens.css`](./src/styles/tokens.css) | `L1–L16` | `:root` tokens | Spacing scale (`--space-*`), `--gutter`, `--container-max` — **REUSE AS-IS** |
| 2 | [`src/styles/layout.css`](./src/styles/layout.css) | `L1–L25` | `.page-shell`, `.app-shell` | 3-track centered shell & Holy Grail grid — **REUSE AS-IS** |
| 3 | [`src/styles/components/card.css`](./src/styles/components/card.css) | `L1–L24` | `.card-grid`, `.card` | `auto-fit` + `minmax(min(100%,…))` + `subgrid` — **ADAPT** |
| 4 | [`src/styles/components/product.css`](./src/styles/components/product.css) | `L1–L18` | `.product-grid` | `auto-fill` product catalog grid — **ADAPT** |
| 5 | [`src/styles/components/dashboard.css`](./src/styles/components/dashboard.css) | `L1–L22` | `.dashboard`, `.widget--*` | Multi-span widget grid + responsive collapse — **ADAPT** |
| 6 | [`src/pages/article.css`](./src/pages/article.css) | `L1–L17` | `.article` | Full-bleed + constrained prose (3-track) — **REUSE AS-IS** |
| 7 | [`src/styles/base.css`](./src/styles/base.css) | `L1–L15` | Reset block | `box-sizing`, intrinsic media `max-inline-size: 100%` — **REUSE AS-IS** |

## Tools & Permissions

| Tool / API | Permission | Purpose | Forbidden use |
|---|---|---|---|
| `read_file` | Read-only | Inspect tokens, layout, code refs | — |
| `bash` | Execute | Run build / lint / stylelint | Never install deps without approval |
| `fetch_page` | Network read | Verify URL references | Never bypass paywalls |

**Never:** Add a CSS framework or preprocessor to "fix" layout. Never overwrite the project's token file without migrating existing tokens. Never ship a raw spacing value in a component.

## Guardrails & Constraints

- Never write a raw `px`/`rem` spacing value in a component — every value traces to a token.
- Never use margin hacks to space grid items — use `gap`.
- Never use physical `left`/`right` for layout spacing — use logical properties.
- Never invent a URL, token name, or file path.
- Never claim a check passed that was not actually run.
- Never use `subgrid` for auto-placed items of unknown count (no implicit grid).
- Always ask before: changing the base unit, renaming tokens, or altering the container max-width.

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| "A margin on each card is simpler than gap." | Margins double at edges and break on wrap. `gap` is one line and always correct. |
| "I'll just add a breakpoint for this spacing." | Fluid `clamp()` scales continuously. Breakpoints create jumps and maintenance debt. |
| "280px min is fine for cards." | It overflows containers under 280px. `min(100%, 280px)` is the senior default. |
| "Subgrid will handle any number of items." | Subgridded dimensions have no implicit grid. Unknown counts pile into the last track. |
| "Physical padding-left is fine, we only support LTR." | RTL support is free with logical properties. Physical values are a future bug. |
| "I'll hardcode 24px here, it's a one-off." | One-offs become the system. Tokenize it or it becomes tech debt. |
| "I couldn't verify the URL, but it looks right." | Unverified URLs are how agents hallucinate. Mark it and find a real source. |

## Red Flags

Stop and reconsider if you see:

- [ ] A spacing value in a component that is not a token.
- [ ] `margin` used to space grid/flex items instead of `gap`.
- [ ] `padding-left` / `margin-right` in new layout code.
- [ ] `minmax(280px, 1fr)` without `min(100%, …)` wrapping.
- [ ] `subgrid` applied to a grid with unknown item count.
- [ ] A breakpoint that only nudges spacing (should be `clamp()`).
- [ ] Horizontal scrollbar at 320px.
- [ ] A code reference file that does not exist at the stated lines.

## Verification

After completing the task, check what you can with the project's own tooling. Do not add dependencies or install toolchains only to verify — state which checks you could not run.

- [ ] Every spacing value traces to a `--space-*` / fluid token — zero raw values in components
- [ ] Gutters use `gap` / `column-gap` / `row-gap` — zero margin hacks
- [ ] Outer container uses logical properties + `margin-inline: auto` + max-width
- [ ] Card grids use `minmax(min(100%, X), 1fr)` — no overflow at 320px
- [ ] Subgrid cards align internals; fallback exists for unsupported browsers
- [ ] Fluid spacing uses `clamp()` with a `rem` component (zoom-safe)
- [ ] Layout works at 320px, 768px, 1024px, 1440px with no horizontal scroll
- [ ] RTL check: `dir="rtl"` mirrors layout with zero CSS changes
- [ ] Loading (skeleton), empty (`:empty`), and long-content states handled
- [ ] Every URL in URL References was fetched; every code ref exists at stated lines
- [ ] No console errors; no failing tests / lint errors (as applicable)

Report each check as **Pass / Fail / Not run (reason)**. Never claim a check passed that was not run.

## See Also & Connected Front-End Pipeline

- **Master 13-Step Roadmap:** [`../FRONTEND_UI_DESIGN_SYSTEM_ROADMAP.md`](../FRONTEND_UI_DESIGN_SYSTEM_ROADMAP.md) *(Step 1 of 13 · Layer 1: Layout & Structure)*
- **Local Package Files:** [`references/urls.md`](./references/urls.md) · [`references/code-refs.md`](./references/code-refs.md) · [`demo/index.html`](./demo/index.html)
- **Upstream Foundation (Step 0 / Layer 6):** [`../design-systems-handoff/SKILL.md`](../design-systems-handoff/SKILL.md) — W3C DTCG `--space-*` & dimension token source of truth
- **Next Pipeline Step (Step 2):** [`../visual-hierarchy-system/SKILL.md`](../visual-hierarchy-system/SKILL.md) — Order headings, focal weight, and scan hierarchy inside these grid tracks
- **Layer 1 Peer (Step 3):** [`../navigation-flows-system/SKILL.md`](../navigation-flows-system/SKILL.md) — Wire `<header>`, `<nav>`, `<main>`, and sidebar landmarks into the app shell
- **Downstream Consumers & Gates:** [`../core-ui-primitives/SKILL.md`](../core-ui-primitives/SKILL.md) (one-dimensional Flexbox/card internals), [`../responsive-behavior-system/SKILL.md`](../responsive-behavior-system/SKILL.md) (`320px` reflow & `@container` slots), [`../accessibility-a11y-system/SKILL.md`](../accessibility-a11y-system/SKILL.md) (DOM vs. visual tab order)
