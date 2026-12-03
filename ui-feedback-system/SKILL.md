---
name: ui-feedback-system
description: Architects immediate, accessible UI action feedback—<=100ms input acknowledgment (sub-200ms INP), width-locked inline "Saved" confirmations, optimistic UI toggles with explicit rollback alerts, non-blocking toast viewports vs. persistent Undo banners, and pre-mounted ARIA live announcers (WCAG 4.1.3 & 2.2.1). Use when building save/copy buttons, optimistic mutations, toast notifications, undo banners, or screen-reader status announcements. Triggers on: "UI feedback", "optimistic UI", "toast notification", "undo banner", "inline saved state", "aria-live announcer", "INP feedback". Do not use for passive skeleton/empty/disabled control states (see interactive-data-states) or compositor drawer keyframes (see transitions-micro-interactions).
license: MIT
compatibility: Modern browsers supporting CSS @layer, WAI-ARIA live regions (role="status", role="alert"), prefers-reduced-motion, and deterministic state rollback controllers.
metadata:
  version: "2.0.0"
  author: "Senior Frontend Engineering"
  tags: [ui-feedback, optimistic-ui, toasts, aria-live, inp-performance, undo-patterns, a11y]
  updated: "2026-12-03"
---

# UI Feedback, Sub-200ms INP & Live-Region System

**Feedback** is the immediate visual, tactile, and programmatic confirmation that an action was registered, is processing, or completed. Engineered around **response speed (`< 200ms` INP), zero-CLS layout stability, and non-intrusive accessibility**, a resilient feedback system eliminates user hesitation, prevents frustrated double-clicks, and keeps screen-reader and keyboard users informed without hijacking their focus.

---

## When to Apply This Skill

- Building **inline action confirmations** (*Save → ✓ Saved*, *Copy → Copied*, inline field validation) right on or beside the triggering control.
- Implementing **optimistic UI toggles or mutations** (stars, bookmarks, likes, archive actions, list reorders) that update in the very next frame and roll back cleanly on API failure.
- Choosing between **inline confirmation**, **auto-dismissing confirmation toasts**, **persistent actionable banners** (*Undo* / *Retry*), and **modal alert dialogs**.
- Wiring **WCAG 2.2 AA screen-reader status announcements** (`role="status"` / `aria-live="polite"` vs. `role="alert"` / `aria-live="assertive"`) that work across NVDA, JAWS, and VoiceOver—including repeated identical clicks.

---

## Architectural Decision Matrix: The Two-Question Notification Router

Before reaching for a floating toast, ask two engineering questions ([Accessibility.build Notifications Guide](https://accessibility.build/guides/accessible-notifications), [WCAG 4.1.3](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html), [WCAG 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html)):

| 1. Was the trigger right under the pointer/focus? | 2. Must the user read an error or click an action (*Undo* / *Retry*)? | Correct UI Surface | ARIA Channel | Timer Policy |
| :--- | :--- | :--- | :--- | :--- |
| **Yes** (single control state change) | **No** (routine success: *Saved*, *Copied*) | **Inline Confirmation** directly on the trigger (`min-inline-size` locked) | Pre-mounted `role="status"` (`polite`) | Revert visual label to idle after `1.6s–2.0s`; **zero focus change** |
| **No** (background job / cross-view event) | **No** (fire-and-forget confirmation: *CSV export queued*) | **Confirmation Toast** in corner `.toast-viewport` (`max 3` stacked) | Pre-mounted `role="status"` (`polite`) | Auto-dismiss `>= 4.5s`, **paused on `mouseenter` + `focusin`**, `Esc` closes |
| **Either** | **Yes — Routine recovery** (*Archived — Undo*) | **Persistent Inline / Top Banner** in normal keyboard tab order | Pre-mounted `role="status"` (`polite`) | **No auto-dismiss timer** (avoids WCAG 2.2.1 Timing Adjustable trap) |
| **Either** | **Yes — Failure / Rollback** (*Save failed — Retry*) | **Persistent Error Banner** + field/control rollback indicator | Pre-mounted `role="alert"` (`assertive`) | **No auto-dismiss timer**; stays visible until resolved or dismissed |

---

## Core Engineering Pillars

### 1. Sub-200ms Response Discipline & Optimistic UI (`INP <= 200ms`)
- **Acknowledge within one frame**: Core Web Vitals **Interaction to Next Paint (INP)** requires the next visual frame after a click, tap, or keypress to paint in **`<= 200ms`** ([web.dev/inp](https://web.dev/articles/inp)). Apply `90–120ms` CSS `:active` press states (`transform: scale(0.98)`) and update `data-state` / `aria-pressed` **before** awaiting network I/O or heavy serialization ([`src/scripts/feedback-announcer.js`](./src/scripts/feedback-announcer.js) lines `22–30`).
- **Optimistic UI requires deterministic rollback**: Snapshot previous state before applying an optimistic mutation. If the async request rejects, immediately restore the snapshot, reveal a persistent error/retry banner, and announce the rollback via `role="alert"` ([`src/scripts/feedback-announcer.js`](./src/scripts/feedback-announcer.js) lines `36–61`; [React `useOptimistic`](https://react.dev/reference/react/useOptimistic)).

### 2. Zero-CLS Inline Confirmation vs. Non-Obscuring Toasts
- **Lock horizontal button geometry**: Changing `"Save"` (`4 chars`) to `"✓ Saved"` (`7 chars`) shifts adjacent toolbar buttons unless `min-inline-size` (or a stacked `display: grid` cell) reserves width upfront ([`src/styles/components/inline-confirmation.css`](./src/styles/components/inline-confirmation.css) lines `8–10`).
- **Never steal focus into a toast**: Moving `focus()` into a transient toast rips keyboard and screen-reader users out of their workflow and violates [WCAG 4.1.3](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html). Keep focus on the user's current control; only return focus to the trigger if the user explicitly tabbed *into* a toast and dismissed it ([`src/scripts/feedback-announcer.js`](./src/scripts/feedback-announcer.js) lines `91–96`).
- **Pass-through viewport & WCAG 2.4.11**: Give `.toast-viewport` `pointer-events: none` (re-enabling `pointer-events: auto` on individual `.toast` cards) and cap visible toasts at `3` so fixed notifications do not block clicks or obscure focused controls ([WCAG 2.4.11](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html), [`src/styles/components/toast-and-banners.css`](./src/styles/components/toast-and-banners.css) lines `6–20`).

### 3. Pre-Mounted Live Regions & Repeat-Announcement Priming
- **Mount empty live containers at page load**: Assistive technologies register `aria-live` observers when the container enters the DOM. Injecting `<div role="status">Saved</div>` dynamically in the same tick often fails silently ([MDN Live Regions](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Guides/Live_regions)). Keep `#status-announcer` (`polite`) and `#alert-announcer` (`assertive`) permanently mounted in initial HTML and visually hidden with `.sr-only`—**never** `display: none` or `visibility: hidden`.
- **Clear + `requestAnimationFrame` for identical repeats**: Screen readers diff `textContent`; clicking *Copy* or *Save* twice with identical text produces silence on the second click unless the region is cleared first and populated on the next animation frame ([`src/scripts/feedback-announcer.js`](./src/scripts/feedback-announcer.js) lines `9–16`).

### 4. Non-Color Status Trios & `prefers-reduced-motion`
- **Pair color with explicit glyphs + copy**: Never signal success or failure by green/red background alone ([WCAG 1.4.1](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html)). Pair verified `>= 4.5:1` surface/border/ink trios with an explicit `✓` / `⚠` icon (`aria-hidden="true"`) and clear verb copy (`Saved`, `Rollback: HTTP 500`) across both Light and Dark themes ([`src/styles/tokens/feedback-tokens.css`](./src/styles/tokens/feedback-tokens.css) lines `29–73`).
- **Crisp zero-motion fallback**: Disable `:active` scale, checkmark transforms, and toast slide keyframes inside `@media (prefers-reduced-motion: reduce)` so state changes remain instantaneous without vestibular motion ([MDN `prefers-reduced-motion`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion)).

---

## Production Baseline: HTML, CSS & JS Implementation

```html
<!-- 1. Inline confirmation button: confirms right on the trigger with zero focus jump -->
<button type="button" class="save-btn" data-save-btn>
  <span class="save-btn__check" aria-hidden="true">✓</span>
  <span class="save-btn__text">Save profile</span>
</button>

<!-- 2. Pre-mounted live regions: present & empty in initial HTML, hidden via .sr-only -->
<div id="status-announcer" class="sr-only" role="status" aria-live="polite" aria-atomic="true"></div>
<div id="alert-announcer" class="sr-only" role="alert" aria-live="assertive" aria-atomic="true"></div>
```

```css
.save-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  min-inline-size: 9.25rem; /* Locks width so "Save profile" -> "✓ Saved" causes zero CLS */
  min-block-size: 2.75rem;  /* >= 44px touch target */
  padding-inline: 1rem;
  border: 1px solid #1d4ed8;
  border-radius: 0.5rem;
  background: #1d4ed8;
  color: #ffffff;
  font: 600 0.9375rem/1 system-ui, sans-serif;
  cursor: pointer;
  transition: background-color 120ms ease, border-color 120ms ease, transform 90ms ease;
}

.save-btn:active { transform: scale(0.98); }

.save-btn:focus-visible {
  outline: 3px solid #1d4ed8;
  outline-offset: 2px;
  box-shadow: 0 0 0 2px #ffffff;
}

.save-btn[data-state="saved"] {
  background: #15803d; /* >= 4.5:1 contrast with #ffffff + paired ✓ glyph & "Saved" text */
  border-color: #15803d;
}

.save-btn__check {
  opacity: 0;
  inline-size: 0;
  overflow: hidden;
  transform: scale(0.75);
  transition: opacity 150ms ease, transform 150ms ease, inline-size 150ms ease;
}

.save-btn[data-state="saved"] .save-btn__check {
  opacity: 1;
  inline-size: 1rem;
  transform: scale(1);
}

.sr-only {
  position: absolute;
  inline-size: 1px;
  block-size: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
}

@media (prefers-reduced-motion: reduce) {
  .save-btn,
  .save-btn__check {
    transition: none;
    transform: none;
  }
}
```

```js
const saveBtn = document.querySelector("[data-save-btn]");
const label = saveBtn.querySelector(".save-btn__text");
const announcer = document.getElementById("status-announcer");

saveBtn.addEventListener("click", () => {
  // 1. Sub-200ms visual state update right on the trigger (zero focus movement)
  saveBtn.dataset.state = "saved";
  label.textContent = "Saved";

  // 2. Clear + requestAnimationFrame so repeated clicks always announce cleanly
  announcer.textContent = "";
  requestAnimationFrame(() => {
    announcer.textContent = "Profile changes saved.";
  });

  clearTimeout(saveBtn._resetTimer);
  saveBtn._resetTimer = setTimeout(() => {
    saveBtn.dataset.state = "idle";
    label.textContent = "Save profile";
  }, 2000);
});
```

---

## Anti-Patterns to Reject

1. **Actionable *Undo* or *Retry* buttons inside auto-dismissing toasts**: Violates [WCAG 2.2.1 Timing Adjustable (Level A)](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html) and strands switch-device and screen-reader users who hear plain-text live announcements without knowing where the disappearing button lives. Use a persistent banner instead.
2. **Dynamically creating `<div aria-live="polite">...</div>` on click**: Screen readers miss live text injected in the same DOM mutation that creates the container. Pre-mount empty `#status-announcer` and `#alert-announcer` nodes once at startup.
3. **Hiding live regions with `display: none` or `visibility: hidden`**: Removes the node from the accessibility tree so nothing is ever spoken. Always hide announcement-only nodes with `.sr-only` (`clip-path: inset(50%)`).
4. **Overusing `role="alert"` (`aria-live="assertive"`) for routine confirmations**: Interrupts ongoing screen-reader speech mid-sentence. Reserve `assertive` strictly for failures, rollbacks, or session-expiry warnings; use `role="status"` (`polite`) for saves, copies, and background exports.
5. **Blocking the main thread before painting click acknowledgment**: Running heavy JSON validation or synchronous storage writes before updating visual state pushes INP past `200ms` and triggers rage clicks. Paint first, then yield via `yieldToNextPaint()`.

---

## Verification & Audit Checklist

- [ ] **INP & Tactile Speed**: Every interactive trigger paints a visual press/pending/optimistic acknowledgment in `< 200ms` (`90–120ms` CSS transition or synchronous state flip before async work).
- [ ] **Zero CLS on Inline Confirmations**: Toggling `.save-btn` between `"Save profile"` and `"✓ Saved"` produces `0px` shift in neighboring controls.
- [ ] **Pre-Mounted & Repeat-Safe Live Regions**: `#status-announcer` (`role="status"`) and `#alert-announcer` (`role="alert"`) exist empty on initial load, use `.sr-only`, and re-announce identical consecutive actions via clear + `requestAnimationFrame`.
- [ ] **WCAG 2.2.1 & 2.4.11 Compliance**: Auto-dismissing toasts contain **zero** critical *Undo*/*Retry* actions, pause timers on both pointer hover and keyboard `focusin`, dismiss with `Escape`, and never trap or steal focus.
- [ ] **Contrast & Reduced Motion**: Light and Dark status surfaces maintain `>= 4.5:1` text contrast paired with icons/labels, and `@media (prefers-reduced-motion: reduce)` disables all scale/slide transitions cleanly.

---

## Directory & Reference Index

- **Verified Reference URLs (W3C WCAG 2.2, Google `web.dev`, MDN, React & Accessibility Guides)**: [`./references/urls.md`](./references/urls.md)
- **Workspace Code & Line-Number Map**: [`./references/code-refs.md`](./references/code-refs.md)
- **Modular CSS & ES Module Source**:
  - [`./src/styles/tokens/feedback-tokens.css`](./src/styles/tokens/feedback-tokens.css)
  - [`./src/styles/components/inline-confirmation.css`](./src/styles/components/inline-confirmation.css)
  - [`./src/styles/components/optimistic-controls.css`](./src/styles/components/optimistic-controls.css)
  - [`./src/styles/components/toast-and-banners.css`](./src/styles/components/toast-and-banners.css)
  - [`./src/scripts/feedback-announcer.js`](./src/scripts/feedback-announcer.js)
- **Interactive Offline Lab (Speech/INP/Focus Telemetry, Inline Save + Repeat Copy, Optimistic Star Rollback & Toast vs. Undo Banner)**: [`./demo/index.html`](./demo/index.html)

---

## Front-End Pipeline Position & Connected Skills

- **Master 13-Step Roadmap:** [`../FRONTEND_UI_DESIGN_SYSTEM_ROADMAP.md`](../FRONTEND_UI_DESIGN_SYSTEM_ROADMAP.md) *(Step 9 of 13 · Layer 3: Components & States)*
- **Previous Steps (Steps 7–8):** [`../core-ui-primitives/SKILL.md`](../core-ui-primitives/SKILL.md) (buttons, toggles, dialogs) · [`../interactive-data-states/SKILL.md`](../interactive-data-states/SKILL.md) (`aria-busy`, disabled, empty & error state machines)
- **Upstream Status Tokens (Step 4):** [`../color-token-system/SKILL.md`](../color-token-system/SKILL.md) — `>= 4.5:1` Light/Dark status trios paired with non-color icons
- **Next Pipeline Step (Step 10 · Layer 4):** [`../transitions-micro-interactions/SKILL.md`](../transitions-micro-interactions/SKILL.md) — Compositor-only toast/banner entry-exit curves and reduced-motion fallbacks
- **Quality & System Gates (Steps 11–13):** [`../responsive-behavior-system/SKILL.md`](../responsive-behavior-system/SKILL.md) (`320px` reflow-safe toast viewports), [`../accessibility-a11y-system/SKILL.md`](../accessibility-a11y-system/SKILL.md) (`WCAG 4.1.3` status messages & focus preservation), [`../design-systems-handoff/SKILL.md`](../design-systems-handoff/SKILL.md) (system feedback usage guidelines)
