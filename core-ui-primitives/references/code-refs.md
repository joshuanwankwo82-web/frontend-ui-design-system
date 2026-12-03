# Workspace Code & Directory Reference Map — Core UI Primitives

All architectural rules in [`../SKILL.md`](../SKILL.md) map directly to modular, zero-dependency HTML/CSS/JS implementations and an interactive workbench inside `core-ui-primitives/`.

---

## 1. Package Directory Tree

```text
core-ui-primitives/
├── SKILL.md                                           # Core agentic skill instructions (<500 lines)
├── references/
│   ├── urls.md                                        # 14 live-fetched & dated official/reputable URLs
│   └── code-refs.md                                   # Exact file & line-number map (this file)
├── src/
│   ├── styles/
│   │   ├── tokens/
│   │   │   └── primitive-tokens.css                   # 44px target tokens, >=3:1 borders, status badge trios (Light/Dark/HCM)
│   │   └── components/
│   │       ├── buttons-and-badges.css                 # .btn (44px, aria-pressed, focus-visible) & non-color-only .badge
│   │       ├── form-fields.css                        # Explicit <label>, >=16px zoom-safe inputs & [aria-invalid="true"]
│   │       ├── cards.css                              # Stretched .card__title a::after + :has(:focus-visible) + z-index:2 actions
│   │       ├── dialogs-and-popovers.css               # Native <dialog:modal> overscroll guard + [popover] action menu
│   │       └── data-tables.css                        # Focusable .table-wrap + <caption>, <th scope="col|row"> & tabular-nums
│   └── scripts/
│       └── primitives-enhancements.js                 # Invoker Commands fallback, aria-describedby error helper & menu roving
└── demo/
    └── index.html                                     # Self-contained interactive Core UI Primitives Workbench
```

---

## 2. Granular File & Line-Number Reference Table

| Core Primitive / Concern | File Path | Exact Lines | Implementation Highlights |
| :--- | :--- | :--- | :--- |
| **44px Target, Control Border & Badge Tokens** | [`src/styles/tokens/primitive-tokens.css`](../src/styles/tokens/primitive-tokens.css) | `1–154` | `--target-comfortable: 2.75rem` (`44px`), `--prim-border-control` (`>=3:1`), Light/Dark status trios (`43–72`), and `forced-colors` (`74–80`). |
| **Action/Toggle Buttons & Semantic Badges** | [`src/styles/components/buttons-and-badges.css`](../src/styles/components/buttons-and-badges.css) | `1–110` | `.btn` (`min-block-size: 2.75rem`, `aria-pressed="true"`, `:focus-visible`, `4–59`) and `.badge` + `.badge__dot` (`62–98`). |
| **Labeled Inputs, Mobile Keypads & Error State** | [`src/styles/components/form-fields.css`](../src/styles/components/form-fields.css) | `1–60` | `.field` grid, `1rem` mobile-Safari zoom-safe inputs (`21–32`), `[aria-invalid="true"]` `2px` border (`39–42`), and `.field__error` (`44–56`). |
| **Cards with Stretched Primary Link (`::after`)** | [`src/styles/components/cards.css`](../src/styles/components/cards.css) | `1–75` | `.card` (`14–22`), `.card__title a::after` (`43–49`), `.card:has(.card__title a:focus-visible)` (`56–59`), and raised `.card__actions` (`z-index: 2`, `62–65`). |
| **Native `<dialog>` Modals & `[popover]` Menus** | [`src/styles/components/dialogs-and-popovers.css`](../src/styles/components/dialogs-and-popovers.css) | `1–79` | `.dialog:modal` + `.dialog::backdrop` scroll-chaining lock (`15–24`) and `:popover-open` menu items (`35–75`). |
| **Structured Data Tables & Scroll Wrapper** | [`src/styles/components/data-tables.css`](../src/styles/components/data-tables.css) | `1–62` | Keyboard-focusable `.table-wrap` (`4–14`), `<caption>`, `<th scope="col">`, `<th scope="row">`, and `.numeric` (`tabular-nums`, `54–58`). |
| **Invoker Fallback, Field Validity & Menu Keys** | [`src/scripts/primitives-enhancements.js`](../src/scripts/primitives-enhancements.js) | `8–81` | `wireInvokerCommandsFallback()` (`8–33`), hint-preserving `setFieldValidity()` (`39–55`), and `wirePopoverActionMenu()` (`60–81`). |
| **Interactive Core Primitives Workbench** | [`demo/index.html`](../demo/index.html) | `1–881` | Topbar toggles + `popovertarget` + `commandfor`/`command="show-modal"` (`444–475`), `[popover="auto"]` menu (`478–482`), Stretched Cards + Pin buttons + Badges (`489–570`), Form validation (`573–636`), `<table>` (`639–681`), `<dialog closedby="closerequest">` (`684–710`), and progressive JS wiring (`712–879`). |

---

## Connected Cross-Layer Skill & Artifact References

- **Master 13-Step Pipeline Roadmap:** [`../../FRONTEND_UI_DESIGN_SYSTEM_ROADMAP.md`](../../FRONTEND_UI_DESIGN_SYSTEM_ROADMAP.md) *(Step 7 of 13 · Layer 3 · Components & States)*
- **Upstream Input Package:** [`../../surface-elevation-system/SKILL.md`](../../surface-elevation-system/SKILL.md) · [`../../surface-elevation-system/src/styles/tokens/surface-elevation-tokens.css`](../../surface-elevation-system/src/styles/tokens/surface-elevation-tokens.css) — Step 6 radii, borders, `--z-*` & shadows
- **Next Downstream Package:** [`../../interactive-data-states/SKILL.md`](../../interactive-data-states/SKILL.md) · [`../../interactive-data-states/src/scripts/state-machines.js`](../../interactive-data-states/src/scripts/state-machines.js) — Step 8 8-state interaction & async data lifecycles
- **Layer 6 Token & Handoff Spine:** [`../../design-systems-handoff/SKILL.md`](../../design-systems-handoff/SKILL.md) · [`../../design-systems-handoff/src/generated/tokens.css`](../../design-systems-handoff/src/generated/tokens.css)
