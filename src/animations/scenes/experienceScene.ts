import { gsap } from '@/lib/gsap';
import { DURATION } from '@/lib/constants';
import { pick } from '../helpers/dom';
import type { SceneBuilder } from '../types';

/** Arrives after the projects have fallen away, is held for reading, then lifts off for the highlights. */
export const buildExperienceScene: SceneBuilder = ({ q }) => {
  const scene = pick(q('[data-scene="experience"]'), 'experience scene');
  const items = q('[data-experience-item]');
  const stagger = 0.2;
  const inEnd = 0.9 + stagger * Math.max(0, items.length - 1);
  const timeline = gsap.timeline();

  gsap.set(scene, { autoAlpha: 0 });
  timeline.set(scene, { autoAlpha: 1 }, 0);
  timeline.fromTo(
    items,
    { autoAlpha: 0, y: 60, scale: 1.04 },
    { autoAlpha: 1, y: 0, scale: 1, duration: 0.9, ease: 'power3.out', stagger },
    0,
  );
  timeline.to({}, { duration: DURATION.experienceHold }, inEnd);
  timeline.to(
    scene,
    { autoAlpha: 0, y: -50, duration: DURATION.experienceOut, ease: 'power2.in' },
    inEnd + DURATION.experienceHold,
  );

  return { timeline, settle: inEnd, id: 'experience' };
};
