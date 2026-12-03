# Workspace Code & Directory Reference Map — Responsive Behavior System

All architectural rules in [`../SKILL.md`](../SKILL.md) map directly to modular, zero-dependency CSS/JS files and a self-contained interactive lab inside `responsive-behavior-system/`.

---

## 1. Package Directory Tree

```text
responsive-behavior-system/
├── SKILL.md                                           # Core agentic skill instructions (<500 lines)
├── references/
│   ├── urls.md                                        # 12 live-fetched & dated official/reputable URLs
│   └── code-refs.md                                   # Exact file & line-number map (this file)
├── src/
│   ├── styles/
│   │   ├── tokens/
│   │   │   └── responsive-tokens.css                  # Zoom-safe rem+vw clamp() scales, 24px/44px target tokens & media reset
│   │   └── components/
│   │       ├── workspace-shell.css                    # Mobile-first 320px+ .workspace, minmax(0,1fr), auto-fit .card-shelf & svh/dvh
│   │       ├── container-metric-card.css              # .card-container (inline-size) + .metric-card (@container >=26rem + cqi type)
│   │       └── media-and-targets.css                  # Zero-CLS aspect-ratio frame, 44x44px buttons & ::after compact icon expansion
│   └── scripts/
│       └── responsive-inspector.js                    # ResizeObserver slot monitor, WCAG 2.5.8/2.5.5 target auditor & 1.4.10 overflow check
└── demo/
    └── index.html                                     # Self-contained offline Responsive, Container-Query & Touch-Target Lab
```

---

## 2. Granular File & Line-Number Reference Table

| Architectural Concern | File Path | Exact Lines | Implementation Highlights |
| :--- | :--- | :--- | :--- |
| **Zoom-Safe `clamp()`, Target Tokens & Media Reset** | [`src/styles/tokens/responsive-tokens.css`](../src/styles/tokens/responsive-tokens.css) | `1–164` | `rem + vw` fluid spacing/type (`10–19`), `24px` AA / `44px` comfortable target tokens (`22–24`), Light/Dark surfaces (`27–52`), and `max-inline-size: 100%` media reset (`55–68`). |
| **Mobile-First Shell, `minmax(0, 1fr)` & `svh`/`dvh`** | [`src/styles/components/workspace-shell.css`](../src/styles/components/workspace-shell.css) | `1–51` | Single-column `.workspace` upgrading at `@media (min-width: 64rem)` (`8–23`), `min-inline-size: 0` blowout guard (`25–28`), `repeat(auto-fit, minmax(min(100%, 16rem), 1fr))` (`31–35`), and `svh`/`dvh` helpers (`40–48`). |
| **Container-Query Host & Context-Aware Metric Card** | [`src/styles/components/container-metric-card.css`](../src/styles/components/container-metric-card.css) | `1–60` | Non-grid-item `.card-container` (`9–13`), stacked base `.metric-card` (`15–25`), `@container metric-slot (min-width: 26rem)` horizontal flip (`28–34`), and `rem + cqi` fluid value (`49–56`). |
| **Zero-CLS Media Frame & `::after` Hit-Box Expansion** | [`src/styles/components/media-and-targets.css`](../src/styles/components/media-and-targets.css) | `1–82` | `16 / 9` `.media-frame` (`8–22`), `2.75rem` (`44px`) `.metric-card__action` (`25–41`), `32px` `.compact-icon-btn` expanded to `44x44px` via `inset: -0.375rem` `::after` (`45–64`), and `0.5rem` gap cluster (`67–71`). |
| **Runtime Slot, Touch-Target & Reflow Auditors** | [`src/scripts/responsive-inspector.js`](../src/scripts/responsive-inspector.js) | `1–82` | `observeContainerSlots()` (`14–29`), `auditTouchTargets()` including `::after` pseudo-box math (`37–72`), and `hasHorizontalOverflow()` (`80–82`). |
| **Interactive Responsive & Touch-Target Lab** | [`demo/index.html`](../demo/index.html) | `1–547` | Stage width switcher (`320px` Reflow -> `100%` Full) + `44px` dashed hit-box overlay (`320–346`), identical `.metric-card` in wide main vs narrow rail (`358–461`), zero-CLS SVG `srcset`/`sizes` media (`410–433`), and `ResizeObserver` telemetry (`465–545`). |

---

## Connected Cross-Layer Skill & Artifact References

- **Master 13-Step Pipeline Roadmap:** [`../../FRONTEND_UI_DESIGN_SYSTEM_ROADMAP.md`](../../FRONTEND_UI_DESIGN_SYSTEM_ROADMAP.md) *(Step 11 of 13 · Layer 5 · Responsiveness & A11y)*
- **Upstream Input Package:** [`../../transitions-micro-interactions/SKILL.md`](../../transitions-micro-interactions/SKILL.md) · [`../../transitions-micro-interactions/src/scripts/motion-controllers.js`](../../transitions-micro-interactions/src/scripts/motion-controllers.js) — Step 10 anchor tooltips & top-layer drawers
- **Next Downstream Package:** [`../../accessibility-a11y-system/SKILL.md`](../../accessibility-a11y-system/SKILL.md) · [`../../accessibility-a11y-system/src/scripts/a11y-controllers.js`](../../accessibility-a11y-system/src/scripts/a11y-controllers.js) — Step 12 keyboard, ARIA form errors & W3C contrast
- **Layer 6 Token & Handoff Spine:** [`../../design-systems-handoff/SKILL.md`](../../design-systems-handoff/SKILL.md) · [`../../design-systems-handoff/src/generated/tokens.css`](../../design-systems-handoff/src/generated/tokens.css)
