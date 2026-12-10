import { gsap } from '@/lib/gsap';
import { DURATION } from '@/lib/constants';
import { pick } from '../helpers/dom';
import type { SceneBuilder } from '../types';

/** New text arrives after the old text has fallen away: it settles in from slightly oversized. */
export const buildHighlightsScene: SceneBuilder = ({ q }) => {
  const scene = pick(q('[data-scene="highlights"]'), 'highlights scene');
  const blocks = q('[data-highlight]');
  const stagger = 0.28;
  const timeline = gsap.timeline();

  gsap.set(scene, { autoAlpha: 0 });
  timeline.set(scene, { autoAlpha: 1 }, 0);
  timeline.fromTo(
    blocks,
    { autoAlpha: 0, y: 50, scale: 1.06 },
    { autoAlpha: 1, y: 0, scale: 1, duration: DURATION.highlightsIn * 0.6, ease: 'power3.out', stagger },
    0,
  );
  timeline.to({}, { duration: DURATION.highlightsHold }, DURATION.highlightsIn);

  return {
    timeline,
    settle: stagger * Math.max(0, blocks.length - 1) + DURATION.highlightsIn * 0.6,
    id: 'highlights',
  };
};
