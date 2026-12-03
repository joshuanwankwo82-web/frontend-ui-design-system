# Verified Reference URLs — Responsive Behavior, Container Queries & Touch Targets

> **Verification Policy**: Every URL below was live-fetched via `fetch_page` and verified on `2026-12-01` (`Africa/Lagos`). Prefer **Official** W3C WCAG 2.2, MDN, and Google `web.dev` specifications first, supplemented by **Reputable** front-end engineering and accessibility guides.

---

## 1. Official W3C WCAG 2.2, MDN & Google `web.dev` Specifications

| Topic | Verified URL | Authority | Last Verified | Key Takeaway |
| :--- | :--- | :--- | :--- | :--- |
| **WCAG 2.2 SC 2.5.8 — Target Size (Minimum) (Level AA)** | [https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) | Official (W3C WAI) | `2026-12-01` | Pointer targets must be `>= 24x24` CSS pixels (or satisfy the `24px` circle spacing / inline text exceptions) to prevent accidental mis-taps. |
| **WCAG 2.2 SC 2.5.5 — Target Size (Enhanced) (Level AAA)** | [https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html](https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html) | Official (W3C WAI) | `2026-12-01` | Establishes `>= 44x44` CSS pixels (`2.75rem`) as the ergonomic touch standard for primary interactive controls and coarse touch inputs. |
| **WCAG 2.2 SC 1.4.10 — Reflow (Level AA)** | [https://www.w3.org/WAI/WCAG22/Understanding/reflow.html](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html) | Official (W3C WAI) | `2026-12-01` | Vertical-scrolling content must reflow cleanly at `320` CSS pixels (`1280px` at `400%` zoom) without requiring two-dimensional scrolling. |
| **WCAG 2.2 SC 1.4.4 — Resize Text (Level AA)** | [https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html](https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html) | Official (W3C WAI) | `2026-12-01` | Text must scale up to `200%` without loss of content or functionality—forbidding `user-scalable=no` and pure-`vw` typography (`clamp()` must include a `rem` term). |
| **CSS Container Queries Guide** | [https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Containment/Container_queries](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Containment/Container_queries) | Official (MDN) | `2026-12-01` | `container-type: inline-size` + `@container` queries ancestor slot width rather than the viewport so reusable cards adapt identically in rails or main columns. |
| **Large, Small & Dynamic Viewport Units (`svh`, `dvh`, `lvh`)** | [https://web.dev/blog/viewport-units](https://web.dev/blog/viewport-units) | Official (Google `web.dev`) | `2026-12-01` | Replaces `100vh` (which clips behind mobile browser toolbars) with `svh` (stable hero height) and `dvh` (dynamic full-viewport app shells/drawers). |
| **Using Responsive Images in HTML (`srcset`, `sizes`, `<picture>`)** | [https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Responsive_images](https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Responsive_images) | Official (MDN) | `2026-12-01` | Solves resolution switching (`srcset` + `sizes`) and art direction (`<picture>`) so narrow viewports avoid downloading oversized desktop media. |
| **Optimize Cumulative Layout Shift (`CLS <= 0.1`)** | [https://web.dev/articles/optimize-cls](https://web.dev/articles/optimize-cls) | Official (Google `web.dev`) | `2026-12-01` | Always reserve explicit `width`/`height` attributes or CSS `aspect-ratio` on responsive images, embeds, and late-loaded slots to eliminate layout jumps. |

---

## 2. Reputable Front-End & Accessibility Engineering Guides

| Topic | Verified URL | Authority | Last Verified | Key Takeaway |
| :--- | :--- | :--- | :--- | :--- |
| **Responsive Web Design: A Complete Guide (2026)** | [https://scrimba.com/articles/responsive-web-design-a-complete-guide-2026-2/](https://scrimba.com/articles/responsive-web-design-a-complete-guide-2026-2/) | Reputable (Scrimba — Aug 2026) | `2026-12-01` | Synthesizes `@media` for page shells, `@container` (plus its 4 containment rules: ancestor-only, grid wrapper, no `var()` in query condition, `cqi` units), zoom-safe `clamp()` (`F94`), and `dvh`/`svh`. |
| **Responsive Web Design Best Practices (2026 Checklist)** | [https://mediaplusdigital.com.my/responsive-web-design-best-practices/](https://mediaplusdigital.com.my/responsive-web-design-best-practices/) | Reputable (MediaPlus Digital — May 2026) | `2026-12-01` | Practical checklist covering zoom-permissive viewport meta, content-driven `rem` breakpoints, `repeat(auto-fit, minmax(min(100%, 16rem), 1fr))`, `srcset`/`sizes`, and `24px`/`44px` tap targets. |
| **Responsive Web Design Techniques That Actually Work (2026)** | [https://lovable.dev/guides/responsive-web-design-techniques-that-work](https://lovable.dev/guides/responsive-web-design-techniques-that-work) | Reputable (Lovable Guides) | `2026-12-01` | Covers mobile-first content parity (Google mobile-first indexing), container-aware reusable components, layout stability, and between-breakpoint QA. |
| **Touch Target Glossary & Conformance Comparison** | [https://www.accessibility.com/glossary/touch-target](https://www.accessibility.com/glossary/touch-target) | Reputable (Accessibility.com) | `2026-12-01` | Compares WCAG 2.2 AA (`24x24` CSS px + spacing exceptions), WCAG AAA (`44x44` CSS px), and Android `48x48dp` physical tap-target ergonomics. |
