# URL Reference Library — Navigation & Flows System

> All 12 URLs fetched and verified live on `2026-12-01`. Never invent or guess unverified URLs.

| # | Title | URL | Purpose | Accessed | Reliability | Key Takeaway |
|---|---|---|---|---|---|---|
| 1 | W3C WAI-ARIA APG — Breadcrumb Example | https://www.w3.org/WAI/ARIA/apg/patterns/breadcrumb/examples/breadcrumb/ | Canonical breadcrumb landmark & list structure | 2026-12-01 | Official (W3C) | `<nav aria-label="Breadcrumb">` + `<ol>` + CSS-only separators + `aria-current="page"` on final link |
| 2 | W3C WAI-ARIA APG — Tabs Pattern | https://www.w3.org/WAI/ARIA/apg/patterns/tabs/ | Normative ARIA tab widget & keyboard contract | 2026-12-01 | Official (W3C) | Single `Tab` stop via roving `tabindex`; `ArrowLeft`/`Right`/`Home`/`End`; auto-activate only when preloaded |
| 3 | W3C WAI-ARIA APG — Disclosure Navigation Menu | https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/examples/disclosure-navigation/ | Accessible dropdown & mobile navigation menus | 2026-12-01 | Official (W3C) | Do NOT use `role="menu"` for site nav links; use `<button aria-expanded>` + `Escape` close (WCAG 1.4.13) |
| 4 | W3C WCAG 2.2 — SC 2.4.1 Bypass Blocks | https://www.w3.org/WAI/WCAG22/Understanding/bypass-blocks.html | Keyboard bypass of repeated header/sidebar menus | 2026-12-01 | Official (W3C) | Provide a focusable "Skip to main content" link at top of page + proper landmarks |
| 5 | MDN — `<nav>`: Navigation Section Element | https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/nav | Semantic HTML navigation landmarks | 2026-12-01 | Official (MDN) | Reserve `<nav>` for major link blocks; label multiple `<nav>` elements uniquely |
| 6 | MDN — `aria-current` Attribute | https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-current | Active route & active step state semantics | 2026-12-01 | Official (MDN) | Use `"page"` for nav/breadcrumbs, `"step"` for wizards; never use in place of `aria-selected` on `role="tab"` |
| 7 | MDN — History API | https://developer.mozilla.org/en-US/docs/Web/API/History_API | Session history stack management | 2026-12-01 | Official (MDN) | Synchronize `pushState`, `replaceState`, and `popstate` for deterministic Back/Forward |
| 8 | MDN — View Transition API | https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API | Smooth SPA & MPA state transitions | 2026-12-01 | Official (MDN) | Avoids concurrent old/new DOM accessibility bugs; pair with `prefers-reduced-motion` |
| 9 | Baymard Institute — Homepage & Navigation UX Best Practices (2026) | https://baymard.com/research-articles/ecommerce-navigation-best-practice | Large-scale empirical navigation UX benchmark | 2026-12-01 | Reputable (Research) | 180+ site study: expose top categories at first level on mobile; highlight active user scope |
| 10 | FZP Digital — Website Navigation Best Practices (2026) | https://fzpdigital.com/a-practical-guide-to-website-navigation-best-practices/ | Navigation architecture & cognitive load | 2026-12-01 | Reputable | Global vs. local vs. contextual vs. utility nav; 5–7 item working-memory rule; serial position effect |
| 11 | Bruce & Eddy — 9 Best Practices for Website Navigation (2026) | https://www.bruceandeddy.com/best-practices-for-website-navigation/ | Practical wayfinding & mobile ergonomics | 2026-12-01 | Reputable | User-centric labels over jargon, linear breadcrumb hierarchy, mobile-first touch targets |
| 12 | Sunbytes — 9 Front-End Web Development Best Practices (2026) | https://sunbytes.io/blog/software-development/front-end-web-development-best-practices/ | Semantic HTML landmarks, speed & scalability | 2026-12-01 | Reputable | Connects `<header>`, `<nav>`, `<main>` semantics with mobile-first UX, SEO crawlability, and Core Web Vitals |

## Recommended Lookup Order

1. **ARIA & keyboard contracts:** Rows 1–4 (W3C APG & WCAG 2.2)
2. **HTML elements & browser APIs:** Rows 5–8 (MDN `<nav>`, `aria-current`, History API, View Transition API)
3. **Information architecture & UX benchmarks:** Rows 9–12 (Baymard, FZP Digital, Bruce & Eddy, Sunbytes)
