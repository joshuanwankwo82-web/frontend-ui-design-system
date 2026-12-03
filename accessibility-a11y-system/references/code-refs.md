# Workspace Code & Directory Reference Map — Accessibility (a11y) System

All rules in [`../SKILL.md`](../SKILL.md) map directly to modular, zero-dependency CSS/JS files and a self-contained interactive lab inside `accessibility-a11y-system/`.

---

## 1. Package Directory Tree

```text
accessibility-a11y-system/
├── SKILL.md                                           # Core agentic skill instructions (<500 lines)
├── references/
│   ├── urls.md                                        # 13 live-fetched & dated official/reputable URLs
│   └── code-refs.md                                   # Exact file & line-number map (this file)
├── src/
│   ├── styles/
│   │   ├── tokens/
│   │   │   └── a11y-tokens.css                        # Verified >=4.5:1 text & >=3:1 control border tokens + forced-colors + .sr-only
│   │   └── components/
│   │       ├── landmarks-and-focus.css                # .skip-link, sticky header + WCAG 2.4.11 scroll-padding/margin & dual :focus-visible
│   │       └── accessible-forms-and-tabs.css          # Explicit labels, 3:1 inputs, non-color [aria-invalid] errors & roving .tablist
│   └── scripts/
│       └── a11y-controllers.js                        # wcagContrastRatio(), wireRovingTablist() & shift-left auditDomA11y()
└── demo/
    └── index.html                                     # Self-contained offline WCAG 2.2 AA Keyboard, Semantics & Contrast Lab
```

---

## 2. Granular File & Line-Number Reference Table

| Architectural Concern | File Path | Exact Lines | Implementation Highlights |
| :--- | :--- | :--- | :--- |
| **WCAG 2.2 AA Contrast Tokens, `forced-colors` & `.sr-only`** | [`src/styles/tokens/a11y-tokens.css`](../src/styles/tokens/a11y-tokens.css) | `1–166` | `17.85:1` / `7.58:1` text tokens (`19–20`), `4.76:1` `--border-control` vs decorative `#cbd5e1` (`23–24`), Dark tokens (`42–67`), `@media (forced-colors: active)` (`70–75`), and `.sr-only` (`77–87`). |
| **Skip Link, Sticky Clearance & Dual-Ring `:focus-visible`** | [`src/styles/components/landmarks-and-focus.css`](../src/styles/components/landmarks-and-focus.css) | `1–96` | `scroll-padding-block-start` + `scroll-margin-block-start` (`5–12`), dual-ring `:focus-visible` (`15–19`), `main[tabindex="-1"]:focus` (`22–25`), and `.skip-link` (`28–48`). |
| **Accessible Forms, Non-Color Errors & Roving Tablist CSS** | [`src/styles/components/accessible-forms-and-tabs.css`](../src/styles/components/accessible-forms-and-tabs.css) | `1–121` | `3:1+` `<input>` border (`20–29`), non-color `[aria-invalid="true"]` + `.field__error` (`38–52`), `44px` buttons (`54–78`), and `.tablist` (`89–117`). |
| **W3C Luminance Math, Roving Tabindex & Shift-Left DOM Auditor** | [`src/scripts/a11y-controllers.js`](../src/scripts/a11y-controllers.js) | `1–116` | Unrounded `relativeLuminance()` + `wcagContrastRatio()` (`14–37`), `wireRovingTablist()` (`43–77`), and `auditDomA11y()` checking landmarks, heading skips, positive `tabindex`, and `2.5.3` Label-in-Name (`84–115`). |
| **Interactive WCAG 2.2 AA Engineering Lab** | [`demo/index.html`](../demo/index.html) | `1–734` | Live skip-link + sticky landmarks (`361–374`), active-focus role/name readout (`377–387`, `568–582`), accessible form with `aria-describedby` hint+error chaining & paste-permissive auth (`390–448`, `585–621`), roving tablist + modal `<dialog>` focus return (`450–489`, `624–668`), and live W3C Contrast Calculator (`492–540`, `671–723`). |

---

## Connected Cross-Layer Skill & Artifact References

- **Master 13-Step Pipeline Roadmap:** [`../../FRONTEND_UI_DESIGN_SYSTEM_ROADMAP.md`](../../FRONTEND_UI_DESIGN_SYSTEM_ROADMAP.md) *(Step 12 of 13 · Layer 5 · Responsiveness & A11y)*
- **Upstream Input Package:** [`../../responsive-behavior-system/SKILL.md`](../../responsive-behavior-system/SKILL.md) · [`../../responsive-behavior-system/src/scripts/responsive-inspector.js`](../../responsive-behavior-system/src/scripts/responsive-inspector.js) — Step 11 `320px` reflow & `>= 44px` target audit
- **Next Downstream Package:** [`../../design-systems-handoff/SKILL.md`](../../design-systems-handoff/SKILL.md) · [`../../design-systems-handoff/scripts/compile-tokens.mjs`](../../design-systems-handoff/scripts/compile-tokens.mjs) — Step 13 DTCG compiler, Code Connect & SemVer gate
- **Layer 6 Token & Handoff Spine:** [`../../design-systems-handoff/SKILL.md`](../../design-systems-handoff/SKILL.md) · [`../../design-systems-handoff/src/generated/tokens.css`](../../design-systems-handoff/src/generated/tokens.css)
