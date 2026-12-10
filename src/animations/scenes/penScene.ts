import { gsap } from '@/lib/gsap';
import { DURATION } from '@/lib/constants';
import { curvePoint, getCardParams, getOrientation } from '@/lib/curve';
import { createProxy } from '../helpers/proxy';
import { fractionWhere } from '../helpers/path';
import { pick } from '../helpers/dom';
import type { SceneBuilder } from '../types';

const PEN_TILT = 28;
const INTRO = 0.8;

/**
 * Scene 3. A fountain pen draws a sleek curve while the user scrolls. Skill cards appear
 * exactly when the nib passes their spot on the line.
 */
export const buildPenScene: SceneBuilder = ({ stage, q, onRefresh }) => {
  const scene = pick(q('[data-scene="skills"]'), 'skills scene');
  const head = pick(q('[data-skills-head]'), 'skills heading');
  const path = pick<SVGPathElement>(q('[data-curve]'), 'curve path');
  const pen = pick(q('[data-pen]'), 'pen');
  const cards = q('[data-skill-card]');

  gsap.set(scene, { autoAlpha: 0 });
  gsap.set(pen, { autoAlpha: 0 });
  gsap.set(cards, { xPercent: -50, yPercent: -50 });

  const apply = (p: number) => {
    const length = path.getTotalLength();
    path.style.strokeDasharray = `${length}`;
    path.style.strokeDashoffset = `${length * (1 - p)}`;
    // A zero-length dash with round caps renders as a dot, so hide the line until it starts.
    path.style.opacity = p <= 0 ? '0' : '1';

    const here = path.getPointAtLength(length * p);
    const ahead = path.getPointAtLength(Math.min(length, length * p + 3));
    const angle = (Math.atan2(ahead.y - here.y, ahead.x - here.x) * 180) / Math.PI;
    gsap.set(pen, { x: here.x, y: here.y, rotation: PEN_TILT + angle * 0.12 });
  };

  const proxy = createProxy(DURATION.pen, apply);
  onRefresh(proxy.reapply);

  const timeline = gsap.timeline();
  timeline.set(scene, { autoAlpha: 1 }, 0);
  timeline.fromTo(
    head,
    { autoAlpha: 0, y: 26 },
    { autoAlpha: 1, y: 0, duration: 0.7, ease: 'power2.out' },
    0.1,
  );
  timeline.to(pen, { autoAlpha: 1, duration: 0.25 }, INTRO - 0.2);
  timeline.add(proxy.timeline, INTRO);

  // Reveal each card when the nib reaches it along the real drawn path.
  const w = stage.clientWidth;
  const h = stage.clientHeight;
  const horizontal = getOrientation(w, h) === 'horizontal';
  getCardParams(cards.length).forEach((t, i) => {
    const target = curvePoint(t, w, h);
    const fraction = fractionWhere(path, (pt) => (horizontal ? pt.x >= target.x : pt.y >= target.y));
    timeline.fromTo(
      cards[i],
      { autoAlpha: 0, y: 36, scale: 0.95 },
      { autoAlpha: 1, y: 0, scale: 1, duration: 0.6, ease: 'power2.out' },
      Math.max(0.1, INTRO + DURATION.pen * fraction - 0.15),
    );
  });

  const end = INTRO + DURATION.pen;
  timeline.to(
    pen,
    { x: '+=150', y: '-=210', rotation: '+=18', autoAlpha: 0, duration: 0.7, ease: 'power2.in' },
    end + 0.05,
  );
  timeline.to({}, { duration: DURATION.skillsHold }, end + 0.75);

  return { timeline, settle: end + 0.5, id: 'skills' };
};
