# Verified Reference URLs — Design Systems & Handoff (`2026-12-01`)

Every URL below was live-fetched via `fetch_page` and verified on `2026-12-01`.

## Official Specifications & Standards

1. **W3C Design Tokens Format Module `2025.10` (First Stable Final Community Group Report)**
   - Stable URL: https://www.designtokens.org/TR/2025.10/format/
   - Editors' Preview Draft URL: https://www.designtokens.org/tr/drafts/format/ *(carries an editors'-draft stability warning pointing implementers to `TR/2025.10/format/`)*
   - Status: Verified (`2026-12-01`)
   - Key takeaway: Normative JSON grammar for `$value`, inherited `$type`, `$description`, `$deprecated`, `$extensions`, curly-brace aliases (`{group.token}`), singular types (`color`, `dimension`, `fontFamily`, `fontWeight`, `duration`, `cubicBezier`, `number`), and composite types (`typography`, `shadow`, `border`, `strokeStyle`, `transition`, `gradient`).

2. **W3C Design Tokens Resolver Module `2025.10`**
   - URL: https://www.designtokens.org/TR/2025.10/resolver/
   - Status: Verified (`2026-12-01`)
   - Key takeaway: Standardizes `.resolver.json` manifests (`sets`, `modifiers`, `resolutionOrder`) so orthogonal axes like `theme` (`light`/`dark`), `density`, and `contrast` compose cleanly without combinatorial mode explosion.

3. **MDN Web Docs — Using CSS Custom Properties (Variables)**
   - URL: https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascading_variables/Using_custom_properties
   - Status: Verified (`2026-12-01`)
   - Key takeaway: `:root` vs selector-scoped (`[data-theme="dark"]`, `.ds-btn`) `--*` custom properties, `var()` fallback resolution, `@property` syntax registration, and reminder that `var()` cannot be evaluated inside `@media` or `@container` query conditions.

4. **Semantic Versioning 2.0.0 (`SemVer`)**
   - URL: https://semver.org/
   - Status: Verified (`2026-12-01`)
   - Key takeaway: `MAJOR.MINOR.PATCH` contract governing breaking token/prop removals (`MAJOR`), additive tokens/variants and `$deprecated` notices (`MINOR`), and backwards-compatible contrast or bug fixes (`PATCH`).

## Official Tooling, Handoff & AI Agent Integration Docs

5. **Style Dictionary — Design Tokens Community Group (DTCG) Support**
   - URL: https://styledictionary.com/info/dtcg/
   - Status: Verified (`2026-12-01`)
   - Key takeaway: First-class compilation of DTCG `$value`/`$type`/`$description` token files into CSS custom properties, JavaScript/TypeScript modules, iOS Swift, and Android Compose artifacts.

6. **Figma Developer Docs — Code Connect**
   - URL: https://developers.figma.com/docs/code-connect/
   - Status: Verified (`2026-12-01`)
   - Key takeaway: `*.figma.ts` Code Connect files map Figma component instances (`getEnum`, `getBoolean`, `getString`) directly to real production component imports and props in Dev Mode and AI context feeds.

7. **Figma Developer Docs — Figma MCP Server**
   - URL: https://developers.figma.com/docs/figma-mcp-server/
   - Status: Verified (`2026-12-01`)
   - Key takeaway: Exposes Figma variables, component properties, layout hierarchy, and Code Connect mappings directly to AI coding agents so generated UI reuses system tokens and primitives instead of raw CSS guesses.

8. **Storybook Documentation — Autodocs (`tags: ['autodocs']`)**
   - URL: https://storybook.js.org/docs/writing-docs/autodocs
   - Status: Verified (`2026-12-01`)
   - Key takeaway: Generates living prop tables, interactive controls, and multi-state examples directly from CSF3 stories and component TypeScript interfaces.

## Industry Figma-to-Code Token Pipeline Guides

9. **Supernova — Understanding the Differences Between Figma Variables and Design Tokens**
   - URL: https://www.supernova.io/blog/understanding-the-differences-between-figma-variables-and-design-tokens
   - Status: Verified (`2026-12-01`)
   - Key takeaway: Distinguishes platform-agnostic DTCG tokens from Figma Variables; documents exact Figma ↔ DTCG `2025.10` boundaries (`dimension` imports in `px` only, `fontFamily` single string, composite tokens like `typography`/`shadow`/`border`/`transition` have no Figma Variable type and live in DTCG JSON + Figma Styles).

10. **Eleken — Design Tokens: Figma to Code Without Losing Consistency**
    - URL: https://www.eleken.co/blog-posts/design-tokens-figma-to-code
    - Status: Verified (`2026-12-01`)
    - Key takeaway: End-to-end 3-tier token pipeline (`Primitive -> Semantic -> Component`), warning against color-only tokenization, requiring all 8 interactive component states (`default`, `hover`, `focus`, `active`, `disabled`, `loading`, `error`, `success`), and pairing Figma MCP with Storybook in CI.
