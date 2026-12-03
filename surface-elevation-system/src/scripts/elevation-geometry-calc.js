// src/scripts/elevation-geometry-calc.js
// Zero-dependency engineering helpers for concentric radii, physically consistent
// multi-layer overhead shadows, and backdrop-filter "backdrop root" DOM auditing.

/**
 * Computes concentric inner border-radius so nested corners share the same center point.
 * Clamps at minRadiusPx (default 0) when padding equals or exceeds outerRadiusPx.
 */
export function computeConcentricRadius(outerRadiusPx, paddingPx, minRadiusPx = 0) {
  return Math.max(minRadiusPx, +(outerRadiusPx - paddingPx).toFixed(2));
}

/**
 * Generates a 2-layer (tight contact + diffused ambient) CSS box-shadow string
 * lit from a unified overhead light source.
 */
export function buildElevationShadow({
  level = 1,
  shadowRgb = '15 23 42',
  includeSpecularTopRim = false
} = {}) {
  if (level <= 0) return 'none';

  const presets = {
    1: { y1: 1, b1: 2, a1: 0.06, y2: 4, b2: 12, s2: 0, a2: 0.08 },
    2: { y1: 4, b1: 8, a1: 0.08, y2: 16, b2: 32, s2: 0, a2: 0.14 },
    3: { y1: 8, b1: 16, a1: 0.10, y2: 24, b2: 48, s2: -8, a2: 0.20 }
  };
  const p = presets[Math.min(3, Math.max(1, level))];
  const spread = p.s2 ? ` ${p.s2}px` : '';
  const layers = [];

  if (includeSpecularTopRim) {
    layers.push('inset 0 1px 0 0 rgb(255 255 255 / 0.07)');
  }
  layers.push(`0 ${p.y1}px ${p.b1}px rgb(${shadowRgb} / ${p.a1})`);
  layers.push(`0 ${p.y2}px ${p.b2}px${spread} rgb(${shadowRgb} / ${p.a2})`);
  return layers.join(', ');
}

/**
 * Walks ancestors of an element using backdrop-filter and identifies any accidental
 * CSS "Backdrop Root" (opacity < 1, filter, mask, clip-path, mix-blend-mode, will-change)
 * that stops backdrop-filter from sampling pixels behind that ancestor.
 */
export function findBackdropRootBlockers(element, win = globalThis.window) {
  if (!element || !win?.getComputedStyle) return [];
  const blockers = [];
  let node = element.parentElement;

  while (node && node !== element.ownerDocument.documentElement) {
    const cs = win.getComputedStyle(node);
    const reasons = [];
    if (parseFloat(cs.opacity) < 1) reasons.push(`opacity: ${cs.opacity}`);
    if (cs.filter && cs.filter !== 'none') reasons.push(`filter: ${cs.filter}`);
    if (cs.backdropFilter && cs.backdropFilter !== 'none') {
      reasons.push(`backdrop-filter: ${cs.backdropFilter}`);
    }
    if (cs.clipPath && cs.clipPath !== 'none') reasons.push(`clip-path: ${cs.clipPath}`);
    if (cs.mixBlendMode && cs.mixBlendMode !== 'normal') {
      reasons.push(`mix-blend-mode: ${cs.mixBlendMode}`);
    }
    if (/\b(opacity|filter|backdrop-filter|clip-path|mask)\b/.test(cs.willChange || '')) {
      reasons.push(`will-change: ${cs.willChange}`);
    }
    if (reasons.length > 0) {
      blockers.push({ element: node, tag: node.tagName.toLowerCase(), reasons });
    }
    node = node.parentElement;
  }
  return blockers;
}
