/** Deterministic pseudo-random in [0, 1) so every build looks identical. */
export function seeded(index: number, salt = 1): number {
  const x = Math.sin(index * 127.1 + salt * 311.7) * 43758.5453;
  return x - Math.floor(x);
}
