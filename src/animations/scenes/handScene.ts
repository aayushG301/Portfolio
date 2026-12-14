import { gsap } from '@/lib/gsap';
import { DURATION } from '@/lib/constants';
import { createProxy } from '../helpers/proxy';
import { pick } from '../helpers/dom';
import type { SceneBuilder } from '../types';

/**
 * Scene 1 → 2. A glove in the "pushing hand" pose sweeps in from the left, pushes "Hello, Welcome" off the right
 * edge and drags the identity panel in behind it.
 *
 * Everything is driven by one number, the position of the fingertips (`tip`).
 * The old text starts moving only after the fingertips touch it, so it is impossible
 * for the text to shift before the hand arrives, and a half-finished scroll is a
 * perfectly valid, frozen frame.
 */
export const buildHandScene: SceneBuilder = ({ stage, q, onRefresh }) => {
  const intro = pick(q('[data-scene="intro"]'), 'intro scene');
  const introText = pick(q('[data-intro-text]'), 'intro text');
  const identity = pick(q('[data-scene="identity"]'), 'identity scene');
  const carriage = pick(q('[data-carriage]'), 'carriage');
  const handWrap = pick(q('[data-hand-wrap]'), 'hand wrapper');
  const hand = pick(q('[data-hand]'), 'hand');
  const hint = q('[data-scroll-hint]');

  gsap.set(identity, { autoAlpha: 1 });

  const apply = (p: number) => {
    const stageW = stage.clientWidth;
    const stageH = stage.clientHeight;
    const travel = handWrap.offsetLeft + handWrap.offsetWidth;
    const tip = p * travel;
    const pushed = Math.max(0, tip - introText.offsetLeft);

    gsap.set(carriage, { x: tip - travel });
    gsap.set(introText, {
      x: pushed,
      skewX: -7 * Math.min(1, pushed / (stageW * 0.35)),
    });
    // The hand leans a little further into the push once it touches the text, then rocks gently.
    const lean = Math.min(1, pushed / (stageW * 0.25));
    gsap.set(hand, {
      rotation: 2 + lean * 5 + Math.sin(p * Math.PI * 3) * 1.4,
      y: Math.sin(p * Math.PI * 2) * stageH * 0.01,
    });
  };

  const { timeline, reapply } = createProxy(DURATION.hand, apply, 'power1.inOut');
  onRefresh(reapply);

  timeline.to(hint, { autoAlpha: 0, duration: 0.3, ease: 'none' }, 0);
  timeline.set(intro, { autoAlpha: 0 }, DURATION.hand);

  return { timeline, settle: DURATION.hand, id: 'about' };
};
