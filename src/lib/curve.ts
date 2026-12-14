/**
 * Geometry of the sleek curve the pen draws on the skills scene.
 * React renders the path from this, and the animation reads the rendered path,
 * so the pen and the line can never drift apart.
 */

export type Orientation = 'horizontal' | 'vertical';
export type Point = { x: number; y: number };
export type CardAnchor = { t: number; x: number; y: number; height: number };

/** Height of the wave as a fraction of the screen height (wide screens). */
const WAVE = 0.1;

export function getOrientation(w: number, h: number): Orientation {
  return w < h * 0.85 ? 'vertical' : 'horizontal';
}

/** Position of the curve at t in [0, 1]. */
export function curvePoint(t: number, w: number, h: number): Point {
  const wave = Math.sin(t * Math.PI * 2.6 + 0.4);
  if (getOrientation(w, h) === 'horizontal') {
    const pad = w * 0.04;
    return { x: pad + t * (w - pad * 2), y: h * (0.5 + WAVE * wave) };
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
  const start = 0.12;
  const end = 0.88;
  return Array.from({ length: count }, (_, i) => start + (i * (end - start)) / (count - 1));
}

/** Card width in px. Kept in one place so layout maths and CSS can never disagree. */
export function getCardWidth(w: number, h: number): number {
  return Math.round(getOrientation(w, h) === 'horizontal' ? Math.min(270, w * 0.19) : Math.min(250, w * 0.45));
}

/** Rough rendered height of a skill card, so cards can be placed clear of the curve. */
export function estimateCardHeight(items: string[], width: number, compact: boolean): number {
  const inner = width - (compact ? 24 : 32);
  const charW = compact ? 5.9 : 6.4;
  const pad = compact ? 16 : 20;
  const gap = compact ? 5 : 6;
  const row = compact ? 22 : 26;
  let rows = 1;
  let used = 0;
  for (const item of items) {
    const chip = Math.min(inner, item.length * charW + pad);
    if (used > 0 && used + chip > inner) {
      rows += 1;
      used = 0;
    }
    used += chip + gap;
  }
  return (compact ? 24 : 32) + (compact ? 26 : 30) + rows * row + (rows - 1) * gap;
}

/**
 * Where each card sits. Cards alternate: even ones above the wave, odd ones below it. Every card
 * keeps a fixed clearance from the wave's highest or lowest point, so the line never touches a
 * card and neighbours never collide, whatever their heights. On tall screens cards alternate
 * left and right of the line instead.
 */
export function getCardAnchors(groups: string[][], w: number, h: number): CardAnchor[] {
  const horizontal = getOrientation(w, h) === 'horizontal';
  const width = getCardWidth(w, h);
  const compact = w < 760;
  const top = 66;
  const bottom = h - 12;
  const clearance = 30;

  return getCardParams(groups.length).map((t, i) => {
    const p = curvePoint(t, w, h);
    const height = estimateCardHeight(groups[i], width, compact);
    if (horizontal) {
      const edge = h * WAVE + clearance;
      const y =
        i % 2 === 0
          ? Math.max(h * 0.5 - edge - height / 2, top + height / 2)
          : Math.min(h * 0.5 + edge + height / 2, bottom - height / 2);
      return { t, x: p.x, y, height };
    }
    const left = i % 2 === 0;
    const y = Math.min(Math.max(p.y, top + 70 + height / 2), bottom - height / 2);
    return { t, x: left ? w * 0.26 : w * 0.74, y, height };
  });
}
