/**
 * Binary-searches the fraction (0..1) of an SVG path's length at which `reached` first
 * becomes true. Works for any path along which the tested value only increases.
 */
export function fractionWhere(
  path: SVGPathElement,
  reached: (point: DOMPoint) => boolean,
): number {
  const total = path.getTotalLength();
  if (total === 0) return 0;
  let lo = 0;
  let hi = 1;
  for (let i = 0; i < 24; i++) {
    const mid = (lo + hi) / 2;
    if (reached(path.getPointAtLength(total * mid))) hi = mid;
    else lo = mid;
  }
  return hi;
}
