// src/scripts/fluid-and-fallback-calc.js
// Zero-dependency engineering helpers for Utopia-style clamp() & @font-face metric overrides.

/**
 * Generates a WCAG 1.4.4 zoom-safe CSS clamp() declaration between two viewports.
 * Always expresses both min/max and the y-intercept in rem (never pure vw).
 */
export function buildFluidClamp({
  minPx,
  maxPx,
  minViewportPx = 360,
  maxViewportPx = 1280,
  rootPx = 16
}) {
  const slope = (maxPx - minPx) / (maxViewportPx - minViewportPx);
  const interceptPx = minPx - slope * minViewportPx;
  const minRem = +(minPx / rootPx).toFixed(4);
  const maxRem = +(maxPx / rootPx).toFixed(4);
  const interceptRem = +(interceptPx / rootPx).toFixed(4);
  const slopeVw = +(slope * 100).toFixed(4);
  const sign = slopeVw >= 0 ? '+' : '-';

  return `clamp(${minRem}rem, ${interceptRem}rem ${sign} ${Math.abs(slopeVw)}vw, ${maxRem}rem)`;
}

/**
 * Computes @font-face metric overrides (ascent-override, descent-override, line-gap-override)
 * from a web font's OpenType OS/2 or hhea metrics and x-height ratio against a local fallback.
 */
export function computeFallbackMetrics({
  ascent,
  descent,
  lineGap = 0,
  unitsPerEm = 1000,
  webAvgWidthRatio = 1,
  localAvgWidthRatio = 1
}) {
  const sizeAdjust = webAvgWidthRatio / localAvgWidthRatio;
  const toPct = (val) => `${+((val / (unitsPerEm * sizeAdjust)) * 100).toFixed(2)}%`;

  return {
    sizeAdjust: `${+(sizeAdjust * 100).toFixed(2)}%`,
    ascentOverride: toPct(Math.abs(ascent)),
    descentOverride: toPct(Math.abs(descent)),
    lineGapOverride: toPct(Math.abs(lineGap))
  };
}
