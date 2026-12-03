# Codebase & Cross-Layer Architecture Reference Index (`design-systems-handoff`)

Exact workspace paths, exported functions, generated artifacts, and cross-layer links for **The 6th Layer — Design Systems & Handoff**.

## 1. Local Package Structure (`design-systems-handoff/`)

| File Path | Lines | Key Symbols / Selectors & Line Ranges | Role |
| --- | ---: | --- | --- |
| `scripts/compile-tokens.mjs` | 227 | `toKebab` (`L27-L29`), `dotPathToCssVar` (`L31-L33`), `flattenDtcgTree` (`L38-L62`), `resolveTokenMap` (`L68-L99`), `loadResolverContext` (`L104-L133`), `buildFiles` (`L135-L222`) | Zero-dependency Node.js DTCG `2025.10` resolver-driven validator & compiler: validates inherited `$type`, catches circular/dangling `{alias}` paths and hardcoded semantic values, and emits `@layer`-governed CSS + TypeScript declarations |
| `src/tokens/primitives.tokens.json` | 139 | `color.neutral.*` (`L4-L18`), `color.brand.*` (`L19-L27`), `color.status.*` (`L28-L43`), `space.*` (`L44-L56`), `font.*` (`L57-L67`), `text.*` (`L68-L80`), `radius.*` (`L99-L107`), `z.*` (`L108-L117`), `duration.*` (`L118-L126`), `target.*` (`L133-L138`) | Tier 1 perceptual OKLCH palette, spacing, fluid typography, elevation, z-index, motion, and hit-target foundation values |
| `src/tokens/semantic.light.tokens.json` | 126 | `color.brand.*` (`L5-L18`), `color.surface.*` (`L19-L40`), `color.text.*` (`L41-L54`), `color.border.*` (`L55-L68`), `color.status.*` (`L75-L124`) | Tier 2 Light-mode intent tokens using `{group.token}` aliases exclusively |
| `src/tokens/semantic.dark.tokens.json` | 45 | `color.brand.*` (`L5-L9`), `color.surface.*` (`L10-L16`), `color.text.*` (`L17-L21`), `color.border.*` (`L22-L26`), `color.status.*` (`L30-L43`) | Tier 2 Dark-mode semantic overrides consumed by OS dark mode & `[data-theme="dark"]` |
| `src/tokens/design-system.resolver.json` | 29 | `sets` (`L5-L15`), `modifiers.theme` (`L17-L24`), `resolutionOrder` (`L26-L28`) | W3C DTCG Resolver Module `2025.10` manifest mapping `light` and `dark` contexts |
| `src/generated/tokens.css` | 213 | `@layer` order (`L4`), `:root` (`L7-L125`), `@media (prefers-color-scheme: dark)` (`L127-L158`), `[data-theme="dark"]` (`L160-L189`), `forced-colors` (`L191-L202`), `prefers-reduced-motion` (`L204-L212`) | Deterministically compiled CSS custom properties preserving `var(--...)` semantic indirection |
| `src/generated/tokens.d.ts` | 119 | `DesignTokenCssVar` (`L2-L117`), `CssVarReference` (`L119`) | Auto-generated TypeScript union preventing misspelled `--*` variable names in JS/TS components |
| `src/components/ds-button.css` | 84 | `@layer primitives` (`L9`), `.ds-btn` (`L10-L35`), `[data-variant="secondary"]` (`L37-L42`), `[data-variant="danger"]` (`L44-L49`), `[data-size="sm"]` (`L51-L54`), `:focus-visible` (`L66-L70`), `prefers-reduced-motion` (`L78-L83`) | Canonical `.ds-btn` Tier 3 component stylesheet bound strictly to semantic CSS custom properties |
| `src/components/ds-button.figma.ts` | 36 | `default` Code Connect export (`L13-L35`) | Figma Code Connect contract mapping Figma `Variant`/`Size`/`Disabled`/`Loading` properties to `<Button>` |
| `demo/index.html` | 693 | Compiled tokens (`L7-L71`), Workbench & `.ds-btn` CSS (`L73-L312`), Section 1 Live DTCG Compiler (`L332-L390`), Section 2 Code Connect Inspector (`L392-L442`), Section 3 SemVer & Handoff Gate (`L444-L493`), Runtime JS (`L496-L691`) | Self-contained offline interactive token compiler, Figma-to-code prop mapper, and SemVer governance workbench |

## 2. Cross-Layer Spine — Sibling Skill Packages Governed by Layer 6

Master end-to-end execution order lives in [`../../FRONTEND_UI_DESIGN_SYSTEM_ROADMAP.md`](../../FRONTEND_UI_DESIGN_SYSTEM_ROADMAP.md) and [`../../AGENTS.md`](../../AGENTS.md). Layer 6 (`design-systems-handoff`) packages, versions, and syncs the decisions defined across the 5 UI layers:

| UI Layer Folder Concept | Sibling Skill Packages | How `design-systems-handoff` Connects |
| --- | --- | --- |
| **Layer 1 · `layout/`** | [`grid-spacing-system`](../../grid-spacing-system/SKILL.md), [`visual-hierarchy-system`](../../visual-hierarchy-system/SKILL.md), [`navigation-flows-system`](../../navigation-flows-system/SKILL.md) | Supplies `--space-*`, container max-widths, `--z-*` scales, and landmark/shell layout contracts |
| **Layer 2 · `visual-and-brand/`** | [`color-token-system`](../../color-token-system/SKILL.md), [`typography-system`](../../typography-system/SKILL.md), [`surface-elevation-system`](../../surface-elevation-system/SKILL.md) | Compiles perceptual OKLCH primitive + semantic `--color-*`, fluid `--text-*`, `--radius-*`, and elevation tokens into CSS/TS |
| **Layer 3 · `components-and-states/`** | [`core-ui-primitives`](../../core-ui-primitives/SKILL.md), [`interactive-data-states`](../../interactive-data-states/SKILL.md), [`ui-feedback-system`](../../ui-feedback-system/SKILL.md) | Enforces canonical `.ds-btn` / primitive prop naming, Code Connect files, and mandatory 8-state handoff specs |
| **Layer 4 · `interaction-and-motion/`** | [`transitions-micro-interactions`](../../transitions-micro-interactions/SKILL.md) | Codifies `--duration-*` and `--ease-*` tokens plus mandatory `prefers-reduced-motion` component fallbacks |
| **Layer 5 · `responsiveness-and-accessibility/`** | [`responsive-behavior-system`](../../responsive-behavior-system/SKILL.md), [`accessibility-a11y-system`](../../accessibility-a11y-system/SKILL.md) | Gates every release on WCAG 2.2 AA contrast (`4.5:1` / `3:1`), `--target-comfortable` (`44px`), and keyboard/ARIA specs |
