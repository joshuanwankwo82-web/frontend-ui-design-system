---
name: visual-hierarchy-system
description: Structures page-level visual hierarchy, DOM-to-visual scan order (<h1> -> <h2> -> <h3>), single-primary-CTA focal weight, pricing tier emphasis, table scan alignment, and blurred squint-test verification using canonical typography, spacing, and color tokens. Use when designing hero sections, landing pages, pricing comparisons, editorial layouts, or auditing interfaces that feel flat or cluttered. Triggers on: "visual hierarchy", "focal weight", "heading scan order", "CTA hierarchy", "squint test", "reading order". Do not use for @font-face loading or defining the base --text-* scale (see typography-system), OKLCH color ramps (see color-token-system), or macro CSS Grid shells (see grid-spacing-system).
license: MIT
compatibility: Modern browsers supporting CSS @layer, custom properties, logical spacing, and semantic heading landmarks.
metadata:
  version: "2.0.0"
  author: "Senior Frontend Engineering"
  tags: [visual-hierarchy, scan-order, cta-design, hero-layout, pricing-tables, ux-engineering]
  updated: "2026-12-03"
---

# CSS Visual Hierarchy System

## Overview

Produces **semantic structure backed by measurable design tokens** — typographic scale, weight, contrast, and placement — so users immediately see what matters most first, what supports it, and what comes next. Success means: visual size matches semantic heading levels (`h1`–`h6`), every text role maps to a named token, contrast meets WCAG AA in every state and theme, and DOM order matches visual order so hierarchy never fights accessibility or responsive flow.

As a senior front-end engineer, you do not "eyeball" hierarchy. You **encode** it: HTML semantics first, tokens second, CSS third. If a heading looks bigger than its level allows, the markup is wrong — not the CSS.

## When to Use

Use this skill when the user asks to:

- Build or fix a **hero block, landing section, or page header** where headline → lead → CTA order must be unmistakable
- Define a **typographic scale** (display / heading / body / meta) with fluid `clamp()` sizing
- Establish **heading hierarchy** (`h1`–`h6`) that matches visual size and screen-reader order
- Fix **contrast problems** — low-contrast gray text, weak CTAs, muddy secondary content
- Design **pricing tables, data tables, or dashboards** where scan order drives decisions
- Create **article / editorial layouts** with readable measure, rhythm, and progressive disclosure
- Audit an interface for **hierarchy vs. accessibility conflicts** (visual order ≠ DOM order, skipped heading levels)

Do NOT use this skill when:

- The task is **pure layout geometry** (tracks, gutters, containers) — use `css-grid-spacing-system` instead. Hierarchy assumes the grid exists.
- The task is **color palette creation** from scratch — this skill consumes color tokens; it does not invent brand colors.
- The task is **backend, API, or data** work — this skill covers CSS + HTML semantics only.

## Verify With What the Project Has

Before writing any CSS, inspect the project and reuse its conventions:

- [ ] Read the token files (`src/styles/tokens.css`, `typography.css`, `colors.css`) — what type roles and ink/surface tokens already exist?
- [ ] Check `package.json` / `tailwind.config.*` — is Tailwind, CSS Modules, or vanilla CSS in use? Match it.
- [ ] Audit the existing heading structure: exactly **one `h1` per page**, no skipped levels (`h1` → `h3` without `h2`).
- [ ] Check the font stack and loading strategy (`@font-face`, `next/font`, Google Fonts). Note `font-display` and fallback metrics.
- [ ] Find existing CTA / button styles — extend them; never create a second primary button style.
- [ ] Check theme setup (light/dark via `prefers-color-scheme`, `[data-theme]`, or Tailwind `dark:`). Hierarchy must hold in **both** themes.

**Rule:** If the project already has a type role or ink token for a job, use it. Inventing `--text-hero` alongside an existing `--text-display` is a defect.

## Inputs & Prerequisites

| Input | Required? | Format | Example |
|---|---|---|---|
| Target component / page | Yes | Natural language + optional screenshot/Figma | "Landing hero: headline, lead, 2 CTAs, meta line" |
| Existing token file path | Yes | Repo-relative path | `src/styles/tokens/typography.css` |
| Font family / stack | No | Font name or stack | `"Inter", system-ui, sans-serif` |
| Theme mode | No | Light / dark / both | Both (verify contrast in each) |
| Primary action | Yes | The one thing the user should do | "Start free trial" |

**Prerequisites:**

- [ ] Exactly one `h1` per page; heading levels are sequential
- [ ] DOM order matches intended visual/reading order (no `order` / positioning tricks to fake hierarchy)
- [ ] Viewport meta tag present
- [ ] `box-sizing: border-box` reset applied
- [ ] Contrast checker available (WebAIM Contrast Checker, DevTools, or axe-core)

## Outputs

| Output | Format | Location |
|---|---|---|
| Type tokens | CSS custom properties | `src/styles/tokens/typography.css` |
| Color hierarchy tokens | CSS custom properties | `src/styles/tokens/color.css` |
| Component styles | Hero / card / table classes | `src/styles/components/*.css` |
| Semantic HTML | Correct `h1`–`h6`, `p`, `label` structure | Component / page markup |
| Summary report | Markdown | Chat response — roles defined, ratios verified, checks run |

## Execution Protocol

1. **Confirm trigger:** Verify the request matches "When to Use". If it is pure grid geometry, stop and redirect to `css-grid-spacing-system`.
2. **Inspect the project:** Read token files, existing heading structure, font loading, and every file in [Code References](#code-references).
3. **Check prerequisites:** One `h1`, sequential headings, DOM = visual order, viewport meta. Fix or flag before styling.
4. **Load references:** Fetch the URL References you need (MDN `font-size`, WCAG Contrast, web.dev Typography). Open code reference files at the stated lines.
5. **Plan:** State your approach in 3–5 bullets: type roles, scale ratio, contrast pairs, placement order, responsive behavior.
6. **Define roles before sizes:** Name the text jobs (display, heading, body, meta, label, control). Map each to a token. Never start from a giant generated scale.
7. **Build the scale:** Fluid `clamp()` for display/heading roles; stable `rem` for body, labels, and controls. Keep visual size aligned with semantic levels.
8. **Build contrast pairs:** `--ink-primary` / `--ink-secondary` / `--accent-*` on `--surface-*`. Verify every pair in every state (default, hover, focus, disabled) and both themes.
9. **Order placement:** DOM first, grid tracks second. Primary value + CTA in high-attention zones; whitespace groups related items and separates competing ones.
10. **Handle edge cases:** Apply the Loading/Errors section (zoom, long content, font swap, RTL, dark mode).
11. **Verify:** Run the [Verification](#verification) checklist. Report Pass / Fail / Not run per item.
12. **Report:** Summarize roles defined, ratios verified, references consulted, and any checks not run.

## Architecture / Design Principles

### Principle 1 — Size: Bounded Scale by Role, Aligned with Semantics

Define a bounded scale by **text role** (display, heading, body, caption) using `clamp()` for fluid display sizes and stable `rem` values for body copy and controls. Keep visual size aligned with semantic heading levels (`h1` through `h6`).

```css
:root {
  /* Semantic type roles — fluid only where composition benefits */
  --text-display: clamp(2rem, 4vw + 1rem, 3.5rem);        /* h1 / hero */
  --text-heading: clamp(1.25rem, 1.5vw + 0.85rem, 1.875rem); /* h2 / lead */
  --text-body: 1rem;        /* 16px baseline — stable, never fluid */
  --text-meta: 0.875rem;     /* 14px supporting metadata — stable */

  /* Reading conditions */
  --leading-display: 1.1;   /* tight for large headings */
  --leading-body: 1.6;      /* generous for long-form (min 1.5 per WCAG) */
  --measure: 65ch;          /* 60–70ch reading measure */
}
```

**Prefer role tokens over raw sizes:**

```css
/* Good: Role-based — component declares its job, token decides its size */
.hero-block__title { font-size: var(--text-display); }
.hero-block__lead  { font-size: var(--text-heading); }

/* Avoid: One-off sizes — a card heading quietly becomes a sixth heading level */
.hero-block__title { font-size: 2.75rem; }
.card__title       { font-size: 1.35rem; } /* ❌ untracked, unscalable */
```

**Scale rules:**

- **Fluid only for display/heading roles.** Body copy, labels, controls, and captions stay stable `rem` — drifting body text creates a calmer, more predictable system when it does *not* move.
- Every `clamp()` must include a `rem` component so text still scales at 200% zoom (WCAG 1.4.4, failure F94). Max must be ≥ 2× min for text.
- Visual order must match semantic order: an `h3` must never render larger than an `h2`. If it does, fix the markup.
- Body text: minimum `1rem` (16px). Secondary text: never below `0.75rem` (12px). Test on real devices.
- Line length: `60–70ch` for long-form. Headings: `text-wrap: balance` to avoid orphaned words.

### Principle 2 — Weight: Deliberate Separation, Never Fake Hierarchy

Use font weight deliberately to separate headings, labels, and actions from body copy. Avoid leaning on all-caps or extreme tracking to fake hierarchy, and verify variable-font weights against real rendered text.

```css
:root {
  --weight-regular: 400;
  --weight-medium: 500;
  --weight-bold: 700;
}
```

**Prefer weight + size + color together:**

```css
/* Good: Three signals working together */
.hero-block__title { font-weight: var(--weight-bold); letter-spacing: -0.02em; }
.hero-block__meta  { font-weight: var(--weight-medium); }

/* Avoid: All-caps + tracking as a substitute for hierarchy */
.eyebrow {
  text-transform: uppercase;
  letter-spacing: 0.3em;
  font-weight: 900; /* ❌ shouting instead of structuring */
}
```

**Weight rules:**

- Use **3 weights max** (regular / medium / bold). More than that is noise, not hierarchy.
- All-caps is for short labels only (≤ 3 words). Never for sentences or paragraphs — it slows reading and breaks screen-reader pronunciation in some languages.
- With variable fonts, test the **extremes** you expose (lightest/heaviest) plus the fallback when the axis is unavailable. Ship only the range the interface uses — if you need regular + bold, compare the variable file against two static files.
- `font-weight` numeric values (100–900) map to named weights; relative `bolder`/`lighter` only consider 100/400/700/900. Prefer absolute tokens.

### Principle 3 — Contrast: Tonal Separation Without Gray Mud

Use tonal, color, and surface contrast to separate primary content, secondary metadata, and primary CTAs — without creating low-contrast gray mud. Verify contrast ratios across states and themes.

```css
:root {
  /* Foreground & surface hierarchy (WCAG 2.2 relative luminance verified) */
  --surface-page: #ffffff;
  --surface-elevated: #f8fafc;
  --ink-primary: #0f172a;          /* 17.85:1 on #ffffff | 17.06:1 on #f8fafc (AAA) */
  --ink-secondary: #475569;        /*  7.58:1 on #ffffff |  7.24:1 on #f8fafc (AAA) */
  --accent-primary: #1d4ed8;       /*  6.70:1 with #ffffff (AA) */
  --accent-primary-hover: #1e40af; /*  8.72:1 with #ffffff (AAA) */
  --ink-on-accent: #ffffff;        /* text on accent */
}
```

**Contrast thresholds (WCAG 2.2 AA — SC 1.4.3):**

| Text | Minimum ratio | Example |
|---|---|---|
| Normal text (< 24px, or < 18.66px bold) | **4.5:1** | Body, meta, labels |
| Large text (≥ 24px, or ≥ 18.66px bold) | **3:1** | Display, headings |
| UI components & focus indicators (SC 1.4.11) | **3:1** | Button borders, input outlines |

**Prefer tonal steps over gray soup:**

```css
/* Good: Three clear tonal levels, each verified */
body { color: var(--ink-primary); background: var(--surface-page); }
.meta { color: var(--ink-secondary); } /* verified ≥ 4.5:1 on --surface-page */
.cta-primary { background: var(--accent-primary); color: var(--ink-on-accent); }

/* Avoid: Gray mud — #999 on white is ~2.8:1 and fails AA */
.meta { color: #999999; } /* ❌ fails 4.5:1, unreadable for low vision */
```

**Contrast rules:**

- Verify **every pair** in **every state**: default, hover, focus, active, disabled, placeholder, and both light/dark themes.
- Do not round ratios: 4.499:1 fails 4.5:1. Aim above the threshold with margin.
- Hue alone never carries meaning — light-dark contrast is what matters for color-vision deficiency.
- One primary accent per view. If everything is accent-colored, nothing is. (Isolation effect: a single high-contrast CTA outperforms five competing accents.)

### Principle 4 — Placement: DOM Order, Attention Zones, Whitespace

Order content intentionally in the DOM and grid tracks — leading with primary value and clear CTAs in high-attention zones while letting whitespace group related items and separate competing ones.

```css
.hero-block {
  display: grid;
  gap: 1rem;
  max-width: 65ch;
  background: var(--surface-page);
  color: var(--ink-primary);
}
.hero-block__title { font-size: var(--text-display); font-weight: var(--weight-bold); line-height: 1.1; letter-spacing: -0.02em; margin: 0; }
.hero-block__lead  { font-size: var(--text-heading); font-weight: var(--weight-regular); line-height: 1.35; color: var(--ink-secondary); margin: 0; }
.hero-block__meta  { font-size: var(--text-meta); font-weight: var(--weight-medium); color: var(--ink-secondary); }
.cta-primary {
  justify-self: start;
  padding: 0.75rem 1.25rem;
  border: 0; border-radius: 0.5rem;
  background: var(--accent-primary); color: var(--ink-on-accent);
  font-size: var(--text-body); font-weight: var(--weight-medium);
  line-height: 1.2; cursor: pointer;
}
.cta-primary:hover { background: var(--accent-primary-hover); }
```

**Placement rules:**

- **DOM order = visual order = reading order.** Never use `order`, negative margins, or absolute positioning to make something *look* first that is not first in the DOM. Screen readers and keyboard users get the DOM.
- **One primary focal point per view.** Decide the single most important action before styling anything. Everything else supports it.
- **F-pattern** for text-heavy pages (headings + left-aligned scan path). **Z-pattern** for sparse/marketing pages (logo → headline → CTA in the corners).
- **Whitespace is hierarchy.** More space = more important. Group related items with tight spacing; separate competing items with generous spacing (proximity principle).
- **Progressive disclosure:** show the common/important options first; reveal the rest on demand (details, tabs, "show more").

### Principle 5 — Semantics: Markup Is the Hierarchy

Visual hierarchy must mirror semantic HTML so assistive technologies interpret structure correctly.

```html
<!-- Good: One h1, sequential levels, visual size matches -->
<h1 class="text-display">Ship faster with fewer meetings</h1>
<h2 class="text-heading">How it works</h2>
<h3 class="text-body-strong">Connect your calendar</h3>

<!-- Avoid: Skipped levels + divs styled as headings -->
<div class="text-display">Ship faster</div>   <!-- ❌ no h1 for AT/SEO -->
<h3 class="text-heading">How it works</h3>     <!-- ❌ skipped h2 -->
```

**Semantic rules:**

- Exactly **one `h1`** per page — the primary topic. Multiple `h1`s dilute meaning and confuse assistive tech.
- Headings are **sequential**: `h1` → `h2` → `h3`. Never skip a level to get a size.
- Use `<p>` for body, `<label>` for form controls, `<button>`/`<a>` for actions. Never a `<div>` with a click handler as a CTA.
- If a visual style needs to differ from its level, change the **markup**, not just the CSS.

## State Management / Data Handling

Hierarchy has no runtime state — but it has **token state**. Treat type and ink tokens as the single source of truth.

**Choose the simplest approach that works:**

```css
/* Layer order: tokens → base → layout → components → utilities */
/* 1. Tokens (type roles, weights, ink/surface)  2. Base (body, headings) */
/* 3. Layout (hero, article, table shells)       4. Components (card, pricing) */
```

**Rules:**

- Tokens live in **one file per concern** (`typography.css`, `color.css`). Components consume them; they never redefine them.
- A token change must be **globally safe** — if changing `--text-heading` breaks a component, the component was misusing the role.
- Avoid role sprawl: if a role is used once, inline it. Roles earn their existence through reuse.
- Document every token with its computed `px` value and contrast ratio in a comment.

## Quality Standards

### Standard 1 — Zoom & Resize Survival

Hierarchy must hold at 200% text resize, 320px width, and with user-applied spacing.

```css
/* Good: rem-based, unitless line-height scales with zoom */
body { font-size: var(--text-body); line-height: 1.6; } /* unitless */

/* Avoid: px line-height + pure-vw fluid type — breaks at zoom */
body { font-size: 16px; line-height: 24px; } /* ❌ fixed, doesn't scale */
```

**Check:** Browser zoom 200%. No clipped text, no overlapping lines, no horizontal scroll. Also test with user font-size set to Large in OS settings.

### Standard 2 — Font Loading Stability

Text must remain readable and layout-stable while web fonts load.

```css
@font-face {
  font-family: "Project Sans";
  src: url("/fonts/project-sans-variable.woff2") format("woff2");
  font-style: normal;
  font-weight: 300 800;
  font-display: swap; /* text appears immediately; fallback metrics must match */
}
```

**Check:** Cache disabled + slow 3G. Text appears immediately, does not shift layout when the web font arrives, and the fallback is fully usable if the font never loads.

### Standard 3 — Scanability

A user scanning only headings + CTAs should understand the page in under 5 seconds.

**Check:** Squint test (blur your eyes / zoom out). The headline, primary CTA, and section headings should still be identifiable. If everything looks the same weight, hierarchy has failed.

### Standard 4 — Theme Parity

Hierarchy must be identical in light and dark modes — same roles, same order, same ratios.

**Check:** Toggle `prefers-color-scheme` / theme switch. Every ink/surface pair must pass AA in both themes. Never ship a dark theme that was "eyeballed."

## Responsive / Compatibility / Portability

Design mobile-first. On small screens, **vertical order becomes the hierarchy** — lead with the primary message and CTA, keep tap targets ≥ 44px, and let whitespace do more of the work.

```css
/* Mobile-first: stacked, CTA early, generous whitespace */
.hero-block { display: grid; gap: var(--space-6); }

/* Expand upward for composition, not for basic readability */
@media (min-width: 48rem) {
  .hero-block { max-width: 65ch; }
}
```

**Compatibility matrix:**

| Feature | Baseline | Fallback |
|---|---|---|
| CSS custom properties | Widely available (2016) | None needed |
| `clamp()` | Widely available (Jul 2020) | Fixed token value |
| Variable fonts (`font-weight: 300 800`) | Widely available | Static weights |
| `text-wrap: balance` | Widely available (2023) | None (progressive enhancement) |
| Container query units (`cqi`) | Widely available (Aug 2025) | Viewport units |

## Loading, Errors & Edge Cases

```css
/* Font swap stability — reserve space so layout doesn't shift */
body { font-family: var(--font-body, system-ui, sans-serif); }

/* Long content — headings must wrap gracefully, never overflow */
h1, h2, h3 { overflow-wrap: break-word; text-wrap: balance; }

/* Empty state — hierarchy still communicates "nothing here yet" */
.empty-state__title { font-size: var(--text-heading); color: var(--ink-secondary); }
```

| Situation | Behavior |
|---|---|
| **Font loading** | `font-display: swap` + matched fallback metrics; no invisible text, no layout shift |
| **200% zoom** | Unitless `line-height`, `rem` sizes, `clamp()` with `rem` term — nothing clips |
| **Long content** | `overflow-wrap: break-word`; measure caps line length; headings balance |
| **Dark mode** | Same tokens, swapped values; every pair re-verified ≥ 4.5:1 |
| **RTL** | Logical properties + DOM order; hierarchy mirrors automatically |
| **Disabled CTA** | Still ≥ 3:1 for UI component (SC 1.4.11); never gray-mud |
| **Translation** | Labels need ~30% extra width; never truncate controls with `nowrap` |

## Real-World Implementation Patterns

Pick the canonical hierarchy pattern from [`src/`](./src/) and [`references/code-refs.md`](./references/code-refs.md):

- **Pattern A — Hero Block** ([`src/styles/components/hero.css`](./src/styles/components/hero.css)): Single `<h1>` (`--text-display`), secondary lead (`--ink-secondary`), one high-contrast primary CTA (`--accent-primary`), and quiet supporting metadata within `65ch`.
- **Pattern B — Pricing Decision Table** ([`src/styles/components/pricing.css`](./src/styles/components/pricing.css)): `subgrid`-aligned plan cards where price carries primary visual weight and only the recommended tier receives the isolated accent border/elevation.
- **Pattern C — Editorial Reading Layout** ([`src/styles/components/article.css`](./src/styles/components/article.css)): `text-wrap: balance` display headline, muted byline, `65ch` prose body (`line-height >= 1.5`), and generous pre-heading rhythm.
- **Pattern D — Scan-Optimized Data Table** ([`src/styles/components/data-table.css`](./src/styles/components/data-table.css)): Medium-weight secondary column headers, bold primary row keys, and right-aligned `tabular-nums` numeric columns.
- **Pattern E — Commerce Product Card** ([`src/styles/components/product-card.css`](./src/styles/components/product-card.css)): Image → bold title → accented price → quiet metadata → bottom-pinned CTA.

> **Senior note:** Hierarchy is a **system**, not a single page. Reuse the exact same semantic roles across hero, pricing, tables, and cards so the product reads as one coherent interface.

## URL References

Full annotated table of **10 verified MDN, W3C WCAG 2.2, Google `web.dev`, and 2026 visual-hierarchy sources** (`2026-12-01`) lives in [`references/urls.md`](./references/urls.md). Key anchors:
- **MDN — `font-size`, `line-height` & `font-weight`:** https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-size, https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/line-height & https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-weight
- **W3C WCAG 2.2 SC 1.4.3 — Contrast (Minimum):** https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html
- **Google `web.dev` — Responsive Typography:** https://web.dev/learn/design/typography

## Code References

Full snippet index in [`references/code-refs.md`](./references/code-refs.md):

| # | File | Lines | Symbol / Function | Purpose |
|---|---|---|---|---|
| 1 | [`src/styles/tokens/typography.css`](./src/styles/tokens/typography.css) | `L1–L35` | `:root` type tokens | Roles (`--text-*`), weights, leading, measure — **REUSE AS-IS** |
| 2 | [`src/styles/tokens/color.css`](./src/styles/tokens/color.css) | `L1–L35` | `:root`, `[data-theme="dark"]` | Light & dark ink/surface/accent pairs with verified ratios — **REUSE AS-IS** |
| 3 | [`src/styles/base.css`](./src/styles/base.css) | `L1–L34` | `body`, `h1–h4`, `p` | Defaults: body size/leading, heading balance — **REUSE AS-IS** |
| 4 | [`src/styles/components/hero.css`](./src/styles/components/hero.css) | `L1–L58` | `.hero-block`, `.cta-primary` | Hero hierarchy pattern (Pattern A) — **ADAPT** copy |
| 5 | [`src/styles/components/pricing.css`](./src/styles/components/pricing.css) | `L1–L59` | `.pricing-grid`, `.plan`, `.plan--featured` | Pricing decision hierarchy (Pattern B) — **ADAPT** |
| 6 | [`src/styles/components/article.css`](./src/styles/components/article.css) | `L1–L40` | `.article`, `.article__callout` | Editorial reading hierarchy (Pattern C) — **REUSE AS-IS** |
| 7 | [`src/styles/components/data-table.css`](./src/styles/components/data-table.css) | `L1–L45` | `.data-table`, `.cell-primary`, `.num` | Scan hierarchy table (Pattern D) — **ADAPT** columns |
| 8 | [`src/styles/components/product-card.css`](./src/styles/components/product-card.css) | `L1–L40` | `.product-card`, `.product-card__price` | Commerce hierarchy card (Pattern E) — **ADAPT** |
| 9 | [`src/pages/landing.css`](./src/pages/landing.css) | `L1–L26` | `.page-container`, `.page-section` | Page-level vertical rhythm & section headers — **REUSE AS-IS** |
| 10 | [`demo/index.html`](./demo/index.html) | `L1–L919` | Interactive reference app | Self-contained Patterns A–E + Dark Theme, Squint Test & Semantic Tag inspector |

**Code rules:**

- Always give a repo-relative path + line range + symbol name.
- Include a minimal snippet (≤ 30 lines) showing the exact pattern to follow.
- Mark each snippet as **Reuse as-is**, **Adapt**, or **Do not copy — pattern only**.
- Full index with snippets: `references/code-refs.md`.

## Tools & Permissions

| Tool / API | Permission | Purpose | Forbidden use |
|---|---|---|---|
| `read_file` | Read-only | Inspect tokens, headings, code refs | — |
| `bash` | Execute | Run build / lint / stylelint / axe-core | Never install deps without approval |
| `fetch_page` | Network read | Verify URL references | Never bypass paywalls |

**Never:** Add a font or CSS framework to "fix" hierarchy. Never overwrite the project's token file without migrating existing roles. Never ship a raw font-size or color value in a component.

## Guardrails & Constraints

- Never write a raw `font-size`, `color`, or `font-weight` value in a component — every value traces to a role token.
- Never use a `<div>` styled as a heading — use the correct semantic level.
- Never skip a heading level to get a size.
- Never use `order` or positioning to fake visual order that differs from DOM order.
- Never invent a URL, token name, or file path.
- Never claim a contrast ratio passed that was not actually measured.
- Always ask before: changing the base font size, renaming roles, or altering the accent color.

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| "I'll just make this h3 bigger than the h2." | Visual/semantic mismatch breaks scanning and screen readers. Fix the markup. |
| "Gray text looks elegant." | #999 on white is ~2.8:1 and fails AA. Elegance that low-vision users can't read is a defect. |
| "All-caps makes it stand out." | All-caps slows reading and fakes hierarchy. Use size + weight + color together. |
| "Fluid type everywhere is more modern." | Drifting body text is less predictable. Fluid is for display roles only. |
| "The CTA is fine, it's blue." | Blue alone fails for color-vision deficiency. Contrast ratio + size + placement carry it. |
| "I'll reorder with CSS to put the CTA first." | DOM order is reading order for AT/keyboard. Reorder the markup. |
| "I couldn't verify the URL, but it looks right." | Unverified URLs are how agents hallucinate. Mark it and find a real source. |

## Red Flags

Stop and reconsider if you see:

- [ ] A raw `font-size` / `color` / `font-weight` value in a component (not a token).
- [ ] More than one `h1`, or a skipped heading level.
- [ ] A `<div>` with heading styles, or a `<div>` with a click handler as a CTA.
- [ ] `order` / absolute positioning used to fake visual order.
- [ ] Gray text that has not been measured against its background.
- [ ] All-caps sentences or paragraphs.
- [ ] More than one primary CTA competing on the same view.
- [ ] A code reference file that does not exist at the stated lines.

## Verification

After completing the task, check what you can with the project's own tooling. Do not add dependencies or install toolchains only to verify — state which checks you could not run.

- [ ] Exactly one `h1`; heading levels sequential; visual size matches semantic level
- [ ] Every text style traces to a role token (`--text-*`, `--weight-*`, `--ink-*`) — zero raw values
- [ ] DOM order = visual order = reading order (no `order` tricks)
- [ ] Every ink/surface pair ≥ 4.5:1 (normal) / ≥ 3:1 (large) in default, hover, focus, disabled
- [ ] Contrast verified in **both** light and dark themes
- [ ] One primary focal point + one primary CTA per view
- [ ] Body ≥ 1rem, secondary ≥ 0.75rem; measure 60–70ch; unitless `line-height` ≥ 1.5 for body
- [ ] 200% zoom: no clipped text, no overlap, no horizontal scroll
- [ ] Squint test: headline + CTA + headings identifiable when blurred
- [ ] Font loading: text visible immediately, no layout shift on swap
- [ ] Every URL in URL References was fetched; every code ref exists at stated lines
- [ ] No console errors; no failing tests / lint / axe-core errors (as applicable)

Report each check as **Pass / Fail / Not run (reason)**. Never claim a check passed that was not run.

## See Also & Connected Front-End Pipeline

- **Master 13-Step Roadmap:** [`../FRONTEND_UI_DESIGN_SYSTEM_ROADMAP.md`](../FRONTEND_UI_DESIGN_SYSTEM_ROADMAP.md) *(Step 2 of 13 · Layer 1: Layout & Structure)*
- **Local Package Files:** [`references/urls.md`](./references/urls.md) · [`references/code-refs.md`](./references/code-refs.md) · [`demo/index.html`](./demo/index.html)
- **Previous Step (Step 1):** [`../grid-spacing-system/SKILL.md`](../grid-spacing-system/SKILL.md) — Macro/micro CSS Grid tracks, `subgrid`, and fluid `--space-*` rhythm
- **Next Pipeline Step (Step 3):** [`../navigation-flows-system/SKILL.md`](../navigation-flows-system/SKILL.md) — Landmarks, skip links, breadcrumbs, and route hierarchy
- **Layer 2 Token Providers (Steps 4–6):** [`../color-token-system/SKILL.md`](../color-token-system/SKILL.md) (semantic ink/surface contrast), [`../typography-system/SKILL.md`](../typography-system/SKILL.md) (fluid `clamp()` scale & zero-CLS font loading), [`../surface-elevation-system/SKILL.md`](../surface-elevation-system/SKILL.md) (tonal card elevation)
- **Quality & System Gates (Steps 11–13):** [`../responsive-behavior-system/SKILL.md`](../responsive-behavior-system/SKILL.md), [`../accessibility-a11y-system/SKILL.md`](../accessibility-a11y-system/SKILL.md), [`../design-systems-handoff/SKILL.md`](../design-systems-handoff/SKILL.md)
