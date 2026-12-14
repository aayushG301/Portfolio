import { gsap } from '@/lib/gsap';
import { DURATION } from '@/lib/constants';
import { pick } from '../helpers/dom';
import type { SceneBuilder } from '../types';

/** The long-form About screen: fades in as the intro panel lifts away, is held for reading, then lifts off. */
export const buildAboutScene: SceneBuilder = ({ q }) => {
  const scene = pick(q('[data-scene="about"]'), 'about scene');
  const items = q('[data-about-item]');
  const stagger = 0.14;
  const inEnd = 0.8 + stagger * Math.max(0, items.length - 1);
  const timeline = gsap.timeline();

  gsap.set(scene, { autoAlpha: 0 });
  timeline.set(scene, { autoAlpha: 1 }, 0);
  timeline.fromTo(
    items,
    { autoAlpha: 0, y: 40 },
    { autoAlpha: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger },
    0,
  );
  timeline.to({}, { duration: DURATION.aboutHold }, inEnd);
  timeline.to(
    scene,
    { autoAlpha: 0, y: -50, duration: DURATION.aboutOut, ease: 'power2.in' },
    inEnd + DURATION.aboutHold,
  );

  return { timeline, settle: inEnd, id: 'about' };
};
