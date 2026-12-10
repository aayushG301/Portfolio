import { gsap } from '@/lib/gsap';
import type { SceneContext } from './types';

/** One-time load animation for the first screen. Not tied to scroll. `onComplete` fires when it has fully played. */
export function playEntrance({ q }: SceneContext, onComplete: () => void): void {
  gsap.from(q('[data-intro-text] [data-char]'), {
    yPercent: 115,
    duration: 1.2,
    ease: 'expo.out',
    stagger: 0.045,
    delay: 0.1,
    onComplete,
  });
  gsap.from(q('[data-intro-sub]'), {
    autoAlpha: 0,
    y: 18,
    duration: 1,
    ease: 'power2.out',
    delay: 0.9,
  });
}
