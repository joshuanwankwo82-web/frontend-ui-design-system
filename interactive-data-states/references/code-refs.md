# Workspace Code & Directory Reference Map — Interactive & Data States

All architectural rules in [`../SKILL.md`](../SKILL.md) map directly to modular, zero-dependency CSS/JS state implementations and an interactive lab inside `interactive-data-states/`.

---

## 1. Package Directory Tree

```text
interactive-data-states/
├── SKILL.md                                           # Core agentic skill instructions (<500 lines)
├── references/
│   ├── urls.md                                        # 13 live-fetched & dated official/reputable URLs
│   └── code-refs.md                                   # Exact file & line-number map (this file)
├── src/
│   ├── styles/
│   │   ├── tokens/
│   │   │   └── state-tokens.css                       # Dual-color focus halo/ring, scroll-margin, skeleton & error tokens
│   │   └── components/
│   │       ├── interaction-states.css                 # @media (hover: hover), :active, :focus-visible, aria-disabled & aria-busy
│   │       └── data-lifecycle-states.css              # Layout-stable skeletons, Empty (onboarding/filter) & Error cards
│   └── scripts/
│       └── state-machines.js                          # Finite DATA_STATES controller & duplicate-submit guarded button helper
└── demo/
    └── index.html                                     # Self-contained interactive & data states engineering lab
```

---

## 2. Granular File & Line-Number Reference Table

| Architectural Concern | File Path | Exact Lines | Implementation Highlights |
| :--- | :--- | :--- | :--- |
| **Dual-Color Focus, Scroll-Margin & State Tokens** | [`src/styles/tokens/state-tokens.css`](../src/styles/tokens/state-tokens.css) | `1–152` | `--focus-ring-outer` + `--focus-ring-halo` (`>= 9:1` universal contrast), `--focus-scroll-margin-top` (`12–13`), skeleton shimmer stops, Light/Dark error trios (`38–68`), and `forced-colors` (`70–76`). |
| **WCAG 2.4.11 Focus Clearance (`scroll-margin-block`)** | [`src/styles/components/interaction-states.css`](../src/styles/components/interaction-states.css) | `6–9` | Prevents sticky headers and footers from obscuring focused controls during keyboard `Tab` / `Shift+Tab`. |
| **Hover Gating, `:active`, `:focus-visible`, Disabled & Busy** | [`src/styles/components/interaction-states.css`](../src/styles/components/interaction-states.css) | `11–108` | `@media (hover: hover) and (pointer: fine)` (`38–45`), `90ms` `scale(0.98)` press (`48–50`), dual-ring `:focus-visible` (`53–58`), `aria-disabled` + `GrayText` (`61–72`), `[aria-busy="true"]` spinner (`75–94`), and `prefers-reduced-motion` (`96–108`). |
| **Skeleton Shimmer, Empty Cards & Error Recovery** | [`src/styles/components/data-lifecycle-states.css`](../src/styles/components/data-lifecycle-states.css) | `1–84` | Layout-matched `.skeleton-row` (`20–30`), `.state-card` (`33–54`), `.state-card--error` (`57–66`), and `prefers-reduced-motion` static fallback (`73–80`). |
| **Finite Data-State Machine & Guarded Async Button** | [`src/scripts/state-machines.js`](../src/scripts/state-machines.js) | `5–68` | `DATA_STATES` enum (`5–11`), duplicate-click & `aria-disabled` guarded `wireGuardedActionButton()` (`17–38`), and mutually exclusive `transitionDataRegion()` (`44–68`) priming pre-mounted `role="alert"`. |
| **Interactive & Data States Engineering Lab** | [`demo/index.html`](../demo/index.html) | `1–692` | Sticky bar with Touch-Simulation, Reduced-Motion & Dark-Mode toggles (`370–389`), Dark-hero dual-ring focus specimen + Duplicate-submit counter + Focus-discoverable `aria-disabled` (`398–457`), and live 5-state Data Region Finite State Machine with live search filter, Clear Filters, Create Sample, and Retry flows (`460–690`). |

---

## Connected Cross-Layer Skill & Artifact References

- **Master 13-Step Pipeline Roadmap:** [`../../FRONTEND_UI_DESIGN_SYSTEM_ROADMAP.md`](../../FRONTEND_UI_DESIGN_SYSTEM_ROADMAP.md) *(Step 8 of 13 · Layer 3 · Components & States)*
- **Upstream Input Package:** [`../../core-ui-primitives/SKILL.md`](../../core-ui-primitives/SKILL.md) · [`../../core-ui-primitives/src/styles/components/buttons-and-badges.css`](../../core-ui-primitives/src/styles/components/buttons-and-badges.css) — Step 7 native buttons, forms, cards & tables
- **Next Downstream Package:** [`../../ui-feedback-system/SKILL.md`](../../ui-feedback-system/SKILL.md) · [`../../ui-feedback-system/src/scripts/feedback-announcer.js`](../../ui-feedback-system/src/scripts/feedback-announcer.js) — Step 9 `<= 100ms` inline ack, rollback & `aria-live`
- **Layer 6 Token & Handoff Spine:** [`../../design-systems-handoff/SKILL.md`](../../design-systems-handoff/SKILL.md) · [`../../design-systems-handoff/src/generated/tokens.css`](../../design-systems-handoff/src/generated/tokens.css)
