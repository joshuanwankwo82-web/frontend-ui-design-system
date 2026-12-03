// src/scripts/route-transitions.js
// Deterministic client route state with History API, aria-current sync, and View Transitions.
export function createRouter({ onRender, defaultPath = '/ui-system/layout' }) {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  function syncActiveLinks(pathname) {
    document.querySelectorAll('a[data-route]').forEach((link) => {
      const target = link.getAttribute('href');
      if (target === pathname) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  function applyRoute(pathname, { announceFocusEl = null } = {}) {
    const updateDom = () => {
      onRender(pathname);
      syncActiveLinks(pathname);
      if (announceFocusEl) {
        announceFocusEl.setAttribute('tabindex', '-1');
        announceFocusEl.focus({ preventScroll: true });
      }
    };

    if (document.startViewTransition && !prefersReducedMotion.matches) {
      document.startViewTransition(updateDom);
    } else {
      updateDom();
    }
  }

  function navigate(pathname, { replace = false, focusHeading = null } = {}) {
    const state = { pathname };
    if (replace) history.replaceState(state, '', `#${pathname}`);
    else history.pushState(state, '', `#${pathname}`);
    applyRoute(pathname, { announceFocusEl: focusHeading });
  }

  window.addEventListener('popstate', (event) => {
    const pathname = event.state?.pathname || location.hash.slice(1) || defaultPath;
    applyRoute(pathname);
  });

  return { navigate, applyRoute };
}
