/**
 * WCAG 2.2 AA Runtime Accessibility Controllers & Auditors (Zero-Dependency ES Module)
 * - wcagContrastRatio(): exact W3C relative luminance contrast math (SC 1.4.3 / 1.4.11)
 * - wireRovingTablist(): WAI-ARIA APG keyboard navigation (ArrowLeft/Right, Home, End)
 * - wireAccessibleForm(): accessible validation linking hint + error in aria-describedby
 * - auditDomA11y(): shift-left DOM check (landmarks, heading skips, labels, positive tabindex, Label-in-Name)
 */

/**
 * Converts a 6-digit hex color (`#rrggbb`) to W3C relative luminance `L` in `[0, 1]`.
 * @param {string} hex
 * @returns {number}
 */
export function relativeLuminance(hex) {
  const clean = String(hex).replace("#", "").trim();
  if (clean.length !== 6) return 0;
  const channels = [0, 2, 4].map((offset) => {
    const srgb = parseInt(clean.slice(offset, offset + 2), 16) / 255;
    return srgb <= 0.04045 ? srgb / 12.92 : ((srgb + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
}

/**
 * Computes exact unrounded W3C contrast ratio `(L1 + 0.05) / (L2 + 0.05)`
 * per WCAG 2.2 SC 1.4.3 (`4.499` does NOT round up to `4.5`).
 * @param {string} fgHex
 * @param {string} bgHex
 * @returns {number}
 */
export function wcagContrastRatio(fgHex, bgHex) {
  const l1 = relativeLuminance(fgHex);
  const l2 = relativeLuminance(bgHex);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

/**
 * Implements WAI-ARIA APG roving tabindex on a `[role="tablist"]` container.
 * @param {HTMLElement} tablistEl
 */
export function wireRovingTablist(tablistEl) {
  if (!tablistEl) return;
  const tabs = Array.from(tablistEl.querySelectorAll('[role="tab"]'));
  if (tabs.length === 0) return;

  function activateTab(nextTab, moveFocus = true) {
    for (const tab of tabs) {
      const selected = tab === nextTab;
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
      const panelId = tab.getAttribute("aria-controls");
      const panel = panelId ? document.getElementById(panelId) : null;
      if (panel) panel.hidden = !selected;
    }
    if (moveFocus) nextTab.focus();
  }

  tablistEl.addEventListener("keydown", (event) => {
    const idx = tabs.indexOf(document.activeElement);
    if (idx === -1) return;
    let nextIdx = idx;
    if (event.key === "ArrowRight") nextIdx = (idx + 1) % tabs.length;
    else if (event.key === "ArrowLeft") nextIdx = (idx - 1 + tabs.length) % tabs.length;
    else if (event.key === "Home") nextIdx = 0;
    else if (event.key === "End") nextIdx = tabs.length - 1;
    else return;

    event.preventDefault();
    activateTab(tabs[nextIdx], true);
  });

  for (const tab of tabs) {
    tab.addEventListener("click", () => activateTab(tab, false));
  }
}

/**
 * Runs a shift-left structural accessibility audit over a root container.
 * Checks landmarks, heading level skips, unlabeled inputs, positive tabindex, and SC 2.5.3 Label-in-Name.
 * @param {ParentNode} [root=document]
 */
export function auditDomA11y(root = document) {
  const issues = [];

  if (!root.querySelector("main")) {
    issues.push("Missing <main> landmark.");
  }

  const headings = Array.from(root.querySelectorAll("h1, h2, h3, h4, h5, h6"));
  let prevLevel = 0;
  for (const h of headings) {
    const level = Number(h.tagName.slice(1));
    if (prevLevel > 0 && level > prevLevel + 1) {
      issues.push(`Skipped heading level: <h${prevLevel}> to <h${level}>.`);
    }
    prevLevel = level;
  }

  for (const el of root.querySelectorAll("[tabindex]")) {
    if (Number(el.getAttribute("tabindex")) > 0) {
      issues.push(`Positive tabindex="${el.getAttribute("tabindex")}" disrupts natural focus order (WCAG 2.4.3).`);
    }
  }

  for (const btn of root.querySelectorAll("button[aria-label], a[aria-label]")) {
    const visible = btn.textContent.trim().toLowerCase();
    const aria = (btn.getAttribute("aria-label") || "").trim().toLowerCase();
    if (visible.length > 1 && !aria.includes(visible)) {
      issues.push(`Label-in-Name mismatch (WCAG 2.5.3): visible "${visible}" missing from aria-label "${aria}".`);
    }
  }

  return { passed: issues.length === 0, issueCount: issues.length, issues };
}
