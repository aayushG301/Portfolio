import { gsap } from '@/lib/gsap';
import { DURATION } from '@/lib/constants';
import { pick } from '../helpers/dom';
import type { SceneBuilder } from '../types';

/** Final scene: a circular iris opens from the centre and reveals the contact panel. */
export const buildContactScene: SceneBuilder = ({ q }) => {
  const scene = pick(q('[data-scene="contact"]'), 'contact scene');
  const highlights = pick(q('[data-scene="highlights"]'), 'highlights scene');
  const items = q('[data-contact-item]');
  const D = DURATION.iris;
  const timeline = gsap.timeline();

  gsap.set(scene, { autoAlpha: 1, clipPath: 'circle(0% at 50% 55%)' });

  timeline.to(scene, { clipPath: 'circle(150% at 50% 55%)', duration: D, ease: 'power2.inOut' }, 0);
  timeline.to(highlights, { autoAlpha: 0, duration: 0.5 }, D * 0.7);
  timeline.fromTo(
    items,
    { autoAlpha: 0, y: 36 },
    { autoAlpha: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.15 },
    D * 0.45,
  );
  timeline.to({}, { duration: DURATION.contactHold }, D + 0.4);

  return { timeline, settle: D + 0.4, id: 'contact' };
};
