/**
 * Responsive Container, Touch-Target & Reflow Runtime Auditors (Zero-Dependency ES Module)
 * - observeContainerSlots(): tracks `.card-container` inline sizes & active `@container` mode
 * - auditTouchTargets(): checks WCAG 2.2 SC 2.5.8 (24x24px AA) & 2.5.5 (44x44px Enhanced)
 * - hasHorizontalOverflow(): verifies WCAG 2.2 SC 1.4.10 (zero 2D page overflow at 320px+)
 */

/**
 * Attaches a ResizeObserver to `.card-container` hosts and reports live inline width + mode.
 * @param {ParentNode} root
 * @param {(report: { element: Element, px: number, rem: number, mode: string }) => void} onMeasure
 * @returns {() => void} cleanup function
 */
export function observeContainerSlots(root, onMeasure) {
  if (typeof ResizeObserver === "undefined" || !root) return () => {};
  const rootFontPx = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
  const containers = Array.from(root.querySelectorAll(".card-container"));

  const observer = new ResizeObserver((entries) => {
    for (const entry of entries) {
      const px = entry.contentBoxSize?.[0]?.inlineSize ?? entry.contentRect.width;
      const rem = px / rootFontPx;
      const mode = rem >= 40 ? "wide-analytical (>=40rem)" : rem >= 26 ? "horizontal-row (>=26rem)" : "stacked-column (<26rem)";
      onMeasure({ element: entry.target, px: Math.round(px), rem: Number(rem.toFixed(1)), mode });
    }
  });

  for (const el of containers) observer.observe(el);
  return () => observer.disconnect();
}

/**
 * Measures interactive controls (accounting for `::after` hit-box expansion) against
 * WCAG 2.2 SC 2.5.8 (24x24 CSS px minimum) and SC 2.5.5 (44x44 CSS px comfortable).
 * @param {ParentNode} [root=document]
 */
export function auditTouchTargets(root = document) {
  const selector = 'button, a[href], input:not([type="hidden"]), select, [role="button"]';
  const elements = Array.from(root.querySelectorAll(selector)).filter(
    (el) => el.getClientRects().length > 0
  );

  const results = elements.map((el) => {
    const rect = el.getBoundingClientRect();
    const after = getComputedStyle(el, "::after");
    let width = rect.width;
    let height = rect.height;

    if (after && after.content !== "none" && after.position === "absolute") {
      const insetTop = parseFloat(after.top) || 0;
      const insetLeft = parseFloat(after.left) || 0;
      if (insetTop < 0) height += Math.abs(insetTop) * 2;
      if (insetLeft < 0) width += Math.abs(insetLeft) * 2;
    }

    const w = Math.round(width);
    const h = Math.round(height);
    return {
      element: el,
      width: w,
      height: h,
      passesAA24: w >= 24 && h >= 24,
      passesComfort44: w >= 44 && h >= 44,
    };
  });

  return {
    total: results.length,
    aa24Count: results.filter((r) => r.passesAA24).length,
    comfort44Count: results.filter((r) => r.passesComfort44).length,
    violationsAA: results.filter((r) => !r.passesAA24),
  };
}

/**
 * Checks whether the document exhibits unintended horizontal overflow (WCAG 1.4.10 Reflow).
 * @param {Document} [doc=document]
 * @returns {boolean}
 */
export function hasHorizontalOverflow(doc = document) {
  return doc.documentElement.scrollWidth > doc.documentElement.clientWidth;
}
