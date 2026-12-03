# Workspace Code & Directory Reference Map — Transitions & Micro-Interactions

All rules in [`../SKILL.md`](../SKILL.md) map directly to modular, zero-dependency CSS/JS files and a self-contained interactive lab inside `transitions-micro-interactions/`.

---

## 1. Package Directory Tree

```text
transitions-micro-interactions/
├── SKILL.md                                           # Core agentic skill instructions (<500 lines)
├── references/
│   ├── urls.md                                        # 12 live-fetched & dated official/reputable URLs
│   └── code-refs.md                                   # Exact file & line-number map (this file)
├── src/
│   ├── styles/
│   │   ├── tokens/
│   │   │   └── motion-tokens.css                      # 90ms–240ms duration scale, entry/exit/linear curves & reduced-motion overrides
│   │   └── components/
│   │       ├── micro-controls.css                     # Compositor-only press, hover lift, chevron rotate & linear spinner
│   │       ├── anchored-tooltip.css                   # CSS Anchor Positioning + @supports fallback + WCAG 1.4.13 hover bridge
│   │       └── top-layer-drawer.css                   # [popover] & <dialog> slide-over (@starting-style + allow-discrete + overlay)
│   └── scripts/
│       └── motion-controllers.js                      # canTransitionDisplay(), closeTopLayerGracefully() & wireAccessibleTooltips()
└── demo/
    └── index.html                                     # Self-contained offline Transitions, Top-Layer & Micro-Interactions Lab
```

---

## 2. Granular File & Line-Number Reference Table

| Architectural Concern | File Path | Exact Lines | Implementation Highlights |
| :--- | :--- | :--- | :--- |
| **Duration Scale, Easing Curves & Reduced-Motion Tokens** | [`src/styles/tokens/motion-tokens.css`](../src/styles/tokens/motion-tokens.css) | `1–155` | `90ms–240ms` UI budget (`8–12`), `ease-out`/`cubic-bezier(0.22,1,0.36,1)` entry vs `cubic-bezier(0.4,0,1,1)` exit vs `linear` (`15–18`), and `0.01ms` reduced-motion guard (`52–61`). |
| **Compositor-Only Micro-Controls** | [`src/styles/components/micro-controls.css`](../src/styles/components/micro-controls.css) | `1–88` | Explicit `transition` list avoiding `transition: all` (`20–24`), `scale(0.98)` press (`38–42`), `rotate(180deg)` chevron (`51–58`), and `linear` spinner (`61–73`). |
| **CSS Anchor-Positioned WCAG 1.4.13 Tooltip** | [`src/styles/components/anchored-tooltip.css`](../src/styles/components/anchored-tooltip.css) | `1–126` | Trigger `anchor-name` (`16`), `::before` hover bridge (`60–66`), `@supports (position-area: top center)` with `position-anchor` + `position-try-fallbacks: flip-block` (`69–79`), and `:hover` + `:focus-visible` parity (`81–110`). |
| **Top-Layer Popover & `<dialog>` Slide-Over Drawer** | [`src/styles/components/top-layer-drawer.css`](../src/styles/components/top-layer-drawer.css) | `1–102` | Separate `transition-behavior: allow-discrete` + `overlay` (`28–36`), open state (`39–51`), post-open `@starting-style` (`54–59`), `::backdrop` fade (`62–78`), and reduced-motion override (`89–98`). |
| **Discrete Display Probe, Exit Fallback & `Esc` Tooltip Controller** | [`src/scripts/motion-controllers.js`](../src/scripts/motion-controllers.js) | `1–105` | `canTransitionDisplay()` (`16–33`), `supportsTopLayerExit()` (`40–45`), `closeTopLayerGracefully()` via `getAnimations()` (`53–78`), and `wireAccessibleTooltips()` (`85–104`). |
| **Interactive Transitions & Top-Layer Lab** | [`demo/index.html`](../demo/index.html) | `1–768` | Runtime CSS feature telemetry (`484–495`, `642–664`), Entry vs. Exit Curve Puck Runner + Chevron/Spinner (`497–540`), Anchor-Positioned Tooltips with `Esc` dismiss (`542–575`), and Native `popover="auto"` + `<dialog>` Drawers (`577–639`, `720–766`). |

---

## Connected Cross-Layer Skill & Artifact References

- **Master 13-Step Pipeline Roadmap:** [`../../FRONTEND_UI_DESIGN_SYSTEM_ROADMAP.md`](../../FRONTEND_UI_DESIGN_SYSTEM_ROADMAP.md) *(Step 10 of 13 · Layer 4 · Interaction & Motion)*
- **Upstream Input Package:** [`../../ui-feedback-system/SKILL.md`](../../ui-feedback-system/SKILL.md) · [`../../ui-feedback-system/src/styles/components/toast-and-banners.css`](../../ui-feedback-system/src/styles/components/toast-and-banners.css) — Step 9 toasts, banners & inline save states
- **Next Downstream Package:** [`../../responsive-behavior-system/SKILL.md`](../../responsive-behavior-system/SKILL.md) · [`../../responsive-behavior-system/src/scripts/responsive-inspector.js`](../../responsive-behavior-system/src/scripts/responsive-inspector.js) — Step 11 `320px` reflow, `@container` & `44px` hitboxes
- **Layer 6 Token & Handoff Spine:** [`../../design-systems-handoff/SKILL.md`](../../design-systems-handoff/SKILL.md) · [`../../design-systems-handoff/src/generated/tokens.css`](../../design-systems-handoff/src/generated/tokens.css)
