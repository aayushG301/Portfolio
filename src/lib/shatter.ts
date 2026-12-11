import { seeded } from './random';

/**
 * Geometry for the glass-shatter transition.
 *
 * Real glass hit at one point breaks into a spider web: cracks radiate from the impact and
 * concentric rings link them. We build exactly that: a ring/sector grid around the impact point
 * with jittered vertices (shared by neighbouring shards, so edges always line up) and turn each
 * cell into a shard. The same vertices also produce the crack lines that are drawn before the
 * glass lets go.
 */

/** Ring radii as a fraction of the outer radius. Small near the impact, so the middle breaks finely. */
const RINGS = [0, 0.07, 0.16, 0.28, 0.43, 0.62, 1];
/** Radial cracks around the impact. */
const SECTORS = 10;

export interface Shard {
  id: number;
  /** Bounding box of the shard, clamped to the screen. */
  x: number;
  y: number;
  width: number;
  height: number;
  /** clip-path polygon relative to the bounding box. */
  clip: string;
  /** Transform origin (centroid) relative to the bounding box. */
  originX: number;
  originY: number;
  /** Unit vector pointing away from the impact. */
  ux: number;
  uy: number;
  /** 0 = closest to the impact, 1 = farthest. Drives the outward wave. */
  rank: number;
  /** Highlight angle so each pane catches the light differently. */
  sheen: number;
}

export interface Crack {
  d: string;
  /** Ring index, so cracks can spread outward from the impact. */
  ring: number;
}

export interface ShatterGeometry {
  cx: number;
  cy: number;
  shards: Shard[];
  cracks: Crack[];
}

type Pt = [number, number];

export function buildShatter(w: number, h: number): ShatterGeometry {
  const cx = w * 0.5;
  const cy = h * 0.5;
  if (w <= 0 || h <= 0) return { cx, cy, shards: [], cracks: [] };

  // Large enough that even the farthest corner is covered despite jitter.
  const reach = Math.hypot(Math.max(cx, w - cx), Math.max(cy, h - cy)) * 1.35;
  const step = (Math.PI * 2) / SECTORS;
  const last = RINGS.length - 1;

  const grid: Pt[][] = RINGS.map((radius, k) =>
    Array.from({ length: SECTORS }, (_, j) => {
      if (k === 0) return [cx, cy] as Pt;
      const angle = 0.31 + j * step + (seeded(j * 17 + k * 5, 1) - 0.5) * step * 0.55;
      const r = radius * reach * (1 + (seeded(j * 7 + k * 11, 2) - 0.5) * (k === last ? 0 : 0.22));
      return [cx + Math.cos(angle) * r, cy + Math.sin(angle) * r] as Pt;
    }),
  );

  const cells: Pt[][] = [];
  for (let k = 0; k < last; k++) {
    for (let j = 0; j < SECTORS; j++) {
      const n = (j + 1) % SECTORS;
      cells.push(k === 0 ? [grid[0][j], grid[1][j], grid[1][n]] : [grid[k][j], grid[k][n], grid[k + 1][n], grid[k + 1][j]]);
    }
  }

  const raw = cells
    .map((pts, id) => {
      const xs = pts.map((p) => p[0]);
      const ys = pts.map((p) => p[1]);
      const x = Math.max(0, Math.min(...xs));
      const y = Math.max(0, Math.min(...ys));
      const width = Math.min(w, Math.max(...xs)) - x;
      const height = Math.min(h, Math.max(...ys)) - y;
      const mx = pts.reduce((a, p) => a + p[0], 0) / pts.length;
      const my = pts.reduce((a, p) => a + p[1], 0) / pts.length;
      return { id, pts, x, y, width, height, mx, my };
    })
    // Shards that sit completely off screen are not worth rendering.
    .filter((c) => c.width > 2 && c.height > 2);

  const dists = raw.map((c) => Math.hypot(c.mx - cx, c.my - cy));
  const order = [...dists].sort((a, b) => a - b);

  const shards: Shard[] = raw.map((c, i) => {
    const dist = dists[i] || 1;
    return {
      id: c.id,
      x: c.x,
      y: c.y,
      width: c.width,
      height: c.height,
      clip: `polygon(${c.pts.map((p) => `${(p[0] - c.x).toFixed(1)}px ${(p[1] - c.y).toFixed(1)}px`).join(',')})`,
      originX: c.mx - c.x,
      originY: c.my - c.y,
      ux: (c.mx - cx) / dist,
      uy: (c.my - cy) / dist,
      rank: order.indexOf(dists[i]) / Math.max(1, order.length - 1),
      sheen: Math.round(seeded(c.id, 9) * 360),
    };
  });

  const cracks: Crack[] = [];
  const line = (a: Pt, b: Pt, ring: number) =>
    cracks.push({ d: `M${a[0].toFixed(1)} ${a[1].toFixed(1)} L${b[0].toFixed(1)} ${b[1].toFixed(1)}`, ring });
  for (let k = 0; k < last; k++) {
    for (let j = 0; j < SECTORS; j++) {
      line(grid[k][j], grid[k + 1][j], k);
      if (k > 0) line(grid[k][j], grid[k][(j + 1) % SECTORS], k);
    }
  }

  return { cx, cy, shards, cracks };
}
