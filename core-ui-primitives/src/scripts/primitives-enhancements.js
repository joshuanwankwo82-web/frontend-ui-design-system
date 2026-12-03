// src/scripts/primitives-enhancements.js
// Zero-dependency progressive enhancements for Invoker Commands, Form Errors & Popover Menus.

/**
 * Progressively enhances declarative <button commandfor="..." command="...">
 * in browsers that have not yet shipped native HTMLButtonElement.prototype.commandForElement.
 */
export function wireInvokerCommandsFallback(root = document) {
  if (typeof HTMLButtonElement !== 'undefined' && 'commandForElement' in HTMLButtonElement.prototype) {
    return false; // Native Invoker Commands API supported — zero JS listeners needed!
  }

  root.addEventListener('click', (event) => {
    const btn = event.target.closest('button[commandfor][command]');
    if (!btn || btn.disabled) return;
    const target = root.getElementById(btn.getAttribute('commandfor'));
    if (!target) return;

    const cmd = btn.getAttribute('command');
    if (cmd === 'show-modal' && typeof target.showModal === 'function') {
      if (!target.open) target.showModal();
    } else if (cmd === 'close' && typeof target.close === 'function') {
      target.close(btn.value || '');
    } else if (cmd === 'request-close' && typeof target.close === 'function') {
      target.requestClose ? target.requestClose(btn.value || '') : target.close(btn.value || '');
    } else if (cmd === 'toggle-popover' && typeof target.togglePopover === 'function') {
      target.togglePopover();
    } else if (cmd === 'hide-popover' && typeof target.hidePopover === 'function') {
      target.hidePopover();
    }
  });
  return true;
}

/**
 * Updates an input's aria-invalid state and error message element cleanly
 * while preserving any existing hint IDs in aria-describedby.
 */
export function setFieldValidity(inputEl, errorEl, errorMessage = '') {
  const hasError = Boolean(errorMessage);
  inputEl.setAttribute('aria-invalid', String(hasError));
  errorEl.textContent = errorMessage;
  errorEl.hidden = !hasError;

  const existing = (inputEl.getAttribute('aria-describedby') || '')
    .split(/\s+/)
    .filter((id) => id && id !== errorEl.id);

  if (hasError && errorEl.id) existing.push(errorEl.id);
  if (existing.length > 0) {
    inputEl.setAttribute('aria-describedby', existing.join(' '));
  } else {
    inputEl.removeAttribute('aria-describedby');
  }
}

/**
 * Adds ArrowUp / ArrowDown / Home / End keyboard focus movement inside a [popover] action menu.
 */
export function wirePopoverActionMenu(popoverEl) {
  if (!popoverEl) return;
  popoverEl.addEventListener('keydown', (event) => {
    const items = Array.from(popoverEl.querySelectorAll('button:not(:disabled), a[href]'));
    if (items.length === 0) return;
    const idx = items.indexOf(popoverEl.ownerDocument.activeElement);

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      items[(idx + 1) % items.length].focus();
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      items[(idx - 1 + items.length) % items.length].focus();
    } else if (event.key === 'Home') {
      event.preventDefault();
      items[0].focus();
    } else if (event.key === 'End') {
      event.preventDefault();
      items[items.length - 1].focus();
    }
  });
}
