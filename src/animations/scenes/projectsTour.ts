import { gsap } from '@/lib/gsap';
import { DURATION, ROOM_HUES } from '@/lib/constants';
import { pick } from '../helpers/dom';
import type { SceneBuilder } from '../types';

/**
 * Scene 4. The camera walks along the room, one wall per project.
 *
 * For every project: the world pans one screen to the left, the camera dips back for depth,
 * backdrop layers drift at their own speeds (parallax), the accent hue shifts, and the
 * project's content arrives just as the camera settles. Add a project to src/data/projects.ts and
 * it gets its own wall automatically.
 */
export const buildProjectsTour: SceneBuilder = ({ stage, q }) => {
  const world = pick(q('[data-world]'), 'world');
  const camera = pick(q('[data-camera]'), 'camera');
  const layers = q('[data-depth]');
  const slides = q('[data-project-slide]');
  const rooms = slides.length + 1;
  const D = DURATION.roomShift;

  const timeline = gsap.timeline();
  const marks: Array<{ id: 'projects'; at: number }> = [];
  let cursor = 0;

  slides.forEach((slide, i) => {
    const start = cursor;

    timeline.to(world, { xPercent: -(100 / rooms) * (i + 1), duration: D, ease: 'power3.inOut' }, start);
    timeline.to(
      camera,
      {
        keyframes: [
          { scale: 0.88, duration: D / 2, ease: 'sine.out' },
          { scale: 1, duration: D / 2, ease: 'sine.in' },
        ],
      },
      start,
    );
    layers.forEach((layer) => {
      const depth = Number(layer.getAttribute('data-depth') ?? 0);
      timeline.to(layer, { xPercent: -(depth * (i + 1)) / slides.length, duration: D, ease: 'power3.inOut' }, start);
    });
    timeline.to(stage, { '--hue': ROOM_HUES[(i + 1) % ROOM_HUES.length], duration: D, ease: 'none' }, start);

    // Content arrives as the camera settles.
    const items = gsap.utils.selector(slide)('[data-project-item]');
    const stagger = 0.16;
    const revealStart = start + D * 0.55;
    const revealEnd = revealStart + 0.9 + stagger * Math.max(0, items.length - 1);
    timeline.fromTo(
      items,
      { autoAlpha: 0, y: 60 },
      { autoAlpha: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger },
      revealStart,
    );
    if (i === 0) marks.push({ id: 'projects', at: revealEnd });

    // Hold so there is time to read before moving on.
    timeline.to({}, { duration: DURATION.projectHold }, revealEnd);
    cursor = revealEnd + DURATION.projectHold;
  });

  return { timeline, settle: marks[0]?.at ?? 0, marks };
};
