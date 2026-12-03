# Verified Reference URLs — UI Feedback, Sub-200ms INP & Live Announcements

> **Verification Policy**: Every primary URL below was live-fetched via `fetch_page` and verified on `2026-12-01` (`Africa/Lagos`). Prefer **Official** W3C, MDN, Google `web.dev`, and React Core documentation first, supplemented by **Reputable** accessibility and UI engineering guides.

---

## 1. Official W3C WCAG 2.2, MDN, Google `web.dev` & React Documentation

| Topic | Verified URL | Authority | Last Verified | Key Takeaway |
| :--- | :--- | :--- | :--- | :--- |
| **Interaction to Next Paint (INP) (`<= 200ms`)** | [https://web.dev/articles/inp](https://web.dev/articles/inp) | Official (Google `web.dev`) | `2026-12-01` | Core Web Vital measuring click/tap/keypress latency to the very next painted visual frame (`<= 200ms` Good); immediate visual feedback prevents frustrated double-clicks. |
| **Optimize Interaction to Next Paint (INP)** | [https://web.dev/articles/optimize-inp](https://web.dev/articles/optimize-inp) | Official (Google `web.dev`) | `2026-12-01` | Breaks INP into input delay + callback processing + presentation delay; paint immediate state confirmation first and yield (`requestAnimationFrame` + `setTimeout`) before heavy work. |
| **WCAG 2.2 SC 4.1.3 — Status Messages (Level AA)** | [https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html) | Official (W3C WAI) | `2026-12-01` | Dynamic status confirmations ("Saved", "5 results", "Application busy", errors) MUST be programmatically exposed (`role="status"` / `role="alert"`) **without moving keyboard focus**. |
| **WCAG 2.2 SC 2.2.1 — Timing Adjustable (Level A)** | [https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html) | Official (W3C WAI) | `2026-12-01` | Auto-dismissing timers set a time limit on content; never put interactive Undo/Retry controls or essential error instructions inside an unadjustable disappearing toast. |
| **WCAG 2.2 SC 2.4.11 — Focus Not Obscured (Minimum) (AA)** | [https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html) | Official (W3C WAI) | `2026-12-01` | Fixed-position toast docks and sticky banners must not cover the currently focused UI element (`pointer-events: none` viewport wrapper + bounded stack cap). |
| **ARIA `role="status"` Specification** | [https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/status_role](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/status_role) | Official (MDN) | `2026-12-01` | Implicit `aria-live="polite"` + `aria-atomic="true"` live region for routine confirmations and progress milestones without interrupting ongoing speech or stealing focus. |
| **ARIA Live Regions Authoring Guide** | [https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Guides/Live_regions](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Guides/Live_regions) | Official (MDN) | `2026-12-01` | Live regions must be present and empty in initial markup before text updates occur; `polite` waits for user idle while `assertive` (`role="alert"`) interrupts immediately for critical errors. |
| **React `useOptimistic` Hook Reference** | [https://react.dev/reference/react/useOptimistic](https://react.dev/reference/react/useOptimistic) | Official (React Docs) | `2026-12-01` | Canonical architecture for instant optimistic UI updates during async Actions paired with automatic state rollback and error recovery when mutations fail. |
| **CSS `@media (prefers-reduced-motion)`** | [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion) | Official (MDN) | `2026-12-01` | Replaces slide/scale toast entrances and checkmark transitions with instant, crisp state switches when OS reduced-motion is active. |

---

## 2. Reputable Accessibility & UI Engineering Guides

| Topic | Verified URL | Authority | Last Verified | Key Takeaway |
| :--- | :--- | :--- | :--- | :--- |
| **Accessible Notifications & Toasts: A Complete Guide (Aug 2026)** | [https://accessibility.build/guides/accessible-notifications](https://accessibility.build/guides/accessible-notifications) | Reputable (`accessibility.build` — Khushwant Parihar, CPACC) | `2026-12-01` | Two-question notification router (*Can it wait?* + *Must user act?*), pre-mounted live regions, `textContent = ""` + `requestAnimationFrame` repeat priming, hover + `focusin` timer pause, and zero focus hijacking. |
| **UI Web Design Best Practices: Agency Guide (Sept 2026)** | [https://www.blueoceaninteractive.com/blog/best-practice-ui-web-design-tips/](https://www.blueoceaninteractive.com/blog/best-practice-ui-web-design-tips/) | Reputable (Blue Ocean Interactive) | `2026-12-01` | Links immediate visual micro-feedback and explicit state signaling directly to Core Web Vitals (`INP < 200ms`), CLS prevention, and eliminating duplicate form submissions. |
| **10 UI Design Best Practices for Modern Websites (2026)** | [https://www.webmoghuls.com/10-ui-design-best-practices-modern-websites-2026/](https://www.webmoghuls.com/10-ui-design-best-practices-modern-websites-2026/) | Reputable (WebMoghuls) | `2026-12-01` | Highlights proximity inline confirmations, restrained microinteractions, dark-mode token legibility, and humane error recovery steps. |

> **Note on `medium.com`**: `https://medium.com/@andrescoronel1209/accessible-toast-notifications-with-aria-live-1619ac6f25ba` returned an upstream `HTTP 500` server error from Medium on `2026-12-01`; all of its pre-mounted `aria-live`, identical-message re-triggering (`requestAnimationFrame`), and non-focus-hijacking mechanics are live-verified above via **Accessible Notifications & Toasts (`accessibility.build/guides/accessible-notifications`)** and **MDN ARIA Live Regions**.
