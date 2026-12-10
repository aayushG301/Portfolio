import { gsap } from '@/lib/gsap';
import { DURATION } from '@/lib/constants';
import { pick } from '../helpers/dom';
import type { SceneBuilder } from '../types';

/**
 * Scene 3 → 4. The "camera" slides to the other side of the room. The world pans, the camera
 * dips back slightly for depth, and backdrop layers move at different speeds (parallax).
 * The accent hue drifts from blue to violet along the way.
 */
export const buildRoomShift: SceneBuilder = ({ stage, q }) => {
  const world = pick(q('[data-world]'), 'world');
  const camera = pick(q('[data-camera]'), 'camera');
  const layers = q('[data-depth]');
  const D = DURATION.roomShift;

  const timeline = gsap.timeline();
  timeline.to(world, { xPercent: -50, duration: D, ease: 'power3.inOut' }, 0);
  timeline.to(
    camera,
    {
      keyframes: [
        { scale: 0.88, duration: D / 2, ease: 'sine.out' },
        { scale: 1, duration: D / 2, ease: 'sine.in' },
      ],
    },
    0,
  );
  layers.forEach((layer) => {
    const depth = Number(layer.getAttribute('data-depth') ?? 0);
    timeline.to(layer, { xPercent: -depth, duration: D, ease: 'power3.inOut' }, 0);
  });
  timeline.to(stage, { '--hue': 262, duration: D, ease: 'none' }, 0);

  return { timeline, settle: D };
};
