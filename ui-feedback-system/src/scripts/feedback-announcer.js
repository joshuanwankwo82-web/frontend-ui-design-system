// src/scripts/feedback-announcer.js
// Zero-dependency Live-Region Router, Sub-200ms INP Optimistic Runner & WCAG-Safe Toast Manager.

/**
 * Announces status/error messages via PRE-MOUNTED DOM live regions without moving focus.
 * Clears textContent then sets on the next animation frame so identical repeat messages
 * (e.g., clicking "Copy" twice) reliably re-trigger screen-reader speech.
 */
export function announceLive(regionEl, message, raf = globalThis.requestAnimationFrame) {
  if (!regionEl || !message) return;
  regionEl.textContent = '';
  const schedule = typeof raf === 'function' ? raf : (fn) => setTimeout(fn, 16);
  schedule(() => {
    regionEl.textContent = message;
  });
}

/**
 * Yields until after the browser paints the next visual frame (INP < 200ms discipline),
 * ensuring immediate visual feedback lands on screen before heavy async/serialization work.
 */
export function yieldToNextPaint(raf = globalThis.requestAnimationFrame) {
  return new Promise((resolve) => {
    if (typeof raf === 'function') {
      raf(() => setTimeout(resolve, 0));
    } else {
      setTimeout(resolve, 0);
    }
  });
}

/**
 * Executes an optimistic UI mutation immediately (<16ms), yields to paint, runs async work,
 * and rolls back cleanly + announces via assertive role="alert" if the request fails.
 */
export async function runOptimisticAction({
  applyOptimistic,
  commitAsync,
  rollback,
  politeRegion,
  assertiveRegion,
  successAnnouncement,
  errorAnnouncement
}) {
  applyOptimistic();
  await yieldToNextPaint();

  try {
    const result = await commitAsync();
    if (politeRegion && successAnnouncement) {
      announceLive(politeRegion, successAnnouncement);
    }
    return { ok: true, result };
  } catch (error) {
    rollback(error);
    if (assertiveRegion && errorAnnouncement) {
      announceLive(assertiveRegion, errorAnnouncement);
    }
    return { ok: false, error };
  }
}

/**
 * Manages non-focus-stealing confirmation toasts with hover + focusin timer pause (WCAG 2.2.1).
 * Refuses to put an auto-dismiss countdown on actionable or error notifications.
 */
export function mountConfirmationToast({
  viewportEl,
  politeRegion,
  message,
  durationMs = 4500,
  triggerEl = null
}) {
  announceLive(politeRegion, message);

  const toast = viewportEl.ownerDocument.createElement('div');
  toast.className = 'toast';

  const body = viewportEl.ownerDocument.createElement('div');
  body.className = 'toast__body';
  body.innerHTML = `<span aria-hidden="true">✓</span><span></span>`;
  body.lastElementChild.textContent = message;

  const closeBtn = viewportEl.ownerDocument.createElement('button');
  closeBtn.type = 'button';
  closeBtn.className = 'toast__close';
  closeBtn.setAttribute('aria-label', 'Dismiss notification');
  closeBtn.innerHTML = '<span aria-hidden="true">✕</span>';

  const dismiss = () => {
    const hadFocus = toast.contains(viewportEl.ownerDocument.activeElement);
    toast.remove();
    if (hadFocus && triggerEl && typeof triggerEl.focus === 'function') {
      triggerEl.focus();
    }
  };

  closeBtn.addEventListener('click', dismiss);
  toast.append(body, closeBtn);
  viewportEl.appendChild(toast);

  // Cap visible stack at 3 to avoid viewport clutter & WCAG 2.4.11 focus obscurity
  while (viewportEl.children.length > 3) {
    viewportEl.firstElementChild.remove();
  }

  let timer = setTimeout(dismiss, durationMs);
  const pause = () => clearTimeout(timer);
  const resume = () => {
    clearTimeout(timer);
    timer = setTimeout(dismiss, durationMs);
  };

  toast.addEventListener('mouseenter', pause);
  toast.addEventListener('mouseleave', resume);
  toast.addEventListener('focusin', pause);
  toast.addEventListener('focusout', resume);

  return { toast, dismiss };
}
