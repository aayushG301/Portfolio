import { gsap } from '@/lib/gsap';
import { DURATION } from '@/lib/constants';
import { pick, seeded } from '../helpers/dom';
import type { SceneBuilder } from '../types';

/** A fixed, decaying jitter, so scrubbing it forward and backward always looks the same. */
function buildShakeFrames(count: number) {
  const frames: gsap.TweenVars[] = [];
  for (let i = 0; i < count; i++) {
    const decay = 1 - i / count;
    const side = i % 2 === 0 ? 1 : -1;
    frames.push({
      x: side * 20 * decay * (0.65 + 0.35 * Math.sin(i * 2.3)),
      y: (((i % 3) - 1) * 9 + seeded(i) * 4) * decay,
      rotation: side * 0.7 * decay,
      duration: DURATION.shake / count,
      ease: 'none',
    });
  }
  frames.push({ x: 0, y: 0, rotation: 0, duration: 0.04, ease: 'none' });
  return frames;
}

/**
 * Scene 4 → 5. The whole screen shakes, then every element of the last project falls out of frame
 * with its own rotation and drift.
 */
export const buildShakeFall: SceneBuilder = ({ stage, q }) => {
  const shaker = pick(q('[data-shaker]'), 'shaker');
  const slides = q('[data-project-slide]');
  const lastSlide = pick([slides[slides.length - 1]], 'last project');
  const fallers = q('[data-fall]');
  const timeline = gsap.timeline();

  timeline.to(shaker, { keyframes: buildShakeFrames(16) }, 0);

  const drop = stage.clientHeight * 1.3;
  fallers.forEach((el, i) => {
    const dir = seeded(i, 2) > 0.5 ? 1 : -1;
    timeline.to(
      el,
      {
        y: drop,
        x: dir * (20 + seeded(i, 4) * 70),
        rotation: dir * (8 + seeded(i, 3) * 22),
        duration: DURATION.fall * 0.75,
        ease: 'power2.in',
      },
      DURATION.shake * 0.7 + i * 0.1,
    );
  });

  timeline.set(lastSlide, { autoAlpha: 0 }, Math.max(timeline.duration(), DURATION.fall));

  return { timeline, settle: 0 };
};
