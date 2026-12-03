# Verified Reference URLs — Accessibility (a11y) & WCAG 2.2 AA Engineering

> **Verification Policy**: Every URL below was live-fetched via `fetch_page` and verified on `2026-12-01` (`Africa/Lagos`). Prefer **Official** W3C Recommendations, WAI-ARIA, and Chrome Developers specifications first, supplemented by **Reputable** 2026 WCAG 2.2 audit and front-end engineering guides.

---

## 1. Official W3C WCAG 2.2, WAI-ARIA & Browser Specifications

| Topic | Verified URL | Authority | Last Verified | Key Takeaway |
| :--- | :--- | :--- | :--- | :--- |
| **Web Content Accessibility Guidelines (WCAG) 2.2** | [https://www.w3.org/TR/WCAG22/](https://www.w3.org/TR/WCAG22/) | Official (W3C Recommendation) | `2026-12-01` | Normative POUR standard (56 cumulative Level A + AA criteria; adds `2.4.11`, `2.5.7`, `2.5.8`, `3.2.6`, `3.3.7`, `3.3.8` and removes obsolete `4.1.1` Parsing). |
| **Chrome Accessibility Coding Guidelines** | [https://developer.chrome.com/docs/modern-web-guidance/guides/accessibility/accessibility](https://developer.chrome.com/docs/modern-web-guidance/guides/accessibility/accessibility) | Official (Chrome for Developers) | `2026-12-01` | Native-first HTML rules covering landmarks, unskipped headings, skip links, accessible naming, keyboard/focus management, `alt` decision matrix, forms, and live regions. |
| **ARIA in HTML (W3C Recommendation, Aug 2026)** | [https://www.w3.org/TR/html-aria/](https://www.w3.org/TR/html-aria/) | Official (W3C Recommendation) | `2026-12-01` | Author conformance rules for allowed/forbidden ARIA roles and `aria-*` attributes on HTML elements—enforcing native HTML semantics over redundant/conflicting ARIA. |
| **WAI-ARIA Authoring Practices Guide (APG)** | [https://www.w3.org/WAI/ARIA/apg/](https://www.w3.org/WAI/ARIA/apg/) | Official (W3C WAI) | `2026-12-01` | Reference keyboard contracts (roving `tabindex`, `Arrow` / `Home` / `End` / `Escape`) and landmark/naming practices for composite widgets (`tablist`, `dialog`, `disclosure`). |
| **WCAG 2.2 SC 2.4.1 — Bypass Blocks (Level A)** | [https://www.w3.org/WAI/WCAG22/Understanding/bypass-blocks.html](https://www.w3.org/WAI/WCAG22/Understanding/bypass-blocks.html) | Official (W3C WAI) | `2026-12-01` | Requires a keyboard-reachable mechanism (`<a href="#main-content" class="skip-link">` + semantic landmarks) to bypass repeated header/nav chrome. |
| **WCAG 2.2 SC 2.4.11 — Focus Not Obscured (Minimum) (AA)** | [https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html) | Official (W3C WAI) | `2026-12-01` | Focused components must never be fully hidden behind sticky headers, sticky footers, or banners (`scroll-padding-block-start` / `scroll-margin-block-start` prevents Failure `F110`). |
| **WCAG 2.2 SC 1.4.3 — Contrast (Minimum) (Level AA)** | [https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) | Official (W3C WAI) | `2026-12-01` | Unrounded relative luminance contrast `>= 4.5:1` for normal text and `>= 3:1` for large text (`>= 18pt / 24px` or `>= 14pt / 18.66px` bold) over actual rendered backdrops. |
| **WCAG 2.2 SC 1.4.11 — Non-text Contrast (Level AA)** | [https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html) | Official (W3C WAI) | `2026-12-01` | Requires `>= 3:1` contrast on active UI control boundaries (input borders), state indicators, focus outlines, and meaningful icons against adjacent colors. |
| **WCAG 2.2 SC 2.5.3 — Label in Name (Level A)** | [https://www.w3.org/WAI/WCAG22/Understanding/label-in-name.html](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name.html) | Official (W3C WAI) | `2026-12-01` | Any control with visible text must include (and ideally start with) that exact visible text inside its programmatic accessible name so voice-control commands succeed. |
| **WCAG 2.2 SC 3.3.8 — Accessible Authentication (Minimum) (AA)** | [https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html](https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html) | Official (W3C WAI) | `2026-12-01` | Authentication must support password managers (`autocomplete`) and clipboard copy-paste without forcing puzzle/transcription cognitive tests. |

---

## 2. Reputable WCAG 2.2 Audit & Front-End Engineering Guides

| Topic | Verified URL | Authority | Last Verified | Key Takeaway |
| :--- | :--- | :--- | :--- | :--- |
| **WCAG 2.2 Accessibility Audit Checklist 2026** | [https://www.digitalapplied.com/blog/wcag-2-2-accessibility-audit-checklist-2026-reference](https://www.digitalapplied.com/blog/wcag-2-2-accessibility-audit-checklist-2026-reference) | Reputable (Digital Applied — May 2026) | `2026-12-01` | Maps all 24 Level AA criteria, highlights the `~57%` automated-scanner ceiling (Deque/WebAIM Million 2026), and details the 5 new Level AA WCAG 2.2 rules. |
| **Accessibility Best Practices (2026): Practical WCAG 2.2 Guide** | [https://xcodx.io/blog/best-practices/accessibility-best-practices](https://xcodx.io/blog/best-practices/accessibility-best-practices) | Reputable (XCODX — Jul 2026) | `2026-12-01` | Code-first patterns for native HTML over ARIA, `alt` vs `alt=""`, `:focus-visible`, `4.5:1`/`3:1` contrast, non-color error states, skip links, and modal focus return. |
| **WCAG: A Practical 2026 Shift-Left Engineering Guide** | [https://houseofangular.io/blog/web-content-accessibility-guidelines-wcag-a-practical-2026-guide/](https://houseofangular.io/blog/web-content-accessibility-guidelines-wcag-a-practical-2026-guide/) | Reputable (House of Angular — 2026) | `2026-12-01` | Shift-left CI/PR workflows, ADA Title II & European Accessibility Act alignment, and combining automated checks with manual keyboard/AT verification. |
