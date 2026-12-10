import { gsap } from '@/lib/gsap';
import { DURATION } from '@/lib/constants';
import type { SceneBuilder } from '../types';

/** Projects arrive one after another as the camera settles in the second half of the room. */
export const buildProjectsScene: SceneBuilder = ({ q }) => {
  const head = q('[data-projects-head]');
  const cards = q('[data-project]');
  const timeline = gsap.timeline();
  const stagger = 0.22;

  timeline.fromTo(
    head,
    { autoAlpha: 0, y: 30 },
    { autoAlpha: 1, y: 0, duration: 0.8, ease: 'power2.out' },
    0,
  );
  timeline.fromTo(
    cards,
    { autoAlpha: 0, y: 70 },
    { autoAlpha: 1, y: 0, duration: 1, ease: 'power3.out', stagger },
    0.25,
  );
  timeline.to({}, { duration: DURATION.projectsHold }, 0.25 + stagger * cards.length + 0.6);

  return { timeline, settle: 0.25 + stagger * Math.max(0, cards.length - 1) + 1, id: 'projects' };
};
