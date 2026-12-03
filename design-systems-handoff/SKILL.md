---
name: design-systems-handoff
description: Architects, compiles, documents, and governs scalable front-end design systems and Figma-to-code handoff pipelines (Layer 6). Use when bootstrapping W3C DTCG 2025.10 token JSON (primitives, light/dark semantics, and .resolver.json), compiling canonical @layer tokens CSS and TypeScript types, binding Figma Variables and Code Connect (*.figma.ts) with Storybook autodocs, or enforcing SemVer 2.0.0 release gates. Triggers on: "design system architecture", "DTCG tokens", "compile tokens", "Figma Code Connect", "Figma handoff", "token resolver", "SemVer governance". Do not use for standalone page grid layouts (see grid-spacing-system) or single-component animation choreography (see transitions-micro-interactions).
license: MIT
compatibility: Node.js 20+ for zero-dependency scripts/compile-tokens.mjs; modern browsers supporting CSS @layer, custom properties, oklch(), and [data-theme] / prefers-color-scheme modes.
metadata:
  version: "2.0.0"
  author: "Senior Frontend Engineering"
  tags: [design-systems, dtcg-tokens, figma-code-connect, style-dictionary, semver, governance]
  updated: "2026-12-03"
---

# Design Systems & Handoff (The 6th Layer)

While UI Layers 1–5 define *what* an interface looks, feels, and behaves like, **Layer 6 — Design Systems & Handoff** defines *how* those decisions are packaged into portable tokens, synchronized between Figma and production code, validated in CI, and evolved across products without visual or behavioral drift.

## When to Use This Skill

- Designing or auditing a **3-tier W3C Design Tokens (`DTCG 2025.10`)** pipeline (`primitives` → `semantic` light/dark modes → `component` tokens) that compiles to CSS Custom Properties and TypeScript types.
- Bridging **Figma Variables, Styles, Code Connect (`*.figma.ts`), and Figma MCP** to real frontend components so engineers and AI coding agents reuse production primitives instead of inventing raw hex or pixel utilities.
- Writing **component API contracts, Storybook `autodocs` stories, and handoff checklists** covering all 8 interactive states, keyboard/ARIA behavior, and responsive constraints.
- Governing **SemVer (`MAJOR.MINOR.PATCH`) releases**, `$deprecated` token migrations, and cross-layer repository architecture.

---

## Core Architecture: The Three Pillars & Cross-Layer Spine

1. **Portable Design Tokens (`DTCG 2025.10`):** Store raw scales and semantic intent roles in vendor-neutral JSON (`$type`, `$value`, `$description`, `{group.token}` aliases, `.resolver.json` mode sets)—never trapped solely inside Figma or scattered across CSS files.
2. **1:1 Component Libraries (Figma ↔ Code):** Align Figma component properties (`Variant`, `Size`, `Disabled`, `Loading`) with frontend props (`variant`, `size`, `disabled`, `loading`) via **Figma Code Connect** and **Storybook**.
3. **Usage Guidelines, Handoff & Governance:** Specify *when* to use a component vs. an alternative, verify all states + WCAG 2.2 AA rules before merge, and ship predictable **SemVer 2.0.0** releases.

### How Layer 6 Connects to the 5 UI Layers

```text
ui-architecture/
├── design-system/                 # LAYER 6 (THIS SKILL): DTCG JSON, token compiler, Code Connect, SemVer & CI gates
├── layout/                        # Layer 1: grid-spacing-system, visual-hierarchy-system, navigation-flows-system
├── visual-and-brand/              # Layer 2: color-token-system, typography-system, surface-elevation-system
├── components-and-states/         # Layer 3: core-ui-primitives, interactive-data-states, ui-feedback-system
├── interaction-and-motion/        # Layer 4: transitions-micro-interactions
└── responsiveness-and-a11y/       # Layer 5: responsive-behavior-system, accessibility-a11y-system
```

- **Feeds Layers 1, 2 & 4:** Compiles spacing, color, typography, radius, elevation, and motion tokens consumed by layout, brand, and transition modules.
- **Governs Layers 3 & 5:** Supplies shared component prop standards, state matrices, and accessibility/responsive handoff gates. See [`references/code-refs.md`](references/code-refs.md) for exact links to all 12 sibling skill packages.

---

## Step-by-Step Implementation Workflow

### Step 1: Author 3-Tier W3C DTCG `2025.10` Tokens & Resolver Manifest

Separate tokens into three strict tiers so rebranding or adding Dark Mode never touches component CSS:

| Tier | Question Answered | Allowed `$value` Content | Example Token |
| --- | --- | --- | --- |
| **1. Primitive** (`primitives.tokens.json`) | *What raw options exist?* | Literal hex/oklch, `rem`, `ms`, cubic-bezier | `color.brand.700` = `"#1d4ed8"`, `color.neutral.0` = `"#ffffff"` |
| **2. Semantic** (`semantic.light/dark.tokens.json`) | *What UI role/intent does it serve?* | **Curly-brace `{alias}` only** (zero raw hex!) | `color.brand.primary` = `"{color.brand.700}"`, `color.surface.raised` = `"{color.neutral.0}"` |
| **3. Component** (`ds-button.css` / component tokens) | *Where is that role applied?* | Semantic `var(--color-*)` references | `--_btn-bg: var(--color-brand-primary)` |

```json
{
  "color": {
    "$type": "color",
    "brand": {
      "700": { "$value": "#1d4ed8", "$description": "Primitive brand blue (6.70:1 on white)" },
      "primary": {
        "$value": "{color.brand.700}",
        "$description": "Primary action and active focus accent"
      }
    },
    "neutral": {
      "0": { "$value": "#ffffff", "$description": "Pure white surface base" }
    },
    "surface": {
      "raised": {
        "$value": "{color.neutral.0}",
        "$description": "Card, popover, and elevated container surface"
      }
    }
  }
}
```

Use a DTCG `.resolver.json` manifest ([`src/tokens/design-system.resolver.json`](src/tokens/design-system.resolver.json)) to compose `primitives` + `semanticLight` vs. `semanticDark` instead of duplicating unchanged scales across mode files.

### Step 2: Run Deterministic Token Validation & Compilation

Never hand-maintain `:root` CSS variables alongside JSON. Run [`scripts/compile-tokens.mjs`](scripts/compile-tokens.mjs) (or Style Dictionary v4/v5 with DTCG mode enabled) in CI on every token PR:

```bash
node scripts/compile-tokens.mjs
```

The compiler validates inherited `$type` metadata, rejects dangling `{missing.token}` or circular `{a} -> {b} -> {a}` aliases, enforces semantic-tier purity (no raw hex in `semantic.*.tokens.json`), and emits [`src/generated/tokens.css`](src/generated/tokens.css) + [`src/generated/tokens.d.ts`](src/generated/tokens.d.ts):

```css
/* Compiled output: preserves CSS var() indirection for instant [data-theme="dark"] switching */
:root {
  --color-brand-700: #1d4ed8;
  --color-neutral-0: #ffffff;
  --color-brand-primary: var(--color-brand-700);
  --color-surface-raised: var(--color-neutral-0);
}

.ds-btn {
  background: var(--color-brand-primary);
  color: var(--color-text-on-brand);
  border-radius: var(--radius-md);
}
```

> **Note on CSS Custom Properties in Media Queries:** `var()` works in standard CSS declarations (`padding`, `color`, `grid-template-columns`), **not** inside `@media (min-width: ...)` or `@container` conditions. Emit static breakpoint values or `@custom-media` build outputs for queries.

### Step 3: Bridge Figma Variables, Styles, Code Connect & Figma MCP

Figma Variables are a design-tool container—not your entire token system. Account for exact Figma ↔ DTCG `2025.10` boundaries in your translation pipeline:

| DTCG `2025.10` `$type` | Figma Variable Support | Pipeline Rule |
| --- | --- | --- |
| `color` | Native Color Variable (sRGB/HSL) | Sync 1:1 across Light/Dark Variable Modes; compile to hex/`oklch()` in CSS. |
| `dimension` | Number Variable (`px` only on import) | Store `px` for Figma import or transform `16px ↔ 1rem` in Style Dictionary / compiler so web CSS stays `rem`-scalable. |
| `fontFamily` / `number` | String (single font) / Number & Boolean | Append fallback font stacks in CSS build; map booleans via `$extensions["com.figma.type"] = "boolean"`. |
| `typography`, `shadow`, `border`, `gradient`, `transition`, `cubicBezier`, `fontWeight` | **No Figma Variable type** | Author in DTCG JSON as the single source of truth; represent as Figma Text/Effect Styles in Figma and utility/component tokens in CSS. |

Pair every core component with a **Figma Code Connect** file ([`src/components/ds-button.figma.ts`](src/components/ds-button.figma.ts)) and **Storybook `tags: ['autodocs']`**. When engineers inspect Dev Mode—or when an AI coding agent queries the **Figma MCP Server**—they receive exact `<Button variant="secondary" size="sm">` imports instead of raw frame CSS.

### Step 4: Enforce the Handoff Gate & SemVer 2.0.0 Governance

Before any component or token change merges, verify the **5-Point Handoff Gate**:

1. **Complete Tokenization:** Colors, spacing, radii, typography, elevation, borders, and motion durations all reference tokens—zero magic hex codes or one-off pixel values left trapped in Figma frames.
2. **All 8 Interactive States Specified:** `default`, `hover` (gated by `@media (hover: hover) and (pointer: fine)`), `:focus-visible`, `active`, `disabled`, `loading`, `empty` (for data views), and `error`/`success`.
3. **Accessibility Contract Attached:** WCAG 2.2 AA contrast (`>= 4.5:1` text, `>= 3:1` control borders/icons and focus outlines), `>= 44x44px` comfortable touch targets (`>= 24x24px` AA floor), semantic HTML element, and `Tab`/`Arrow`/`Escape` keyboard map.
4. **Usage & Content Guardrails:** Document *when to use vs. when not to use* (e.g., `<Button>` triggers actions; `<a href>` navigates), text truncation/wrapping limits, and RTL/logical-property behavior (`padding-inline`, `margin-inline-start`).
5. **SemVer 2.0.0 Classification & Deprecation Policy:**
   - **`MAJOR` (`X.0.0`):** Removing or renaming a public CSS custom property or component prop, changing required ARIA/slot structure, or altering default visual intent. Ship with a search/replace codemod.
   - **`MINOR` (`0.Y.0`):** Adding new tokens, variants, or components, or marking an existing token `"$deprecated": "Use {color.brand.primary} instead"` while keeping the alias working for at least one major cycle.
   - **`PATCH` (`0.0.Z`):** Adjusting a primitive value to fix WCAG contrast, fixing `:focus-visible` or `prefers-reduced-motion` bugs, or updating docs without API changes.

---

## Anti-Patterns to Avoid

- **Color-only tokenization:** Exporting brand colors while hardcoding `padding: 13px`, `border-radius: 7px`, and raw `box-shadow` strings per screen causes immediate layout and elevation drift.
- **Hardcoding hex values inside Semantic tokens:** Setting `color.surface.raised` directly to `#ffffff` instead of `"{color.neutral.0}"` breaks traceability and turns palette adjustments into multi-file hunts.
- **Exposing Primitive tokens directly to feature teams:** Letting app CSS reference `var(--color-brand-700)` instead of `var(--color-brand-primary)` makes Dark Mode and multi-brand theming impossible without rewriting feature stylesheets.
- **Happy-path-only Figma handoffs:** Shipping a single default state frame forces engineers and AI agents to guess hover, `:focus-visible`, loading, error, and 320px/200%-zoom reflow behavior.
- **Implementing from editors'-draft URLs blindly:** Notice that `designtokens.org/tr/drafts/format/` is an unstable editors' preview—always target the published W3C DTCG `2025.10` specification (`TR/2025.10/format/` and `TR/2025.10/resolver/`).

---

## Reference Index & Connected 13-Step Pipeline

- **Master 13-Step Front-End Roadmap:** [`../FRONTEND_UI_DESIGN_SYSTEM_ROADMAP.md`](../FRONTEND_UI_DESIGN_SYSTEM_ROADMAP.md) *(Step 0 Token Bootstrap & Step 13 Final Handoff/Release · Layer 6)*
- **Executable DTCG Token Compiler:** [`scripts/compile-tokens.mjs`](scripts/compile-tokens.mjs)
- **3-Tier DTCG JSON & Resolver Sources:** [`src/tokens/primitives.tokens.json`](src/tokens/primitives.tokens.json), [`src/tokens/semantic.light.tokens.json`](src/tokens/semantic.light.tokens.json), [`src/tokens/semantic.dark.tokens.json`](src/tokens/semantic.dark.tokens.json), [`src/tokens/design-system.resolver.json`](src/tokens/design-system.resolver.json)
- **Compiled CSS & TypeScript Outputs:** [`src/generated/tokens.css`](src/generated/tokens.css), [`src/generated/tokens.d.ts`](src/generated/tokens.d.ts)
- **Token-Backed Component & Figma Code Connect:** [`src/components/ds-button.css`](src/components/ds-button.css), [`src/components/ds-button.figma.ts`](src/components/ds-button.figma.ts)
- **Interactive Offline Compiler & Handoff Workbench:** [`demo/index.html`](demo/index.html)
- **Codebase & Cross-Layer Line-Number Map:** [`references/code-refs.md`](references/code-refs.md)
- **Live-Verified Standards & Tooling URLs (`2026-12-01`):** [`references/urls.md`](references/urls.md)
- **Connected UI Layer Skills Governed by Layer 6:**
  - **Layer 1 (`layout/`):** [`../grid-spacing-system/SKILL.md`](../grid-spacing-system/SKILL.md) · [`../visual-hierarchy-system/SKILL.md`](../visual-hierarchy-system/SKILL.md) · [`../navigation-flows-system/SKILL.md`](../navigation-flows-system/SKILL.md)
  - **Layer 2 (`visual-and-brand/`):** [`../color-token-system/SKILL.md`](../color-token-system/SKILL.md) · [`../typography-system/SKILL.md`](../typography-system/SKILL.md) · [`../surface-elevation-system/SKILL.md`](../surface-elevation-system/SKILL.md)
  - **Layer 3 (`components-and-states/`):** [`../core-ui-primitives/SKILL.md`](../core-ui-primitives/SKILL.md) · [`../interactive-data-states/SKILL.md`](../interactive-data-states/SKILL.md) · [`../ui-feedback-system/SKILL.md`](../ui-feedback-system/SKILL.md)
  - **Layer 4 (`interaction-and-motion/`):** [`../transitions-micro-interactions/SKILL.md`](../transitions-micro-interactions/SKILL.md)
  - **Layer 5 (`responsiveness-and-a11y/`):** [`../responsive-behavior-system/SKILL.md`](../responsive-behavior-system/SKILL.md) · [`../accessibility-a11y-system/SKILL.md`](../accessibility-a11y-system/SKILL.md)
