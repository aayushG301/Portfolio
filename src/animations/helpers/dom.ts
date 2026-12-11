export { seeded } from '@/lib/random';

/** Returns the first element in the list or throws a readable error. */
export function pick<T extends Element = HTMLElement>(list: Element[], name: string): T {
  const el = list[0];
  if (!el) throw new Error(`[animations] Missing element: ${name}`);
  return el as T;
}
