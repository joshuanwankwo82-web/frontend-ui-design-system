# Code Reference Index — Navigation & Flows System

> Real, verified reference modules located under `navigation-flows-system/src/` and `navigation-flows-system/demo/index.html`. Adapt paths and module bindings when integrating into React, Next.js, Vue, Svelte, or Astro projects.

```text
navigation-flows-system/
├── SKILL.md
├── references/
│   ├── urls.md
│   └── code-refs.md
├── src/
│   ├── styles/
│   │   ├── tokens.css                  # L1–L147  | Geometry, 44px targets, z-layers, state colors
│   │   └── components/
│   │       ├── skip-link.css           # L1–L32  | WCAG 2.4.1 bypass link
│   │       ├── global-nav.css          # L1–L102  | Primary masthead + mobile disclosure drawer
│   │       ├── local-sidebar.css       # L1–L60  | Section-scoped sidebar rail
│   │       ├── breadcrumb.css          # L1–L52  | Ordered trail + CSS-only "/" divider
│   │       ├── tabs.css                # L1–L51  | In-context tablist & focus-visible bar
│   │       └── stepper-flow.css        # L1–L59  | Multi-step flow + CLS-safe route viewport
│   └── scripts/
│       ├── roving-tabs.js              # L1–L54  | WAI-ARIA APG roving tabindex & arrow keys
│       ├── disclosure-nav.js           # L1–L37  | Mobile/dropdown disclosure + Escape close
│       └── route-transitions.js        # L1–L47  | History API + progressive View Transitions
└── demo/
    └── index.html                      # L1–L1059 | Self-contained live app shell (Patterns A–E)
```

## Stylesheets

| # | File | Lines | Key Selectors | Reuse Mode |
|---|---|---|---|---|
| 1 | [`../src/styles/tokens.css`](../src/styles/tokens.css) | `L1–L147` | `:root` (`--nav-height`, `--target-min`, `--z-*`) | **REUSE AS-IS** |
| 2 | [`../src/styles/components/skip-link.css`](../src/styles/components/skip-link.css) | `L1–L32` | `.skip-link`, `.skip-link:focus-visible` | **REUSE AS-IS** |
| 3 | [`../src/styles/components/global-nav.css`](../src/styles/components/global-nav.css) | `L1–L102` | `.global-nav`, `.global-nav__link[aria-current="page"]`, `.mobile-menu-toggle` | **ADAPT** breakpoint |
| 4 | [`../src/styles/components/local-sidebar.css`](../src/styles/components/local-sidebar.css) | `L1–L60` | `.local-nav`, `.local-nav__link[aria-current="page"]` | **ADAPT** |
| 5 | [`../src/styles/components/breadcrumb.css`](../src/styles/components/breadcrumb.css) | `L1–L52` | `.breadcrumb__list`, `.breadcrumb__item + .breadcrumb__item::before` | **REUSE AS-IS** |
| 6 | [`../src/styles/components/tabs.css`](../src/styles/components/tabs.css) | `L1–L51` | `.tabs`, `.tabs [role="tab"][aria-selected="true"]` | **REUSE AS-IS** |
| 7 | [`../src/styles/components/stepper-flow.css`](../src/styles/components/stepper-flow.css) | `L1–L59` | `.stepper__item[aria-current="step"]`, `.route-viewport` | **ADAPT** |

```css
/* Excerpt: src/styles/components/breadcrumb.css (L19–L39) — REUSE AS-IS */
.breadcrumb__item + .breadcrumb__item::before {
  content: "/";
  margin-inline-end: 0.5rem;
  color: var(--ink-separator);
}

.breadcrumb__item [aria-current="page"] {
  font-weight: 600;
  color: var(--ink-primary);
  text-decoration: none;
  pointer-events: none;
}
```

## Behavioral Controllers (Vanilla ESM — Pattern Reference for Frameworks)

| # | File | Lines | Exported Symbol | Reuse Mode |
|---|---|---|---|---|
| 8 | [`../src/scripts/roving-tabs.js`](../src/scripts/roving-tabs.js) | `L1–L54` | `initTabs(tablistEl, { syncHash })` | **REUSE AS-IS** (or port to hook) |
| 9 | [`../src/scripts/disclosure-nav.js`](../src/scripts/disclosure-nav.js) | `L1–L37` | `initDisclosureNav(navEl)` | **REUSE AS-IS** (or port to hook) |
| 10 | [`../src/scripts/route-transitions.js`](../src/scripts/route-transitions.js) | `L1–L47` | `createRouter({ onRender, defaultPath })` | **ADAPT** to app router |
| 11 | [`../demo/index.html`](../demo/index.html) | `L1–L1059` | Full integrated demo | **REFERENCE** |

```js
// Excerpt: src/scripts/roving-tabs.js (L34–L52) — Roving Arrow/Home/End navigation
tablistEl.addEventListener('keydown', (event) => {
  const currentIndex = tabs.indexOf(document.activeElement);
  if (currentIndex === -1) return;

  const isVertical = tablistEl.getAttribute('aria-orientation') === 'vertical';
  const prevKey = isVertical ? 'ArrowUp' : 'ArrowLeft';
  const nextKey = isVertical ? 'ArrowDown' : 'ArrowRight';
  let targetIndex = null;

  if (event.key === nextKey) targetIndex = (currentIndex + 1) % tabs.length;
  else if (event.key === prevKey) targetIndex = (currentIndex - 1 + tabs.length) % tabs.length;
  else if (event.key === 'Home') targetIndex = 0;
  else if (event.key === 'End') targetIndex = tabs.length - 1;

  if (targetIndex !== null) {
    event.preventDefault();
    activateTab(tabs[targetIndex], { moveFocus: true });
  }
});
```

---

## Connected Cross-Layer Skill & Artifact References

- **Master 13-Step Pipeline Roadmap:** [`../../FRONTEND_UI_DESIGN_SYSTEM_ROADMAP.md`](../../FRONTEND_UI_DESIGN_SYSTEM_ROADMAP.md) *(Step 3 of 13 · Layer 1 · Layout)*
- **Upstream Input Package:** [`../../visual-hierarchy-system/SKILL.md`](../../visual-hierarchy-system/SKILL.md) · [`../../visual-hierarchy-system/src/styles/base.css`](../../visual-hierarchy-system/src/styles/base.css) — Step 2 semantic heading & DOM reading order
- **Next Downstream Package:** [`../../color-token-system/SKILL.md`](../../color-token-system/SKILL.md) · [`../../color-token-system/src/styles/tokens/semantic.css`](../../color-token-system/src/styles/tokens/semantic.css) — Step 4 Light/Dark surface & active-state tokens
- **Layer 6 Token & Handoff Spine:** [`../../design-systems-handoff/SKILL.md`](../../design-systems-handoff/SKILL.md) · [`../../design-systems-handoff/src/generated/tokens.css`](../../design-systems-handoff/src/generated/tokens.css)
