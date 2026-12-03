/**
 * Progressive Motion & Top-Layer Accessibility Controllers (Zero-Dependency ES Module)
 * - canTransitionDisplay() / supportsTopLayerExit(): detects genuine top-layer CSS exit support
 * - closeTopLayerGracefully(): zero-timer Web Animations exit fallback for non-`overlay` engines
 * - wireAccessibleTooltips(): WCAG 2.2 SC 1.4.13 `Escape` dismissal without moving focus
 */

let cachedDisplayTransitionSupport;

/**
 * Runtime probe recommended by Chrome Developers: Firefox 129+ parses
 * `transition-behavior: allow-discrete` (`CSS.supports` === true) without actually
 * keeping `display` visible during exit. Probing computed `display` catches this cleanly.
 * @returns {boolean}
 */
export function canTransitionDisplay() {
  if (cachedDisplayTransitionSupport !== undefined) return cachedDisplayTransitionSupport;
  if (
    typeof document === "undefined" ||
    !document.body ||
    !globalThis.CSS?.supports?.("transition-behavior", "allow-discrete")
  ) {
    return false;
  }
  const probe = document.createElement("div");
  probe.style.cssText = "transition: display 1s allow-discrete !important; display: block;";
  document.body.appendChild(probe);
  getComputedStyle(probe).display; // Flush initial style
  probe.style.display = "none";
  cachedDisplayTransitionSupport = getComputedStyle(probe).display === "block";
  probe.remove();
  return cachedDisplayTransitionSupport;
}

/**
 * Returns true when the engine supports both discrete `display` transitions
 * and top-layer `overlay` retention.
 * @returns {boolean}
 */
export function supportsTopLayerExit() {
  return (
    Boolean(globalThis.CSS?.supports?.("overlay", "auto")) &&
    canTransitionDisplay()
  );
}

/**
 * Closes a `[popover]` or `<dialog>` drawer cleanly:
 * - In Chromium/engines with full `overlay` + discrete `display`, native CSS handles exit.
 * - Elsewhere, sets `[data-closing]`, awaits `getAnimations()` (zero hardcoded timers), then closes.
 * @param {HTMLElement} panelEl
 */
export async function closeTopLayerGracefully(panelEl) {
  if (!panelEl) return;

  const finalizeClose = () => {
    if (panelEl.hasAttribute("popover") && typeof panelEl.hidePopover === "function") {
      if (panelEl.matches(":popover-open")) panelEl.hidePopover();
    } else if (typeof panelEl.close === "function" && panelEl.hasAttribute("open")) {
      panelEl.close();
    }
  };

  if (supportsTopLayerExit()) {
    finalizeClose();
    return;
  }

  panelEl.setAttribute("data-closing", "");
  const animations = typeof panelEl.getAnimations === "function"
    ? panelEl.getAnimations({ subtree: false })
    : [];
  if (animations.length > 0) {
    await Promise.allSettled(animations.map((anim) => anim.finished));
  }
  panelEl.removeAttribute("data-closing");
  finalizeClose();
}

/**
 * Wires WCAG 2.2 SC 1.4.13 (Content on Hover or Focus — Dismissible):
 * Pressing `Escape` hides any open hover/focus tooltip without moving focus.
 * @param {ParentNode} [root=document]
 */
export function wireAccessibleTooltips(root = document) {
  const triggers = Array.from(root.querySelectorAll(".icon-trigger[aria-describedby]"));

  const clearDismissed = (e) => {
    e.currentTarget.removeAttribute("data-tooltip-dismissed");
  };

  for (const trigger of triggers) {
    trigger.addEventListener("mouseleave", clearDismissed);
    trigger.addEventListener("blur", clearDismissed);
  }

  root.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    for (const trigger of triggers) {
      if (trigger === document.activeElement || trigger.matches(":hover")) {
        trigger.setAttribute("data-tooltip-dismissed", "true");
      }
    }
  });
}
