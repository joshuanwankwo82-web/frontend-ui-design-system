# Workspace Code & Directory Reference Map — Typography Engineering System

All architectural rules in [`../SKILL.md`](../SKILL.md) map directly to modular, zero-dependency production CSS, JavaScript calculation utilities, and an interactive lab specimen inside `typography-system/`.

---

## 1. Package Directory Tree

```text
typography-system/
├── SKILL.md                                         # Core agentic skill instructions (<500 lines)
├── references/
│   ├── urls.md                                      # 12 live-fetched & dated official/reputable URLs
│   └── code-refs.md                                 # Exact file & line-number map (this file)
├── src/
│   ├── styles/
│   │   ├── fonts/
│   │   │   └── font-faces.css                       # Variable .woff2 @font-face + zero-CLS metric-matched fallback
│   │   ├── tokens/
│   │   │   └── typography-scale.css                 # Fluid clamp(rem + vw) scale, unitless leading, tracking & ch measure
│   │   └── components/
│   │       ├── base-reset.css                       # html 100% root, optical sizing, kerning & WCAG 1.4.12 wrap safety
│   │       ├── headings-display.css                 # Variable weights (750/650), negative tracking & text-wrap: balance
│   │       ├── editorial-prose.css                  # 65ch measure, text-wrap: pretty, blockquotes & inline code x-height
│   │       ├── ui-controls.css                      # Crisp rem controls, +0.06em micro-caps & text-wrap: stable editors
│   │       └── tabular-data.css                     # tabular-nums + lining-nums + slashed-zero for KPIs, prices & tables
│   └── scripts/
│       └── fluid-and-fallback-calc.js               # Pure JS calculators for clamp(rem + vw) & @font-face metric overrides
└── demo/
    └── index.html                                   # Self-contained interactive CLS, zoom, WCAG 1.4.12 & typography lab
```

---

## 2. Granular File & Line-Number Reference Table

| Architectural Concern | File Path | Exact Lines | Implementation Highlights |
| :--- | :--- | :--- | :--- |
| **Variable Font `.woff2` + `unicode-range`** | [`src/styles/fonts/font-faces.css`](../src/styles/fonts/font-faces.css) | `1–30` | Loads `"Inter Variable"` (`woff2`, `font-weight: 100 900`, `font-display: swap`) subsetted to Latin/Latin-Ext codepoints. |
| **Zero-CLS Metric-Matched Local Fallback** | [`src/styles/fonts/font-faces.css`](../src/styles/fonts/font-faces.css) | `14–26` | `"Inter Fallback"` wrapping `local("Arial")` / `local("Helvetica Neue")` with `size-adjust: 107%`, `ascent-override: 90%`, `descent-override: 22%`, `line-gap-override: 0%`. |
| **Font Stacks & Bounded Fluid Type Scale** | [`src/styles/tokens/typography-scale.css`](../src/styles/tokens/typography-scale.css) | `1–47` | Declares `--font-sans`, `--font-mono`, fluid `--text-xs` through `--text-display` (`rem + vw` inside `clamp()`), plus stable `--text-ui-sm` / `--text-ui-md` tokens. |
| **Variable Weights, Unitless Leading, Tracking & Measure** | [`src/styles/tokens/typography-scale.css`](../src/styles/tokens/typography-scale.css) | `23–44` | Fine-grained variable weights (`400`–`750`), unitless leading (`1.12`/`1.3`/`1.6`), inverse tracking (`-0.025em` to `+0.06em`), and `45ch`/`65ch`/`75ch` measures. |
| **Root `100%` Anchor & Optical Rendering Reset** | [`src/styles/components/base-reset.css`](../src/styles/components/base-reset.css) | `1–29` | Preserves user root preference (`html { font-size: 100% }`), mobile `text-size-adjust: 100%`, `font-optical-sizing: auto`, `font-kerning: normal`, and `overflow-wrap: break-word`. |
| **Display & Section Headings (`text-wrap: balance`)** | [`src/styles/components/headings-display.css`](../src/styles/components/headings-display.css) | `1–35` | Pairs variable weights (`750` / `650`), tight/snug unitless leading, negative display tracking (`-0.025em` / `-0.015em`), `text-wrap: balance`, and `22ch`/`32ch` caps. |
| **Editorial Prose (`65ch` & `text-wrap: pretty`)** | [`src/styles/components/editorial-prose.css`](../src/styles/components/editorial-prose.css) | `1–42` | Enforces `max-inline-size: var(--measure-prose)`, `1.25em` owl flow rhythm, `text-wrap: pretty` on paragraphs, `0.88em` x-height matched `code`, and balanced `blockquote`. |
| **Interactive UI Controls, Micro-Caps & `stable` Editors** | [`src/styles/components/ui-controls.css`](../src/styles/components/ui-controls.css) | `1–34` | Uses `1rem` on inputs to prevent iOS Safari focus auto-zoom, `+0.06em` tracking on uppercase badges, and `text-wrap: stable` on `[contenteditable="true"]`. |
| **Tabular Numerals, Financial Tags & Hash IDs** | [`src/styles/components/tabular-data.css`](../src/styles/components/tabular-data.css) | `1–34` | Applies `font-variant-numeric: tabular-nums lining-nums` to `.data-cell`, `.price-tag`, `.kpi-metric`, `.live-timer`, and `slashed-zero` to `.code-identifier`. |
| **Fluid `clamp()` & Fallback Override Calculators** | [`src/scripts/fluid-and-fallback-calc.js`](../src/scripts/fluid-and-fallback-calc.js) | `8–47` | `buildFluidClamp()` (`8–24`) generates zoom-safe `clamp(rem, rem + vw, rem)`; `computeFallbackMetrics()` (`30–47`) computes `sizeAdjust`, `ascentOverride`, `descentOverride`, and `lineGapOverride`. |
| **Interactive Typography & CLS Engineering Lab** | [`demo/index.html`](../demo/index.html) | `1–598` | Live Font-Swap CLS Δpx meter (`539–552`), User Root Zoom (`100%–200%`) live `px` table (`409–465`, `524–537`), WCAG 1.4.12 Spacing Stress Test (`93–100`, `562–568`), `balance` vs `wrap` (`389–407`), `65ch` measure slider (`467–484`), live `tabular-nums` ticker (`486–502`), and `text-wrap: stable` live editor (`504–515`). |

---

## Connected Cross-Layer Skill & Artifact References

- **Master 13-Step Pipeline Roadmap:** [`../../FRONTEND_UI_DESIGN_SYSTEM_ROADMAP.md`](../../FRONTEND_UI_DESIGN_SYSTEM_ROADMAP.md) *(Step 5 of 13 · Layer 2 · Visual & Brand)*
- **Upstream Input Package:** [`../../color-token-system/SKILL.md`](../../color-token-system/SKILL.md) · [`../../color-token-system/src/styles/tokens/semantic.css`](../../color-token-system/src/styles/tokens/semantic.css) — Step 4 WCAG `>= 4.5:1` text & muted ink tokens
- **Next Downstream Package:** [`../../surface-elevation-system/SKILL.md`](../../surface-elevation-system/SKILL.md) · [`../../surface-elevation-system/src/styles/tokens/surface-elevation-tokens.css`](../../surface-elevation-system/src/styles/tokens/surface-elevation-tokens.css) — Step 6 tonal card planes & media scrims
- **Layer 6 Token & Handoff Spine:** [`../../design-systems-handoff/SKILL.md`](../../design-systems-handoff/SKILL.md) · [`../../design-systems-handoff/src/generated/tokens.css`](../../design-systems-handoff/src/generated/tokens.css)
