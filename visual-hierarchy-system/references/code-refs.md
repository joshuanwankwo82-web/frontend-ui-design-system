# Code Reference Index — CSS Visual Hierarchy System

> Real production reference files included inside `visual-hierarchy-system/src/` and `visual-hierarchy-system/demo/index.html`. Adapt paths to the target project's layout when applying this skill.

```text
visual-hierarchy-system/
├── SKILL.md
├── references/
│   ├── urls.md
│   └── code-refs.md
├── src/
│   ├── styles/
│   │   ├── tokens/
│   │   │   ├── typography.css    # Type roles, weights, leading, measure (:root)
│   │   │   └── color.css         # Light & dark ink/surface/accent hierarchy tokens
│   │   ├── base.css              # Body defaults, heading defaults, reset
│   │   └── components/
│   │       ├── hero.css          # Hero block (Pattern A)
│   │       ├── pricing.css       # Pricing table (Pattern B)
│   │       ├── article.css       # Editorial layout (Pattern C)
│   │       ├── data-table.css    # Scan hierarchy table (Pattern D)
│   │       └── product-card.css  # Commerce card (Pattern E)
│   └── pages/
│       └── landing.css           # Page-level composition & rhythm
└── demo/
    └── index.html                # Self-contained live demo + audit toolbar
```

## Tokens

| # | File | Lines | Symbol | Purpose | Reuse mode |
|---|---|---|---|---|---|
| 1 | [`../src/styles/tokens/typography.css`](../src/styles/tokens/typography.css) | `L1–L33` | `:root` | Roles, weights, unitless leading, measure | REUSE AS-IS |
| 2 | [`../src/styles/tokens/color.css`](../src/styles/tokens/color.css) | `L1–L131` | `:root`, `[data-theme="dark"]` | Light & dark ink/surface/accent pairs | REUSE AS-IS |

```css
/* File: src/styles/tokens/typography.css — REUSE AS-IS */
:root {
  --text-display: clamp(2rem, 4vw + 1rem, 3.5rem);
  --text-heading: clamp(1.25rem, 1.5vw + 0.85rem, 1.875rem);
  --text-subheading: 1.125rem;
  --text-body: 1rem;
  --text-meta: 0.875rem;
  --weight-regular: 400;
  --weight-medium: 500;
  --weight-bold: 700;
  --leading-display: 1.1;
  --leading-heading: 1.3;
  --leading-body: 1.6;
  --measure: 65ch;
}
```

```css
/* File: src/styles/tokens/color.css — REUSE AS-IS */
:root {
  --surface-page: #ffffff;
  --surface-elevated: #f8fafc;
  --ink-primary: #0f172a;          /* 17.85:1 on #ffffff (AAA) */
  --ink-secondary: #475569;        /*  7.58:1 on #ffffff (AAA) */
  --accent-primary: #1d4ed8;       /*  6.70:1 with #ffffff (AA) */
  --accent-primary-hover: #1e40af; /*  8.72:1 with #ffffff (AAA) */
  --ink-on-accent: #ffffff;
}
```

## Base & Page Composition

| # | File | Lines | Symbol | Purpose | Reuse mode |
|---|---|---|---|---|---|
| 3 | [`../src/styles/base.css`](../src/styles/base.css) | `L1–L38` | `body`, `h1–h4`, `p` | Semantic element defaults & balance | REUSE AS-IS |
| 4 | [`../src/pages/landing.css`](../src/pages/landing.css) | `L1–L30` | `.page-container`, `.page-section` | Section spacing & headers | REUSE AS-IS |

## Real-World Component Implementations

| # | File | Lines | Symbol | Purpose | Reuse mode |
|---|---|---|---|---|---|
| 5 | [`../src/styles/components/hero.css`](../src/styles/components/hero.css) | `L1–L62` | `.hero-block`, `.cta-primary` | Hero hierarchy (Pattern A) | ADAPT copy |
| 6 | [`../src/styles/components/pricing.css`](../src/styles/components/pricing.css) | `L1–L63` | `.pricing-grid`, `.plan`, `.plan--featured` | Pricing decision hierarchy (Pattern B) | ADAPT |
| 7 | [`../src/styles/components/article.css`](../src/styles/components/article.css) | `L1–L44` | `.article`, `.article__callout` | Editorial reading hierarchy (Pattern C) | REUSE AS-IS |
| 8 | [`../src/styles/components/data-table.css`](../src/styles/components/data-table.css) | `L1–L49` | `.data-table`, `.cell-primary`, `.num` | Scan hierarchy table (Pattern D) | ADAPT columns |
| 9 | [`../src/styles/components/product-card.css`](../src/styles/components/product-card.css) | `L1–L44` | `.product-card`, `.product-card__price` | Commerce hierarchy card (Pattern E) | ADAPT |
| 10 | [`../demo/index.html`](../demo/index.html) | `L1–L919` | Full interactive demo | Live Patterns A–E + theme/squint/semantic audit bar | REFERENCE |

---

## Connected Cross-Layer Skill & Artifact References

- **Master 13-Step Pipeline Roadmap:** [`../../FRONTEND_UI_DESIGN_SYSTEM_ROADMAP.md`](../../FRONTEND_UI_DESIGN_SYSTEM_ROADMAP.md) *(Step 2 of 13 · Layer 1 · Layout)*
- **Upstream Input Package:** [`../../grid-spacing-system/SKILL.md`](../../grid-spacing-system/SKILL.md) · [`../../grid-spacing-system/src/styles/layout.css`](../../grid-spacing-system/src/styles/layout.css) — Step 1 macro shells, gutters & subgrid tracks
- **Next Downstream Package:** [`../../navigation-flows-system/SKILL.md`](../../navigation-flows-system/SKILL.md) · [`../../navigation-flows-system/src/styles/components/global-nav.css`](../../navigation-flows-system/src/styles/components/global-nav.css) — Step 3 landmarks, mastheads & wayfinding
- **Layer 6 Token & Handoff Spine:** [`../../design-systems-handoff/SKILL.md`](../../design-systems-handoff/SKILL.md) · [`../../design-systems-handoff/src/generated/tokens.css`](../../design-systems-handoff/src/generated/tokens.css)
