# Complete Front-End UI & Design System Roadmap (Layers 1–6 · Steps 0–13)

This master playbook connects all **13 front-end UI and design engineering skill packages** in this repository into a single, dependency-ordered build-and-verification pipeline across **6 architectural layers**. Use it as the central routing map whenever planning, building, refactoring, auditing, or handing off web interfaces—either manually or with AI coding agents.

---

## 1. Six-Layer Architecture & Dependency Flow

```text
┌──────────────────────────────────────────────────────────────────────────────────────────┐
│ LAYER 6 · DESIGN SYSTEMS & HANDOFF (Cross-Cutting Token Spine & Release Gate)            │
│   Step 0 (Bootstrap) & Step 13 (Ship): design-systems-handoff/SKILL.md                   │
│   W3C DTCG 2025.10 Resolver JSON -> scripts/compile-tokens.mjs -> @layer tokens + TS/CI  │
└───────────────┬──────────────────────────────────────────────────────────┬───────────────┘
                │ Emits canonical tokens (--color-*, --space-*, --text-*)  │ Gates release
                ▼                                                          │
┌──────────────────────────────────────────────────────────────────────────┴───────────────┐
│ LAYER 2 · VISUAL IDENTITY & BRAND FOUNDATIONS (Defined First for Zero Rework)            │
│   Step 4: color-token-system        -> OKLCH ramps, Light/OS Dark/[data-theme]/HCM, AA   │
│   Step 5: typography-system         -> Zero-CLS font swap, fluid clamp(), 65ch, nums     │
│   Step 6: surface-elevation-system  -> Tonal Z-planes, concentric radii, shadows/blur    │
├──────────────────────────────────────────────────────────────────────────────────────────┤
│ LAYER 1 · LAYOUT, WAYFINDING & VISUAL HIERARCHY                                          │
│   Step 1: grid-spacing-system       -> Macro shells, subgrid, gap, fluid --space-*       │
│   Step 3: navigation-flows-system   -> Skip links, <nav>, breadcrumbs, roving tabs, URLs │
│   Step 2: visual-hierarchy-system   -> Heading/DOM scan order, single CTA, squint QA     │
├──────────────────────────────────────────────────────────────────────────────────────────┤
│ LAYER 3 · PRIMITIVES, PATTERNS, LIFECYCLE STATES & ACTION FEEDBACK                       │
│   Step 7: core-ui-primitives        -> Canonical .ds-btn, forms, cards, tables, <dialog> │
│   Step 8: interactive-data-states   -> Hover, dual-ring focus, busy, skeleton, empty     │
│   Step 9: ui-feedback-system        -> <=100ms inline ack, optimistic rollback, live a11y│
├──────────────────────────────────────────────────────────────────────────────────────────┤
│ LAYER 4 · INTERACTION PHYSICS & CHOREOGRAPHY                                             │
│   Step 10: transitions-micro-interactions -> transform/opacity, anchor tooltips,         │
│            @starting-style + allow-discrete top-layer drawers, prefers-reduced-motion    │
├──────────────────────────────────────────────────────────────────────────────────────────┤
│ LAYER 5 · UNIVERSAL RESPONSIVENESS & SHIFT-LEFT ACCESSIBILITY                            │
│   Step 11: responsive-behavior-system -> 320px reflow, @container hosts, 44px targets    │
│   Step 12: accessibility-a11y-system  -> Keyboard/Tab order, ARIA forms, WCAG 2.2 AA     │
└──────────────────────────────────────────────────────────────────────────────────────────┘
```

---

## 2. Two-Zone AI Agent & Production Codebase Contract

When using these 13 skills with an AI coding agent, keep **skill documentation modular** (for progressive context disclosure) while writing **production application code into one unified directory**:

```text
project-root/
├── .agents/skills/                    # ZONE 1: READ-ONLY AGENT BRAIN (Keep 13 Separate Folders)
│   ├── design-systems-handoff/        # Agent loads ONLY the 2–3 SKILL.md files needed per task
│   ├── color-token-system/
│   └── ... (all 13 skill packages)
│
└── src/ui/                            # ZONE 2: UNIFIED APP CODEBASE (Single Production Target)
    ├── tokens/                        # Single W3C DTCG JSON source -> generated/tokens.css & tokens.d.ts
    ├── styles/                        # Single index.css declaring canonical @layer order + foundations
    ├── primitives/                    # Button (.ds-btn), Field, Card, Dialog, Popover, Table, Badge, Icon
    ├── patterns/                      # AppShell, GlobalNav, RovingTabs, DataTable, AsyncRegion, ToastViewport
    └── handoff/                       # *.figma.ts Code Connect contracts + automated contrast/a11y checks
```

### Canonical Cross-Skill Contracts (Mandatory Across All 13 Skills)

1. **CSS Cascade `@layer` Order:** Every stylesheet declares and slots into:
   ```css
   @layer reset, tokens, base, layout, primitives, patterns, states, motion, utilities;
   ```
2. **Single Token Vocabulary (Zero Per-Skill Silos):**
   - **Colors (`Step 4` / `Step 0`):** `--color-surface-{sunken|canvas|raised|floating|subtle}`, `--color-text-{primary|muted|on-brand}`, `--color-brand-{primary|primary-hover|subtle}`, `--color-border-{subtle|control|focus}`, `--color-focus-halo`, `--color-status-{success|warning|danger|info}{|-bg|-fg}`
   - **Spacing (`Step 1`):** `--space-{1|2|3|4|6|8|12}`, `--space-gutter`, `--space-section`, `--space-container-max`
   - **Typography (`Step 5`):** `--font-{sans|mono}`, `--text-{xs|sm|base|lg|xl|2xl|display|ui-sm|ui-md}`, `--leading-{tight|snug|normal}`, `--weight-{regular|medium|semibold|bold}`, `--measure-prose`
   - **Elevation & Z-Planes (`Step 6`):** `--radius-{xs|sm|md|lg|xl|full}`, `--z-{base|raised|sticky|popover|drawer|modal|toast}`
   - **Motion & Targets (`Steps 10 & 11`):** `--duration-{press|hover|micro|exit|enter|continuous}`, `--ease-{enter|exit|linear}`, `--target-{min-aa|comfortable|gap-min}`
3. **Theme & Contrast Parity:** Always support `:root` / `[data-theme="light"]`, OS `@media (prefers-color-scheme: dark)` (`:root:not([data-theme="light"])`), manual `[data-theme="dark"]`, and `@media (forced-colors: active)`.
4. **Canonical Component Selector Contract:** Use `.ds-btn` with `data-variant="primary|secondary|danger"` and `data-size="sm|md"` (mirroring Figma Code Connect `ds-button.figma.ts`) rather than inventing per-feature button classes.

---

## 3. Master 13-Step Skill, Code & Workbench Directory

Every cell links directly to verified repository files.

| Step | Layer | Skill Guide (`SKILL.md`) | Code & Line Map | URLs | Key Token / Script Artifact | Offline Lab |
| ---: | --- | --- | --- | --- | --- | --- |
| **1** | **L1 · Layout** | [`grid-spacing-system/SKILL.md`](grid-spacing-system/SKILL.md) | [`code-refs.md`](grid-spacing-system/references/code-refs.md) | [`urls.md`](grid-spacing-system/references/urls.md) | [`tokens.css`](grid-spacing-system/src/styles/tokens.css), [`layout.css`](grid-spacing-system/src/styles/layout.css) | [`demo`](grid-spacing-system/demo/index.html) |
| **2** | **L1 · Layout** | [`visual-hierarchy-system/SKILL.md`](visual-hierarchy-system/SKILL.md) | [`code-refs.md`](visual-hierarchy-system/references/code-refs.md) | [`urls.md`](visual-hierarchy-system/references/urls.md) | [`typography.css`](visual-hierarchy-system/src/styles/tokens/typography.css), [`hero.css`](visual-hierarchy-system/src/styles/components/hero.css) | [`demo`](visual-hierarchy-system/demo/index.html) |
| **3** | **L1 · Layout** | [`navigation-flows-system/SKILL.md`](navigation-flows-system/SKILL.md) | [`code-refs.md`](navigation-flows-system/references/code-refs.md) | [`urls.md`](navigation-flows-system/references/urls.md) | [`roving-tabs.js`](navigation-flows-system/src/scripts/roving-tabs.js), [`route-transitions.js`](navigation-flows-system/src/scripts/route-transitions.js) | [`demo`](navigation-flows-system/demo/index.html) |
| **4** | **L2 · Visual** | [`color-token-system/SKILL.md`](color-token-system/SKILL.md) | [`code-refs.md`](color-token-system/references/code-refs.md) | [`urls.md`](color-token-system/references/urls.md) | [`semantic.css`](color-token-system/src/styles/tokens/semantic.css), [`contrast-audit.js`](color-token-system/src/scripts/contrast-audit.js) | [`demo`](color-token-system/demo/index.html) |
| **5** | **L2 · Visual** | [`typography-system/SKILL.md`](typography-system/SKILL.md) | [`code-refs.md`](typography-system/references/code-refs.md) | [`urls.md`](typography-system/references/urls.md) | [`typography-scale.css`](typography-system/src/styles/tokens/typography-scale.css), [`fluid-and-fallback-calc.js`](typography-system/src/scripts/fluid-and-fallback-calc.js) | [`demo`](typography-system/demo/index.html) |
| **6** | **L2 · Visual** | [`surface-elevation-system/SKILL.md`](surface-elevation-system/SKILL.md) | [`code-refs.md`](surface-elevation-system/references/code-refs.md) | [`urls.md`](surface-elevation-system/references/urls.md) | [`surface-elevation-tokens.css`](surface-elevation-system/src/styles/tokens/surface-elevation-tokens.css), [`elevation-geometry-calc.js`](surface-elevation-system/src/scripts/elevation-geometry-calc.js) | [`demo`](surface-elevation-system/demo/index.html) |
| **7** | **L3 · Components** | [`core-ui-primitives/SKILL.md`](core-ui-primitives/SKILL.md) | [`code-refs.md`](core-ui-primitives/references/code-refs.md) | [`urls.md`](core-ui-primitives/references/urls.md) | [`primitive-tokens.css`](core-ui-primitives/src/styles/tokens/primitive-tokens.css), [`primitives-enhancements.js`](core-ui-primitives/src/scripts/primitives-enhancements.js) | [`demo`](core-ui-primitives/demo/index.html) |
| **8** | **L3 · Components** | [`interactive-data-states/SKILL.md`](interactive-data-states/SKILL.md) | [`code-refs.md`](interactive-data-states/references/code-refs.md) | [`urls.md`](interactive-data-states/references/urls.md) | [`state-tokens.css`](interactive-data-states/src/styles/tokens/state-tokens.css), [`state-machines.js`](interactive-data-states/src/scripts/state-machines.js) | [`demo`](interactive-data-states/demo/index.html) |
| **9** | **L3 · Components** | [`ui-feedback-system/SKILL.md`](ui-feedback-system/SKILL.md) | [`code-refs.md`](ui-feedback-system/references/code-refs.md) | [`urls.md`](ui-feedback-system/references/urls.md) | [`feedback-tokens.css`](ui-feedback-system/src/styles/tokens/feedback-tokens.css), [`feedback-announcer.js`](ui-feedback-system/src/scripts/feedback-announcer.js) | [`demo`](ui-feedback-system/demo/index.html) |
| **10** | **L4 · Motion** | [`transitions-micro-interactions/SKILL.md`](transitions-micro-interactions/SKILL.md) | [`code-refs.md`](transitions-micro-interactions/references/code-refs.md) | [`urls.md`](transitions-micro-interactions/references/urls.md) | [`motion-tokens.css`](transitions-micro-interactions/src/styles/tokens/motion-tokens.css), [`motion-controllers.js`](transitions-micro-interactions/src/scripts/motion-controllers.js) | [`demo`](transitions-micro-interactions/demo/index.html) |
| **11** | **L5 · Adaptive** | [`responsive-behavior-system/SKILL.md`](responsive-behavior-system/SKILL.md) | [`code-refs.md`](responsive-behavior-system/references/code-refs.md) | [`urls.md`](responsive-behavior-system/references/urls.md) | [`responsive-tokens.css`](responsive-behavior-system/src/styles/tokens/responsive-tokens.css), [`responsive-inspector.js`](responsive-behavior-system/src/scripts/responsive-inspector.js) | [`demo`](responsive-behavior-system/demo/index.html) |
| **12** | **L5 · Inclusive** | [`accessibility-a11y-system/SKILL.md`](accessibility-a11y-system/SKILL.md) | [`code-refs.md`](accessibility-a11y-system/references/code-refs.md) | [`urls.md`](accessibility-a11y-system/references/urls.md) | [`a11y-tokens.css`](accessibility-a11y-system/src/styles/tokens/a11y-tokens.css), [`a11y-controllers.js`](accessibility-a11y-system/src/scripts/a11y-controllers.js) | [`demo`](accessibility-a11y-system/demo/index.html) |
| **13** | **L6 · System** | [`design-systems-handoff/SKILL.md`](design-systems-handoff/SKILL.md) | [`code-refs.md`](design-systems-handoff/references/code-refs.md) | [`urls.md`](design-systems-handoff/references/urls.md) | [`compile-tokens.mjs`](design-systems-handoff/scripts/compile-tokens.mjs), [`tokens.css`](design-systems-handoff/src/generated/tokens.css), [`ds-button.figma.ts`](design-systems-handoff/src/components/ds-button.figma.ts) | [`demo`](design-systems-handoff/demo/index.html) |

---

## 4. End-to-End Front-End Build Sequence (Single-Pass Dependency Order)

### Phase A — Token Spine & Visual Foundations (Steps 0 → 4 → 5 → 6)
1. **Bootstrap Portable DTCG Tokens ([`design-systems-handoff`](design-systems-handoff/SKILL.md) · Step 0):** Author Tier 1 OKLCH/scale primitives (`primitives.tokens.json`), Tier 2 Light/Dark semantic aliases (`semantic.light.tokens.json`, `semantic.dark.tokens.json`), and `design-system.resolver.json`, then compile [`tokens.css`](design-systems-handoff/src/generated/tokens.css) + [`tokens.d.ts`](design-systems-handoff/src/generated/tokens.d.ts) via `node design-systems-handoff/scripts/compile-tokens.mjs`.
2. **Verify Semantic Color & Theme Parity ([`color-token-system`](color-token-system/SKILL.md) · Step 4):** Bind surfaces, text (`>= 4.5:1`), interactive control borders (`>= 3:1`), and status trios across Light, OS Dark, `[data-theme="dark"]`, and `@media (forced-colors: active)` with non-color icons/shapes (`WCAG 1.4.1`).
3. **Set Fluid Type & Zero-CLS Font Loading ([`typography-system`](typography-system/SKILL.md) · Step 5):** Keep `html { font-size: 100% }`, pair `.woff2` variable fonts with metric-matched `@font-face` fallbacks (`size-adjust`, `ascent-override`), apply zoom-safe `clamp(rem, rem + vw, rem)` scales, cap prose at `65ch`, and enforce `tabular-nums` on dynamic metrics.
4. **Layer Tonal Elevation & Concentric Geometry ([`surface-elevation-system`](surface-elevation-system/SKILL.md) · Step 6):** Step dark-mode planes upward in lightness, compute nested radii via `max(0px, calc(outer - padding))`, use `filter: drop-shadow()` on transparent cutouts, and guard `backdrop-filter` with `@supports` + `prefers-reduced-transparency`.

### Phase B — Structural Grids, Wayfinding & Scan Hierarchy (Steps 1 → 3 → 2)
5. **Construct Macro Shells, `@container` Hosts & Micro Grids ([`grid-spacing-system`](grid-spacing-system/SKILL.md) · Step 1):** Build logical outer containers (`margin-inline: auto`), `gap`-only gutters, `repeat(auto-fit, minmax(min(100%, X), 1fr))` intrinsic tracks, `@container` slot wrappers, and `subgrid` card alignment with zero raw pixel spacing.
6. **Wire Landmarks & Wayfinding ([`navigation-flows-system`](navigation-flows-system/SKILL.md) · Step 3):** Add the `.skip-link` bypass block, uniquely labeled `<nav>` landmarks, `<ol>` breadcrumbs (`aria-current="page"`), roving-tabindex tabs, and deterministic URL/history state with full dark/forced-colors parity.
7. **Lock Scan Order & Focal Weight ([`visual-hierarchy-system`](visual-hierarchy-system/SKILL.md) · Step 2):** Order DOM headings sequentially (`<h1>` → `<h2>` → `<h3>`) matching visual scale, isolate a single primary CTA per view, and pass the blurred squint test.

### Phase C — Primitives, Composite Patterns, States, Feedback & Motion (Steps 7 → 10)
8. **Assemble Accessible, Touch-Safe Primitives & Patterns ([`core-ui-primitives`](core-ui-primitives/SKILL.md) · Step 7):** Build canonical `.ds-btn` `<button>`s (`>= 44px` hit target), explicit `<label>` + `1rem` form fields with `aria-invalid` + `aria-describedby` error chains, stretched-link cards, keyboard-scrollable `<table>`s, `[popover="auto"]` menus, `<dialog>` modals, and composite `patterns/` (`AppShell`, `DataTable`, `AsyncRegion`).
9. **Specify All 8 Control & Async Data States ([`interactive-data-states`](interactive-data-states/SKILL.md) · Step 8):** Gate `:hover` behind `@media (hover: hover) and (pointer: fine)`, render two-color `:focus-visible` rings, block double-submits via `[aria-busy="true"]`, keep `aria-disabled="true"` controls discoverable when needed, and wire finite `loading -> empty | error | populated` regions.
10. **Deliver Immediate Action Feedback ([`ui-feedback-system`](ui-feedback-system/SKILL.md) · Step 9):** Acknowledge input in `<= 100ms` (`INP <= 200ms`), lock button widths on inline `"Saved ✓"` swaps, pair optimistic mutations with explicit rollback alerts, prefer persistent Undo banners over expiring destructive toasts, and announce updates via pre-mounted `aria-live` regions.
11. **Choreograph Compositor-Only Motion ([`transitions-micro-interactions`](transitions-micro-interactions/SKILL.md) · Step 10):** Restrict transitions to `transform` and `opacity` (`90ms–300ms`), anchor WCAG `1.4.13` tooltips with `position-anchor` + `@supports` fallback, animate top-layer `<dialog>`/`[popover]` entry/exit with `@starting-style` + `transition-behavior: allow-discrete`, and collapse motion under `@media (prefers-reduced-motion: reduce)`.

### Phase D — Multi-Slot Adaptation, Accessibility Audit & System Handoff (Steps 11 → 13)
12. **Verify Multi-Slot & Viewport Responsiveness ([`responsive-behavior-system`](responsive-behavior-system/SKILL.md) · Step 11):** Sweep `320px -> 1920px` with `0px` horizontal overflow, verify `@container` cards adapt simultaneously in main and sidebar slots, reserve media `aspect-ratio` (`0` CLS), and audit `>= 44x44px` touch targets via [`responsive-inspector.js`](responsive-behavior-system/src/scripts/responsive-inspector.js).
13. **Run Shift-Left WCAG 2.2 AA Verification ([`accessibility-a11y-system`](accessibility-a11y-system/SKILL.md) · Step 12):** Unplug the mouse to test `Tab` / `Shift+Tab` / `Escape`, verify `scroll-margin-block` clears sticky headers (`WCAG 2.4.11`), verify paste/autofill auth compliance (`WCAG 3.3.8`), and run [`a11y-controllers.js`](accessibility-a11y-system/src/scripts/a11y-controllers.js).
14. **Package, Connect Figma & Ship SemVer Release ([`design-systems-handoff`](design-systems-handoff/SKILL.md) · Step 13):** Re-run [`compile-tokens.mjs`](design-systems-handoff/scripts/compile-tokens.mjs), bind Figma Variables + Code Connect ([`ds-button.figma.ts`](design-systems-handoff/src/components/ds-button.figma.ts)) + Storybook `autodocs`, pass the 5-Point Handoff Gate, and publish under SemVer `2.0.0`.

---

## 5. Task-to-Skill Routing Playbooks

- **Starting a brand-new product or design system:** `Step 0/13 (Token Bootstrap)` → `Step 4` → `Step 5` → `Step 6` → `Step 1` → `Step 7` → `Step 12` → `Step 13 (Code Connect & CI)`.
- **Building a new dashboard, SaaS workspace, or marketing page:** `Step 0/13` → `Step 1` → `Step 3` → `Step 2` → `Step 7` → `Step 8` → `Step 11` → `Step 12`.
- **Upgrading an interface that looks flat, inconsistent, or amateur:** `Step 4 (OKLCH Color)` → `Step 5 (Typography & Measure)` → `Step 6 (Elevation & Concentric Radii)` → `Step 2 (Hierarchy & Squint QA)` → `Step 10 (Micro-interactions)`.
- **Fixing async jank, silent clicks, or broken forms:** `Step 7 (Form Primitives)` → `Step 8 (Busy/Empty/Error States)` → `Step 9 (Optimistic & Live Feedback)` → `Step 12 (Error Chaining & Focus)`.
- **Synchronizing Figma libraries with production React/Web code & AI agents:** `Step 13` ([`design-systems-handoff/SKILL.md`](design-systems-handoff/SKILL.md)) + `Step 4` + `Step 7` + `Step 8`.
