// src/scripts/contrast-audit.js
// Zero-dependency OKLCH & Hex/RGB -> WCAG 2.2 relative luminance contrast verifier.
export function oklchToLinearSrgb(L, C, H) {
  const rad = (H * Math.PI) / 180;
  const a = C * Math.cos(rad);
  const b = C * Math.sin(rad);

  const l_ = L + 0.3963377774 * a + 0.2158037573 * b;
  const m_ = L - 0.1055613458 * a - 0.0638541728 * b;
  const s_ = L - 0.0894841775 * a - 1.2914855480 * b;

  const l = l_ ** 3;
  const m = m_ ** 3;
  const s = s_ ** 3;

  const clamp01 = (v) => Math.max(0, Math.min(1, v));
  return [
    clamp01(+4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s),
    clamp01(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s),
    clamp01(-0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s)
  ];
}

export function parseCssColorToLinearSrgb(raw) {
  const str = raw.trim().toLowerCase();
  if (str.startsWith('oklch(')) {
    const parts = str.slice(6, -1).split('/')[0].trim().split(/\s+/);
    const L = parts[0].endsWith('%') ? parseFloat(parts[0]) / 100 : parseFloat(parts[0]);
    const C = parseFloat(parts[1]);
    const H = parseFloat(parts[2]) || 0;
    return oklchToLinearSrgb(L, C, H);
  }
  let r = 0, g = 0, b = 0;
  if (str.startsWith('#')) {
    const hex = str.slice(1);
    const full = hex.length === 3 ? hex.split('').map((c) => c + c).join('') : hex;
    r = parseInt(full.slice(0, 2), 16);
    g = parseInt(full.slice(2, 4), 16);
    b = parseInt(full.slice(4, 6), 16);
  } else {
    const nums = str.match(/[\d.]+/g) || [0, 0, 0];
    [r, g, b] = nums.map(Number);
    if (str.startsWith('color(srgb')) return [r, g, b];
  }
  return [r, g, b].map((v) => {
    const c = v / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
}

export function getContrastRatio(fgCss, bgCss) {
  const lum = ([r, g, b]) => 0.2126 * r + 0.7152 * g + 0.0722 * b;
  const l1 = lum(parseCssColorToLinearSrgb(fgCss));
  const l2 = lum(parseCssColorToLinearSrgb(bgCss));
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}
