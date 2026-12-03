# Workspace Code & Directory Reference Map — UI Feedback System

All architectural rules in [`../SKILL.md`](../SKILL.md) map directly to modular, zero-dependency CSS/JS implementations and an interactive lab inside `ui-feedback-system/`.

---

## 1. Package Directory Tree

```text
ui-feedback-system/
├── SKILL.md                                           # Core agentic skill instructions (<500 lines)
├── references/
│   ├── urls.md                                        # 12 live-fetched & dated official/reputable URLs
│   └── code-refs.md                                   # Exact file & line-number map (this file)
├── src/
│   ├── styles/
│   │   ├── tokens/
│   │   │   └── feedback-tokens.css                    # Sub-200ms timings, Light/Dark status trios, toast offsets & .sr-only
│   │   └── components/
│   │       ├── inline-confirmation.css                # Zero-CLS .save-btn (Save -> ✓ Saved) & reduced-motion guard
│   │       ├── optimistic-controls.css                # <16ms optimistic [aria-pressed] toggle & rollback border cue
│   │       └── toast-and-banners.css                  # pointer-events:none .toast-viewport + persistent .feedback-banner
│   └── scripts/
│       └── feedback-announcer.js                      # announceLive(), yieldToNextPaint(), runOptimisticAction() & ToastManager
└── demo/
    └── index.html                                     # Self-contained interactive Feedback, INP & Live-Region Lab
```

---

## 2. Granular File & Line-Number Reference Table

| Architectural Concern | File Path | Exact Lines | Implementation Highlights |
| :--- | :--- | :--- | :--- |
| **Sub-200ms Timings, Status Trios & `.sr-only`** | [`src/styles/tokens/feedback-tokens.css`](../src/styles/tokens/feedback-tokens.css) | `1–174` | `90–150ms` micro-feedback durations (`7–9`), Light/Dark `>=4.5:1` toast/banner trios (`29–73`), and accessibility-tree-safe `.sr-only` (`77–89`). |
| **Zero-CLS Inline Button Confirmation** | [`src/styles/components/inline-confirmation.css`](../src/styles/components/inline-confirmation.css) | `1–74` | `min-inline-size: 9.25rem` horizontal width lock (`9`), `[data-state="saved"]` green fill (`41–44`), animated `.save-btn__check` (`46–61`), and `prefers-reduced-motion` (`63–70`). |
| **Optimistic Toggle & Rollback Cue** | [`src/styles/components/optimistic-controls.css`](../src/styles/components/optimistic-controls.css) | `1–55` | Instant `[aria-pressed="true"]` flip (`25–29`), `[data-sync="pending"]` (`32–34`), and `[data-sync="rolled-back"]` error ring (`36–38`). |
| **Non-Blocking Toast Stack & Persistent Banners** | [`src/styles/components/toast-and-banners.css`](../src/styles/components/toast-and-banners.css) | `1–96` | `pointer-events: none` `.toast-viewport` (`6–15`), `320px` reflow-safe `.toast` (`17–55`), and non-expiring `.feedback-banner` (`58–79`). |
| **Repeat-Safe Live Announcer & INP Paint Yield** | [`src/scripts/feedback-announcer.js`](../src/scripts/feedback-announcer.js) | `9–61` | `announceLive()` (`9–16`) clears + `requestAnimationFrame`-sets text; `yieldToNextPaint()` (`22–30`) + `runOptimisticAction()` (`36–61`) handle instant UI + rollback. |
| **Hover/Focus-Pausing Confirmation Toast Manager** | [`src/scripts/feedback-announcer.js`](../src/scripts/feedback-announcer.js) | `67–120` | `mountConfirmationToast()` caps stack at `3` (`102–104`), pauses timer on `mouseenter` + `focusin` (`113–116`), and restores focus if focused toast closes (`91–96`). |
| **Interactive Feedback, INP & Live-Region Lab** | [`demo/index.html`](../demo/index.html) | `1–746` | Pre-mounted `#status-announcer` & `#alert-announcer` (`358–359`), live Speech/INP/Active-Focus telemetry bar (`373–387`), Inline Save + Repeat Copy (`390–425`), Optimistic Star + HTTP 500 Rollback (`428–461`), and Toast vs. Persistent Undo Banner (`464–502`, `508–744`). |

---

## Connected Cross-Layer Skill & Artifact References

- **Master 13-Step Pipeline Roadmap:** [`../../FRONTEND_UI_DESIGN_SYSTEM_ROADMAP.md`](../../FRONTEND_UI_DESIGN_SYSTEM_ROADMAP.md) *(Step 9 of 13 · Layer 3 · Components & States)*
- **Upstream Input Package:** [`../../interactive-data-states/SKILL.md`](../../interactive-data-states/SKILL.md) · [`../../interactive-data-states/src/scripts/state-machines.js`](../../interactive-data-states/src/scripts/state-machines.js) — Step 8 busy/empty/error finite state transitions
- **Next Downstream Package:** [`../../transitions-micro-interactions/SKILL.md`](../../transitions-micro-interactions/SKILL.md) · [`../../transitions-micro-interactions/src/styles/tokens/motion-tokens.css`](../../transitions-micro-interactions/src/styles/tokens/motion-tokens.css) — Step 10 compositor curves & reduced-motion guard
- **Layer 6 Token & Handoff Spine:** [`../../design-systems-handoff/SKILL.md`](../../design-systems-handoff/SKILL.md) · [`../../design-systems-handoff/src/generated/tokens.css`](../../design-systems-handoff/src/generated/tokens.css)
