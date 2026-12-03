// src/scripts/state-machines.js
// Deterministic Finite-State Controllers for Async Buttons & Data Regions.
// Eliminates impossible boolean combinations (e.g., isLoading && isEmpty && isError).

export const DATA_STATES = Object.freeze({
  LOADING: 'loading',
  POPULATED: 'populated',
  EMPTY_ONBOARDING: 'empty-onboarding',
  EMPTY_FILTERED: 'empty-filtered',
  ERROR: 'error'
});

/**
 * Wires an action button with duplicate-submit protection (aria-busy="true")
 * and focus-preserving aria-disabled="true" event suppression.
 */
export function wireGuardedActionButton(button, asyncHandler, { onBlockedAttempt } = {}) {
  const handleActivate = async (event) => {
    const isAriaDisabled = button.getAttribute('aria-disabled') === 'true';
    const isBusy = button.getAttribute('aria-busy') === 'true';

    if (button.disabled || isAriaDisabled || isBusy) {
      event.preventDefault();
      event.stopImmediatePropagation();
      if (onBlockedAttempt) onBlockedAttempt({ isAriaDisabled, isBusy });
      return;
    }

    button.setAttribute('aria-busy', 'true');
    try {
      await asyncHandler(event);
    } finally {
      button.setAttribute('aria-busy', 'false');
    }
  };

  button.addEventListener('click', handleActivate);
}

/**
 * Finite-state controller for an async data region (<section aria-live="polite">).
 * Ensures exactly ONE view panel is visible at a time and primes pre-mounted role="alert" nodes.
 */
export function transitionDataRegion(regionEl, nextState, panels, { errorText = '' } = {}) {
  const isBusy = nextState === DATA_STATES.LOADING;
  regionEl.setAttribute('aria-busy', String(isBusy));
  regionEl.dataset.state = nextState;

  const mapping = {
    [DATA_STATES.LOADING]: panels.loading,
    [DATA_STATES.POPULATED]: panels.populated,
    [DATA_STATES.EMPTY_ONBOARDING]: panels.emptyOnboarding,
    [DATA_STATES.EMPTY_FILTERED]: panels.emptyFiltered,
    [DATA_STATES.ERROR]: panels.error
  };

  Object.values(panels).forEach((panel) => {
    if (panel) panel.hidden = true;
  });

  const activePanel = mapping[nextState];
  if (activePanel) activePanel.hidden = false;

  // Prime pre-mounted role="alert" live container by updating textContent dynamically
  if (panels.alertMessage) {
    panels.alertMessage.textContent = nextState === DATA_STATES.ERROR ? errorText : '';
  }
}
