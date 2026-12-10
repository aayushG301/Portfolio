import { gsap } from '@/lib/gsap';

/**
 * A scrubbed tween on a plain number (0 → 1) that calls `apply(p)` each time the timeline
 * renders. Great for choreography where several elements depend on one moving value,
 * for example a hand and the text it pushes. Because `apply` is a pure function of p,
 * stopping the scroll halfway freezes everything at exactly that frame.
 */
export function createProxy(
  duration: number,
  apply: (p: number) => void,
  ease = 'none',
) {
  const state = { p: 0 };
  const timeline = gsap.timeline();
  timeline.to(state, { p: 1, duration, ease, onUpdate: () => apply(state.p) });
  apply(0);
  return { timeline, reapply: () => apply(state.p) };
}
