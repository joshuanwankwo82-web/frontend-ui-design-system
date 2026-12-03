// src/scripts/roving-tabs.js
// WAI-ARIA APG Tabs with roving tabindex, ArrowLeft/Right/Home/End, and optional hash sync.
export function initTabs(tablistEl, { syncHash = false } = {}) {
  const tabs = Array.from(tablistEl.querySelectorAll('[role="tab"]'));
  if (!tabs.length) return;

  function activateTab(nextTab, { moveFocus = true, updateUrl = syncHash } = {}) {
    tabs.forEach((tab) => {
      const isSelected = tab === nextTab;
      tab.setAttribute('aria-selected', String(isSelected));
      tab.setAttribute('tabindex', isSelected ? '0' : '-1');
      const panelId = tab.getAttribute('aria-controls');
      const panel = panelId ? document.getElementById(panelId) : null;
      if (panel) {
        panel.hidden = !isSelected;
        if (isSelected && !panel.querySelector('a, button, input, select, textarea, [tabindex="0"]')) {
          panel.setAttribute('tabindex', '0');
        }
      }
    });

    if (moveFocus) nextTab.focus();
    if (updateUrl && nextTab.id) {
      history.replaceState(history.state, '', `#${nextTab.id}`);
    }
  }

  tablistEl.addEventListener('click', (event) => {
    const tab = event.target.closest('[role="tab"]');
    if (tab && tablistEl.contains(tab)) {
      activateTab(tab, { moveFocus: false });
    }
  });

  tablistEl.addEventListener('keydown', (event) => {
    const currentIndex = tabs.indexOf(document.activeElement);
    if (currentIndex === -1) return;

    const isVertical = tablistEl.getAttribute('aria-orientation') === 'vertical';
    const prevKey = isVertical ? 'ArrowUp' : 'ArrowLeft';
    const nextKey = isVertical ? 'ArrowDown' : 'ArrowRight';
    let targetIndex = null;

    if (event.key === nextKey) targetIndex = (currentIndex + 1) % tabs.length;
    else if (event.key === prevKey) targetIndex = (currentIndex - 1 + tabs.length) % tabs.length;
    else if (event.key === 'Home') targetIndex = 0;
    else if (event.key === 'End') targetIndex = tabs.length - 1;

    if (targetIndex !== null) {
      event.preventDefault();
      activateTab(tabs[targetIndex], { moveFocus: true });
    }
  });
}
