# Code Reference Index — CSS Two-Tier Color Token System

> Real, contrast-verified reference modules located inside `color-token-system/src/` and `color-token-system/demo/index.html`. Adapt directory paths to match the target repository (`src/styles/`, Tailwind v4 `@theme`, CSS Modules, or W3C Design Tokens JSON).

```text
color-token-system/
├── SKILL.md
├── references/
│   ├── urls.md                         # 12 live-verified specs & 2026 engineering guides
│   └── code-refs.md                    # Annotated directory, line ranges & reuse rules
├── src/
│   ├── styles/
│   │   ├── tokens/
│   │   │   ├── primitives.css          # L1–L55  | Tier 1 perceptual OKLCH ramps
│   │   │   └── semantic.css            # L1–L167 | Tier 2 Light, OS Dark & [data-theme="dark"]
│   │   └── components/
│   │       ├── surfaces.css            # L1–L46  | 60-30-10 surfaces, color-mix() & forced-colors
│   │       ├── buttons-actions.css     # L1–L69  | Brand primary/secondary CTAs & focus rings
│   │       ├── status-alerts.css       # L1–L56  | Status trios + non-color structural cues
│   │       ├── forms-inputs.css        # L1–L53  | >= 3:1 control borders & opaque placeholders
│   │       └── media-scrim.css         # L1–L44  | Worst-case OKLCH gradient scrim over media
│   └── scripts/
│       └── contrast-audit.js           # L1–L56  | Zero-dep OKLCH/Hex -> WCAG 2.2 luminance verifier
└── demo/
    └── index.html                      # L1–L779 | Interactive Light/Dark/High-Contrast + CVD demo
```

## Token Layer (Tier 1 & Tier 2)

| # | File | Lines | Key Symbols | Verified Ratios | Reuse Mode |
|---|---|---|---|---|---|
| 1 | [`../src/styles/tokens/primitives.css`](../src/styles/tokens/primitives.css) | `L1–L55` | `--gray-50`..`950`, `--blue-*`, `--violet-*`, status ramps | Raw perceptual scales (never imported directly by components) | **REUSE AS-IS** |
| 2 | [`../src/styles/tokens/semantic.css`](../src/styles/tokens/semantic.css) | `L1–L167` | `--bg-*`, `--text-*`, `--border-control`, `--brand-*`, `--status-*-*` | Light `19.79:1` / `5.74:1` / `5.18:1`; Dark `16.96:1` / `7.68:1` / `6.18:1` | **REUSE AS-IS** |

```css
/* Excerpt: src/styles/tokens/semantic.css (L6–L28) — REUSE AS-IS */
:root,
[data-theme="light"] {
  color-scheme: light dark;
  --bg-canvas: var(--gray-50);
  --bg-surface: var(--white);
  --bg-surface-raised: var(--gray-100);
  --border-subtle: var(--gray-300);      /* Decorative divider */
  --border-control: var(--gray-400);     /* 3.49:1 on #ffffff (Passes SC 1.4.11) */
  --text-primary: var(--gray-950);       /* 19.79:1 on #ffffff (AAA) */
  --text-secondary: var(--gray-600);     /*  5.74:1 on #ffffff (AA) */
  --brand-primary: var(--blue-600);      /*  5.18:1 with #ffffff (AA) */
  --text-on-brand: var(--white);
}
```

## Component Patterns & Contrast Verifier

| # | File | Lines | Key Selectors / Exports | Purpose | Reuse Mode |
|---|---|---|---|---|---|
| 3 | [`../src/styles/components/surfaces.css`](../src/styles/components/surfaces.css) | `L1–L46` | `.surface-card`, `.surface-card--brand-tinted` | Layered cards + `color-mix(in oklch, ...)` + `forced-colors` border | **REUSE AS-IS** |
| 4 | [`../src/styles/components/buttons-actions.css`](../src/styles/components/buttons-actions.css) | `L1–L69` | `.btn-primary`, `.btn-secondary`, `.badge-secondary` | Single high-emphasis CTA vs. quiet secondary controls | **ADAPT** |
| 5 | [`../src/styles/components/status-alerts.css`](../src/styles/components/status-alerts.css) | `L1–L56` | `.alert--success`, `--warning`, `--error`, `--info` | Coordinated status trios + solid/dashed/thick border redundancy | **REUSE AS-IS** |
| 6 | [`../src/styles/components/forms-inputs.css`](../src/styles/components/forms-inputs.css) | `L1–L53` | `.field__input`, `[aria-invalid="true"]` | `3:1` input borders + `opacity: 1` placeholder fix | **REUSE AS-IS** |
| 7 | [`../src/styles/components/media-scrim.css`](../src/styles/components/media-scrim.css) | `L1–L44` | `.media-banner::after` | Multi-stop dark OKLCH scrim over bright imagery | **ADAPT** |
| 8 | [`../src/scripts/contrast-audit.js`](../src/scripts/contrast-audit.js) | `L1–L56` | `getContrastRatio(fg, bg)`, `oklchToLinearSrgb(L, C, H)` | Node/Browser WCAG 2.2 relative luminance checker for CI gates | **REUSE AS-IS** |
| 9 | [`../demo/index.html`](../demo/index.html) | `L1–L779` | Full interactive color system workbench | Live Light/Dark/High-Contrast, OKLCH hue slider, CVD filters & audit table | **REFERENCE** |

---

## Connected Cross-Layer Skill & Artifact References

- **Master 13-Step Pipeline Roadmap:** [`../../FRONTEND_UI_DESIGN_SYSTEM_ROADMAP.md`](../../FRONTEND_UI_DESIGN_SYSTEM_ROADMAP.md) *(Step 4 of 13 · Layer 2 · Visual & Brand)*
- **Upstream Input Package:** [`../../navigation-flows-system/SKILL.md`](../../navigation-flows-system/SKILL.md) · [`../../navigation-flows-system/src/styles/tokens.css`](../../navigation-flows-system/src/styles/tokens.css) — Step 3 landmark & active-link shell contracts
- **Next Downstream Package:** [`../../typography-system/SKILL.md`](../../typography-system/SKILL.md) · [`../../typography-system/src/styles/tokens/typography-scale.css`](../../typography-system/src/styles/tokens/typography-scale.css) — Step 5 fluid type scale over semantic surfaces
- **Layer 6 Token & Handoff Spine:** [`../../design-systems-handoff/SKILL.md`](../../design-systems-handoff/SKILL.md) · [`../../design-systems-handoff/src/generated/tokens.css`](../../design-systems-handoff/src/generated/tokens.css)
