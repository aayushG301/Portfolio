/**
 * Geometry of the sleek curve the pen draws on the skills scene.
 * React renders the path from this, and the animation reads the rendered path,
 * so the pen and the line can never drift apart.
 */

export type Orientation = 'horizontal' | 'vertical';
export type Point = { x: number; y: number };
export type CardAnchor = { t: number; x: number; y: number };

export function getOrientation(w: number, h: number): Orientation {
  return w < h * 0.85 ? 'vertical' : 'horizontal';
}

/** Position of the curve at t in [0, 1]. */
export function curvePoint(t: number, w: number, h: number): Point {
  const wave = Math.sin(t * Math.PI * 2.6 + 0.4);
  if (getOrientation(w, h) === 'horizontal') {
    const pad = w * 0.04;
    return { x: pad + t * (w - pad * 2), y: h * (0.5 + 0.14 * wave) };
  }
  return { x: w * (0.5 + 0.12 * wave), y: h * (0.2 + t * 0.72) };
}

export function buildCurvePath(w: number, h: number, samples = 160): string {
  if (w <= 0 || h <= 0) return '';
  let d = '';
  for (let i = 0; i <= samples; i++) {
    const { x, y } = curvePoint(i / samples, w, h);
    d += `${i === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)} `;
  }
  return d.trim();
}

/** Evenly spaced positions along the curve where skill cards appear. */
export function getCardParams(count: number): number[] {
  if (count <= 1) return [0.5];
  const start = 0.14;
  const end = 0.86;
  return Array.from({ length: count }, (_, i) => start + (i * (end - start)) / (count - 1));
}

/** Card width in px. Kept in one place so layout maths and CSS can never disagree. */
export function getCardWidth(w: number, h: number): number {
  return Math.round(getOrientation(w, h) === 'horizontal' ? Math.min(256, w * 0.2) : Math.min(256, w * 0.45));
}

/**
 * Where each card sits. On wide screens each card goes on the opposite side of the curve from
 * its own wiggle, so the line never runs through it. On tall screens they alternate left/right.
 */
export function getCardAnchors(count: number, w: number, h: number): CardAnchor[] {
  const horizontal = getOrientation(w, h) === 'horizontal';
  return getCardParams(count).map((t, i) => {
    const p = curvePoint(t, w, h);
    if (horizontal) {
      const above = p.y > h / 2;
      const offset = Math.min(h * 0.26, 190);
      const y = above ? p.y - offset : p.y + offset;
      return { t, x: p.x, y: Math.min(Math.max(y, h * 0.3), h * 0.84) };
    }
    const left = i % 2 === 0;
    return { t, x: left ? w * 0.27 : w * 0.73, y: p.y };
  });
}
