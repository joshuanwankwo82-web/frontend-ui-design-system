// src/scripts/disclosure-nav.js
// WAI-ARIA APG Disclosure Navigation & Mobile Drawer — Escape & outside-focus dismissal.
export function initDisclosureNav(navEl) {
  const toggleBtn = navEl.querySelector('[data-nav-toggle]');
  const menuList = navEl.querySelector('[data-nav-menu]');
  if (!toggleBtn || !menuList) return;

  function setOpen(open, { returnFocus = false } = {}) {
    toggleBtn.setAttribute('aria-expanded', String(open));
    menuList.setAttribute('data-open', String(open));
    if (!open && returnFocus) toggleBtn.focus();
  }

  toggleBtn.addEventListener('click', () => {
    const isOpen = toggleBtn.getAttribute('aria-expanded') === 'true';
    setOpen(!isOpen);
  });

  navEl.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggleBtn.getAttribute('aria-expanded') === 'true') {
      event.stopPropagation();
      setOpen(false, { returnFocus: true });
    }
  });

  document.addEventListener('focusin', (event) => {
    if (toggleBtn.getAttribute('aria-expanded') === 'true' && !navEl.contains(event.target)) {
      setOpen(false);
    }
  });

  document.addEventListener('click', (event) => {
    if (toggleBtn.getAttribute('aria-expanded') === 'true' && !navEl.contains(event.target)) {
      setOpen(false);
    }
  });
}
