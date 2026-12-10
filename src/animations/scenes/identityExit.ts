import { gsap } from '@/lib/gsap';
import { DURATION } from '@/lib/constants';
import { pick } from '../helpers/dom';
import type { SceneBuilder } from '../types';

/** Gives the identity panel a moment to be read, then lifts it away. */
export const buildIdentityExit: SceneBuilder = ({ q }) => {
  const carriage = pick(q('[data-carriage]'), 'carriage');
  const timeline = gsap.timeline();

  timeline.to({}, { duration: DURATION.identityHold });
  timeline.to(carriage, {
    autoAlpha: 0,
    y: -60,
    scale: 0.97,
    duration: DURATION.identityExit,
    ease: 'power2.in',
  });

  return { timeline, settle: 0 };
};
