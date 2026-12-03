# Code Reference Index — CSS Grid & Spacing System

> Directory structure for a production implementation. Adapt paths to the project's actual layout.

```text
src/
├── styles/
│   ├── tokens.css          # Spacing scale, gutter, container tokens (:root)
│   ├── base.css            # Reset, viewport-safe defaults, media rules
│   ├── layout.css          # Page shell, container, section rhythm
│   └── components/
│       ├── card.css        # Card grid + subgrid internals
│       ├── product.css     # E-commerce product grid
│       └── dashboard.css   # Dashboard widget grid
└── pages/
    └── article.css         # Full-bleed + constrained text
```

## Tokens

| # | File | Lines | Symbol | Purpose | Reuse mode |
|---|---|---|---|---|---|
| 1 | [`../src/styles/tokens.css`](../src/styles/tokens.css) | `L1–L25` | `:root` | Spacing scale, `--gutter`, `--container-max` | REUSE AS-IS |

```css
/* File: src/styles/tokens.css — REUSE AS-IS */
:root {
  --space-unit: 0.25rem;
  --space-1: calc(var(--space-unit) * 1);    /* 4px  */
  --space-2: calc(var(--space-unit) * 2);    /* 8px  */
  --space-4: calc(var(--space-unit) * 4);    /* 16px */
  --space-6: calc(var(--space-unit) * 6);    /* 24px */
  --space-8: calc(var(--space-unit) * 8);    /* 32px */
  --gutter: clamp(var(--space-4), 2.5vw, var(--space-8));
  --container-max: 80rem;
}
```

## Layout

| # | File | Lines | Symbol | Purpose | Reuse mode |
|---|---|---|---|---|---|
| 2 | [`../src/styles/layout.css`](../src/styles/layout.css) | `L1–L29` | `.page-shell` | 3-track shell with centered column | REUSE AS-IS |
| 7 | [`../src/styles/base.css`](../src/styles/base.css) | `L1–L19` | Reset | `box-sizing`, media rules | REUSE AS-IS |

```css
/* File: src/styles/layout.css — REUSE AS-IS */
.page-shell {
  display: grid;
  grid-template-columns:
    minmax(var(--gutter), 1fr)
    minmax(0, var(--container-max))
    minmax(var(--gutter), 1fr);
  row-gap: var(--space-8);
}
.page-shell > * { grid-column: 2; }
```

```css
/* File: src/styles/base.css — REUSE AS-IS */
*, *::before, *::after { box-sizing: border-box; }
img, video, svg { max-width: 100%; height: auto; display: block; }
```

## Components

| # | File | Lines | Symbol | Purpose | Reuse mode |
|---|---|---|---|---|---|
| 3 | [`../src/styles/components/card.css`](../src/styles/components/card.css) | `L1–L27` | `.card-grid`, `.card` | `auto-fit` + subgrid internals | ADAPT min width |
| 4 | [`../src/styles/components/product.css`](../src/styles/components/product.css) | `L1–L22` | `.product-grid` | `auto-fill` product grid | ADAPT |
| 5 | [`../src/styles/components/dashboard.css`](../src/styles/components/dashboard.css) | `L1–L25` | `.dashboard` | Widget spans + collapse | ADAPT |

```css
/* File: src/styles/components/card.css — ADAPT min width */
.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 17.5rem), 1fr));
  gap: var(--space-6) var(--gutter);
}
.card {
  display: grid;
  grid-template-rows: subgrid;
  grid-row: span 4;
  gap: var(--space-4);
}
.card__actions { margin-top: auto; }
```

## Pages

| # | File | Lines | Symbol | Purpose | Reuse mode |
|---|---|---|---|---|---|
| 6 | [`../src/pages/article.css`](../src/pages/article.css) | `L1–L21` | `.article` | Full-bleed + constrained text | REUSE AS-IS |

```css
/* File: src/pages/article.css — REUSE AS-IS */
.article {
  display: grid;
  grid-template-columns:
    minmax(var(--gutter), 1fr)
    minmax(0, 42rem)
    minmax(var(--gutter), 1fr);
}
.article > * { grid-column: 2; }
.article__media--bleed { grid-column: 1 / -1; }
```

---

## Connected Cross-Layer Skill & Artifact References

- **Master 13-Step Pipeline Roadmap:** [`../../FRONTEND_UI_DESIGN_SYSTEM_ROADMAP.md`](../../FRONTEND_UI_DESIGN_SYSTEM_ROADMAP.md) *(Step 1 of 13 · Layer 1 · Layout)*
- **Upstream Input Package:** [`../../design-systems-handoff/SKILL.md`](../../design-systems-handoff/SKILL.md) · [`../../design-systems-handoff/src/generated/tokens.css`](../../design-systems-handoff/src/generated/tokens.css) — Compiled `--space-*` & dimension tokens
- **Next Downstream Package:** [`../../visual-hierarchy-system/SKILL.md`](../../visual-hierarchy-system/SKILL.md) · [`../../visual-hierarchy-system/src/styles/tokens/typography.css`](../../visual-hierarchy-system/src/styles/tokens/typography.css) — Step 2 heading/scan hierarchy inside grid tracks
- **Layer 6 Token & Handoff Spine:** [`../../design-systems-handoff/SKILL.md`](../../design-systems-handoff/SKILL.md) · [`../../design-systems-handoff/src/generated/tokens.css`](../../design-systems-handoff/src/generated/tokens.css)
