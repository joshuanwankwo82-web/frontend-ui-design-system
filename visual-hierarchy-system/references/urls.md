# URL Reference Library — CSS Visual Hierarchy System

> Verified 2026-12-01. Fetch each URL before relying on it. Never invent a URL.

| # | Title | URL | Purpose | Accessed | Reliability | Notes |
|---|---|---|---|---|---|---|
| 1 | MDN — `font-size` Property | https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-size | Relative units (`rem`); why `px` fails accessibility | 2026-12-01 | Official | Baseline since Jul 2015 |
| 2 | MDN — `line-height` Property | https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/line-height | Unitless preference; min 1.5 for body (WCAG) | 2026-12-01 | Official | Baseline since Jul 2015 |
| 3 | MDN — `font-weight` Property | https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-weight | Numeric weights, variable fonts, fallback algorithm | 2026-12-01 | Official | Baseline since Jul 2015 |
| 4 | W3C — WCAG 2.2 SC 1.4.3 Contrast (Minimum) | https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html | 4.5:1 normal / 3:1 large text (AA thresholds) | 2026-12-01 | Official (W3C) | Do not round ratios |
| 5 | web.dev — Typography (Responsive Design) | https://web.dev/learn/design/typography | Text size, `clamp()`, line length/height, variable fonts | 2026-12-01 | Official (Google) | Best tutorial; interactive demos |
| 6 | The Crit — CSS Typography Best Practices (2026) | https://thecrit.co/resources/css-typography-best-practices | Role-based tokens, bounded `clamp()`, 60–70ch, font loading | 2026-12-01 | Reputable | Updated Sep 2026; practical setup |
| 7 | SubUX — Typography Hierarchy Guidelines | https://subux.pro/guides/article/typography-hierarchy | Semantic heading order, scale ratios, WCAG thresholds | 2026-12-01 | Reputable | Aug 2025; critical/recommended ratings |
| 8 | Boundev — Web Layout Best Practices (2026) | https://www.boundev.ai/blog/web-layout-best-practices-guide | Headline scale, CTA contrast, whitespace, F/Z patterns | 2026-12-01 | Reputable | Conversion-focused; 2026 guide |
| 9 | FiveCube — Visual Hierarchy Principles (2026) | https://fivecube.agency/blog/visual-hierarchy-in-design | Size/contrast/proximity/whitespace, focal point, disclosure | 2026-12-01 | Reputable | 8 elements + 7 best practices |
| 10 | CSS-Tricks — Design Principles for Developers | https://css-tricks.com/design-principles-for-developers-processes-and-css-tips-for-better-web-design/ | Repetition, hierarchy, unitless `line-height`, contrast inspection | 2026-12-01 | Reputable | Developer-oriented CSS habits |

## How to use this library

1. Start with MDN + W3C (rows 1–4) for authoritative syntax and thresholds.
2. Use web.dev (row 5) when you need a tutorial walkthrough.
3. Use The Crit (row 6) for a modern role-based token setup.
4. Use SubUX / Boundev / FiveCube (rows 7–9) for hierarchy strategy and conversion patterns.
5. Use CSS-Tricks (row 10) as a quick practical reference.
