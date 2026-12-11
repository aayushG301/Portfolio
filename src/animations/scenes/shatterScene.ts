import { gsap } from '@/lib/gsap';
import { DURATION } from '@/lib/constants';
import { pick, seeded } from '../helpers/dom';
import type { SceneBuilder } from '../types';

/**
 * Final transition. The highlights are "behind glass": an impact flashes, cracks spread out of
 * it, then the glass lets go. Shards fly outward and tumble down, and the contact text comes
 * out from behind them.
 *
 *   0 ..................... crack ......... swap ......................... end
 *   impact + cracks spread          real content → shards      shards fall, contact appears
 *
 * Everything is scrubbed, so stopping mid-shatter freezes the shards mid-air.
 */
export const buildShatterScene: SceneBuilder = ({ stage, q }) => {
  const shaker = pick(q('[data-shaker]'), 'shaker');
  const highlights = pick(q('[data-scene="highlights"]'), 'highlights scene');
  const contact = pick(q('[data-scene="contact"]'), 'contact scene');
  const layer = pick(q('[data-shatter]'), 'shatter layer');
  const impact = pick(q('[data-impact]'), 'impact');
  const crackBox = pick(q('[data-cracks]'), 'crack svg');
  const cracks = q('[data-crack]');
  const shards = q('[data-shard]');
  const items = q('[data-contact-item]');

  const timeline = gsap.timeline();
  const swap: number = DURATION.crack;
  const drop = stage.clientHeight * 1.35;

  gsap.set(layer, { autoAlpha: 0 });
  gsap.set(contact, { autoAlpha: 0 });
  gsap.set(impact, { xPercent: -50, yPercent: -50, scale: 0, autoAlpha: 0 });
  gsap.set(shards, { autoAlpha: 0, transformPerspective: 900 });

  // 1. Impact: a bright point, a small jolt, and cracks racing outward ring by ring.
  timeline.set(layer, { autoAlpha: 1 }, 0);
  timeline.to(impact, { autoAlpha: 1, scale: 1, duration: 0.16, ease: 'power2.out' }, 0);
  timeline.to(impact, { autoAlpha: 0, scale: 2.6, duration: 0.55, ease: 'power2.out' }, 0.16);
  timeline.to(
    shaker,
    {
      keyframes: [
        { x: -11, y: 6, rotation: -0.3, duration: 0.05 },
        { x: 9, y: -5, rotation: 0.25, duration: 0.05 },
        { x: -5, y: 3, rotation: -0.1, duration: 0.05 },
        { x: 0, y: 0, rotation: 0, duration: 0.06 },
      ],
      ease: 'none',
    },
    0.04,
  );
  cracks.forEach((crack) => {
    const ring = Number(crack.getAttribute('data-ring') ?? 0);
    timeline.to(crack, { strokeDashoffset: 0, duration: 0.32, ease: 'power1.out' }, 0.08 + ring * 0.15);
  });

  // 2. Swap: real highlights out, identical shards in. Nothing visibly changes at this instant.
  timeline.set(highlights, { autoAlpha: 0 }, swap);
  timeline.set(shards, { autoAlpha: 1 }, swap);
  timeline.to(crackBox, { opacity: 0, duration: 0.4, ease: 'none' }, swap + 0.15);

  // 3. Glass lets go: nearest shards first, a wave moving out. Each bulges toward the viewer,
  //    then tumbles away under gravity.
  const stagger = 0.9;
  let shardsEnd = swap;
  shards.forEach((shard, i) => {
    const ux = Number(shard.getAttribute('data-ux') ?? 0);
    const uy = Number(shard.getAttribute('data-uy') ?? 0);
    const rank = Number(shard.getAttribute('data-rank') ?? 0);
    const dir = ux >= 0 ? 1 : -1;
    const start = swap + 0.04 + rank * stagger;
    const total = 0.35 + 1.25;

    timeline.to(
      shard,
      {
        keyframes: [
          {
            x: ux * 60,
            y: uy * 46 - 8,
            rotation: dir * (2 + seeded(i, 5) * 6),
            scale: 1.05,
            duration: 0.35,
            ease: 'power2.out',
          },
          {
            x: ux * (200 + seeded(i, 6) * 260),
            y: drop + seeded(i, 7) * 240,
            rotation: dir * (40 + seeded(i, 8) * 160),
            rotationX: (seeded(i, 9) - 0.5) * 150,
            rotationY: (seeded(i, 10) - 0.5) * 150,
            scale: 0.85,
            opacity: 0,
            duration: 1.25,
            ease: 'power2.in',
          },
        ],
      },
      start,
    );
    shardsEnd = Math.max(shardsEnd, start + total);
  });
  timeline.set(layer, { autoAlpha: 0 }, shardsEnd);

  // 4. Contact comes out from behind the falling glass.
  timeline.to(contact, { autoAlpha: 1, duration: 0.9, ease: 'power1.out' }, swap + 0.4);
  timeline.fromTo(
    items,
    { autoAlpha: 0, y: 70, scale: 0.9 },
    { autoAlpha: 1, y: 0, scale: 1, duration: 0.9, ease: 'power3.out', stagger: 0.16 },
    swap + 0.9,
  );

  const settle = swap + 0.9 + 0.16 * Math.max(0, items.length - 1) + 0.9;
  timeline.to({}, { duration: DURATION.contactHold }, Math.max(shardsEnd, settle));

  return { timeline, settle, id: 'contact' };
};
