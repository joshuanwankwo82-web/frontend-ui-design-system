# URL Reference Library — CSS Two-Tier Color Token System

> All 12 URLs fetched and verified live on `2026-12-01`. Never cite unverified or guessed URLs.

| # | Title | URL | Purpose | Accessed | Reliability | Key Takeaway |
|---|---|---|---|---|---|---|
| 1 | MDN — `oklch()` CSS Function | https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/oklch | Perceptually uniform color space syntax | 2026-12-01 | Official (MDN) | `L` (`0`–`1`) tracks human perceived brightness; `C` (`0`–`0.4` = `100%`) controls chroma; Baseline Widely Available |
| 2 | MDN — `color-mix()` CSS Function | https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/color-mix | Runtime CSS color blending & interpolation | 2026-12-01 | Official (MDN) | Use `in oklch` or `in oklab` to avoid muddy grayish mixes produced by `in srgb` |
| 3 | MDN — `light-dark()` CSS Function | https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/light-dark | Compact dual-theme token values | 2026-12-01 | Official (MDN) | Requires `color-scheme: light dark` on `:root`; Baseline Widely Available since May 2024 |
| 4 | MDN — `color-scheme` CSS Property | https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/color-scheme | Native OS/UA chrome & FOUC prevention | 2026-12-01 | Official (MDN) | Themes scrollbars, form controls & canvas; pair with `<meta name="color-scheme">` in `<head>` |
| 5 | MDN — `forced-colors` Media Feature | https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/forced-colors | Windows High Contrast compatibility | 2026-12-01 | Official (MDN) | Forces system colors based on native HTML tags and strips `box-shadow`; keep `1px` borders intact |
| 6 | W3C WCAG 2.2 — SC 1.4.1 Use of Color | https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html | Non-color visual redundancy | 2026-12-01 | Official (W3C) | Never rely on hue alone for errors, status, required fields, or chart series; add icons/labels/shapes |
| 7 | W3C WCAG 2.2 — SC 1.4.11 Non-text Contrast | https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html | UI component & focus contrast | 2026-12-01 | Official (W3C) | Minimum **3:1** unrounded contrast for control boundaries, checkboxes, icons, and focus indicators |
| 8 | DevStudio — Design Tokens in UI Systems (2026) | https://devstudioit.com/en/blog/design-tokens-ui-systems-2026 | Two-tier token architecture | 2026-12-01 | Reputable | Separate raw primitives from semantic intent (`color.text.primary`, `surface.canvas`); keep component tokens minimal |
| 9 | Fora Soft — Accessibility-First UX in 2026: 7-Pillar Playbook | https://www.forasoft.com/blog/article/ai-accessibility-ui-ux-design | System-level WCAG governance & CI | 2026-12-01 | Reputable | 83.9% of home pages fail contrast (WebAIM 2026); audit light/dark/high-contrast at the token layer and fail CI on regressions |
| 10 | Alexander Burgos — Mastering CSS `color-mix()` for Accessible Design Systems | https://alexanderburgos.netlify.app/blog/css-color-mix-accessible-theming | Practical `color-mix()` theming & pitfalls | 2026-12-01 | Reputable | Derive brand-tinted surfaces automatically across themes; avoid `<100%` sum alpha trap; manually verify contrast |
| 11 | DEV / SnappyTools — CSS Color Contrast: WCAG Rules Every Developer Should Know | https://dev.to/snappy_tools/css-color-contrast-the-wcag-rules-every-developer-should-know-4gpo | Developer contrast failure checklist | 2026-12-01 | Reputable | Covers `#767676` fail (~4.1:1), `::placeholder` opacity dilution, link underline contrast, and image scrims |
| 12 | Pixso — 10 Modern Website Color Schemes & Web Color Tools (2026) | https://pixso.net/articles/website-color-schemes/ | Surface distribution & dark-theme layering | 2026-12-01 | Reputable | Avoid pure `#000000` in dark themes — layer dark slates (`#0D0E11`–`#18191E`) so borders and elevation stay legible |

## Recommended Lookup Order

1. **CSS Color 4/5 syntax & system theming:** Rows 1–5 (MDN `oklch`, `color-mix`, `light-dark`, `color-scheme`, `forced-colors`)
2. **Normative accessibility thresholds:** Rows 6–7 (W3C WCAG 2.2 SC 1.4.1 & SC 1.4.11, plus SC 1.4.3 `4.5:1`/`3:1`)
3. **Production token architecture & audit workflows:** Rows 8–12 (DevStudio, Fora Soft, Burgos, SnappyTools, Pixso)
