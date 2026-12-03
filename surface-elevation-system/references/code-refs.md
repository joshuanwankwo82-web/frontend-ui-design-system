# Workspace Code & Directory Reference Map — Surface & Elevation System

All architectural rules in [`../SKILL.md`](../SKILL.md) map directly to modular, zero-dependency production CSS, JavaScript calculation/diagnostic utilities, and an interactive lab specimen inside `surface-elevation-system/`.

---

## 1. Package Directory Tree

```text
surface-elevation-system/
├── SKILL.md                                           # Core agentic skill instructions (<500 lines)
├── references/
│   ├── urls.md                                        # 15 live-fetched & dated official/reputable URLs
│   └── code-refs.md                                   # Exact file & line-number map (this file)
├── src/
│   ├── styles/
│   │   ├── tokens/
│   │   │   └── surface-elevation-tokens.css           # Radii, z-index, light/dark surfaces, hairlines, multi-layer shadows
│   │   └── components/
│   │       ├── surfaces-and-cards.css                 # Surface planes, logical 1px borders & compositor ::after hover lift
│   │       ├── concentric-radii.css                   # Nested radius math: max(0px, calc(outer - padding))
│   │       ├── frosted-overlays.css                   # Sticky blur + @supports + prefers-reduced-transparency guard
│   │       └── icons-and-media.css                    # currentColor SVGs, aspect-ratio frames, drop-shadow cutouts & scrims
│   └── scripts/
│       └── elevation-geometry-calc.js                 # Concentric radius, shadow stack & backdrop-root DOM auditor
└── demo/
    └── index.html                                     # Self-contained interactive Surface & Elevation Engineering Lab
```

---

## 2. Granular File & Line-Number Reference Table

| Architectural Concern | File Path | Exact Lines | Implementation Highlights |
| :--- | :--- | :--- | :--- |
| **Corner Radii & Z-Index Scale** | [`src/styles/tokens/surface-elevation-tokens.css`](../src/styles/tokens/surface-elevation-tokens.css) | `8–23` | Defines `--radius-xs` (`4px`) through `--radius-full` (`9999px`) and semantic `--z-base` through `--z-toast` (`0–500`). |
| **Light-Mode Surfaces, Hairlines & Multi-Layer Shadows** | [`src/styles/tokens/surface-elevation-tokens.css`](../src/styles/tokens/surface-elevation-tokens.css) | `25–58` | `--surface-sunken`/`base`/`raised`/`overlay`, `--border-hairline` (`12%` alpha), `--border-control` (`>=3:1` AA), contact+ambient `--shadow-raised`/`floating`/`modal`, `--drop-shadow-cutout`, and `--scrim-bottom-ink`. |
| **Dark-Mode Tonal Lift, Specular Rim & Forced-Colors** | [`src/styles/tokens/surface-elevation-tokens.css`](../src/styles/tokens/surface-elevation-tokens.css) | `61–106` | Steps dark surfaces upward in lightness (`#0b1120` -> `#111827` -> `#1e293b`), adds `1px` top specular highlight (`--ring-specular-top`), `color-mix()` overlay tint, and `forced-colors: active` border fallback. |
| **Cards, Logical Hairlines & Compositor Hover Lift** | [`src/styles/components/surfaces-and-cards.css`](../src/styles/components/surfaces-and-cards.css) | `1–82` | `.card-surface` (`11–16`), RTL-safe `border-inline-start` (`27–34`), and zero-repaint `.card-interactive` hover (`38–78`) animating `transform` + `::after` `opacity` with `prefers-reduced-motion` guard. |
| **Concentric Nested Corner Geometry** | [`src/styles/components/concentric-radii.css`](../src/styles/components/concentric-radii.css) | `1–36` | Computes `max(0px, calc(var(--shell-radius) - var(--shell-padding)))` so nested media/callouts share a true geometric corner center. |
| **Frosted Sticky Bars & Contrast Fallbacks** | [`src/styles/components/frosted-overlays.css`](../src/styles/components/frosted-overlays.css) | `1–33` | Pairs `96%` opaque fallback (`9`) with `@supports (backdrop-filter: blur(1px))` (`13–19`) and `@media (prefers-reduced-transparency: reduce)` (`22–28`). |
| **SVG Icons, `aspect-ratio` Media, Cutouts & Scrims** | [`src/styles/components/icons-and-media.css`](../src/styles/components/icons-and-media.css) | `1–80` | `.ui-icon` (`currentColor`, `flex-shrink: 0`, `4–14`), `36x36px` `.icon-button` (`17–28`), `16 / 10` `.media-frame` (`31–44`), alpha-contoured `.media-frame--cutout` (`47–57`), and `.media-frame--scrim` (`60–75`). |
| **Geometry, Shadow & Backdrop-Root JS Helpers** | [`src/scripts/elevation-geometry-calc.js`](../src/scripts/elevation-geometry-calc.js) | `9–72` | `computeConcentricRadius()` (`9–11`), `buildElevationShadow()` (`17–39`), and `findBackdropRootBlockers()` (`46–71`) auditing ancestor `opacity < 1`, `filter`, `clip-path`, `mix-blend-mode`, and `will-change`. |
| **Interactive Surface & Elevation Lab** | [`demo/index.html`](../demo/index.html) | `1–724` | Sticky frosted header + Dark/Reduced-Transparency toggles (`393–418`), Z-axis planes + compositor hover card (`453–511`), live Concentric Radius sliders (`514–549`), `box-shadow` vs `drop-shadow()` cutout (`552–581`), live Backdrop-Root `opacity: 0.98` bug simulator (`584–621`), and `16:10` media scrim toggle (`624–658`). |

---

## Connected Cross-Layer Skill & Artifact References

- **Master 13-Step Pipeline Roadmap:** [`../../FRONTEND_UI_DESIGN_SYSTEM_ROADMAP.md`](../../FRONTEND_UI_DESIGN_SYSTEM_ROADMAP.md) *(Step 6 of 13 · Layer 2 · Visual & Brand)*
- **Upstream Input Package:** [`../../typography-system/SKILL.md`](../../typography-system/SKILL.md) · [`../../typography-system/src/styles/tokens/typography-scale.css`](../../typography-system/src/styles/tokens/typography-scale.css) — Step 5 display/prose scale over elevated planes
- **Next Downstream Package:** [`../../core-ui-primitives/SKILL.md`](../../core-ui-primitives/SKILL.md) · [`../../core-ui-primitives/src/styles/components/dialogs-and-popovers.css`](../../core-ui-primitives/src/styles/components/dialogs-and-popovers.css) — Step 7 cards, popovers & modal `<dialog>` primitives
- **Layer 6 Token & Handoff Spine:** [`../../design-systems-handoff/SKILL.md`](../../design-systems-handoff/SKILL.md) · [`../../design-systems-handoff/src/generated/tokens.css`](../../design-systems-handoff/src/generated/tokens.css)
