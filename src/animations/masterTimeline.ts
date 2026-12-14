import { gsap, ScrollTrigger } from '@/lib/gsap';
import { SCROLL_UNIT_VH, DURATION } from '@/lib/constants';
import type { SceneId } from '@/types/content';
import type { SceneBuilder, SceneContext, Timeline } from './types';
import { playEntrance } from './entrance';
import { buildHandScene } from './scenes/handScene';
import { buildIdentityExit } from './scenes/identityExit';
import { buildPenScene } from './scenes/penScene';
import { buildAboutScene } from './scenes/aboutScene';
import { buildProjectsTour } from './scenes/projectsTour';
import { buildExperienceScene } from './scenes/experienceScene';
import { buildShakeFall } from './scenes/shakeFall';
import { buildHighlightsScene } from './scenes/highlightsScene';
import { buildShatterScene } from './scenes/shatterScene';

export interface MasterOptions {
  onActive: (id: SceneId) => void;
  playEntrance: boolean;
  onEntranceComplete: () => void;
}

export interface MasterTimeline {
  timeline: Timeline;
  scrollTrigger: ScrollTrigger;
  /** Window scroll position (px) where a scene is fully shown. */
  scrollPositionOf: (id: SceneId) => number;
}

interface Mark {
  id: SceneId;
  time: number;
}

/** Picks the scene whose settle point is the latest one at or before `time`. */
function pickActive(marks: Mark[], time: number): SceneId {
  let current: SceneId = 'home';
  for (const mark of [...marks].sort((a, b) => a.time - b.time)) {
    if (mark.time <= time + 0.7) current = mark.id;
  }
  return current;
}

/**
 * The whole story, in order. Each scene is a small module that returns a timeline; this file
 * only decides where on the shared scroll-scrubbed timeline each one starts.
 *
 * To reorder, add or remove a scene, edit the `place(...)` calls below. The projects tour adds
 * one wall per entry in src/data/projects.ts on its own.
 */
export function buildMasterTimeline(stage: HTMLElement, options: MasterOptions): MasterTimeline {
  const refreshers: Array<() => void> = [];
  const ctx: SceneContext = {
    stage,
    q: gsap.utils.selector(stage),
    onRefresh: (fn) => refreshers.push(fn),
  };

  const timeline = gsap.timeline({ paused: true, defaults: { ease: 'none' } });
  const marks: Mark[] = [{ id: 'home', time: 0 }];

  const place = (build: SceneBuilder, start: number = timeline.duration()) => {
    const scene = build(ctx);
    timeline.add(scene.timeline, start);
    if (scene.id) marks.push({ id: scene.id, time: start + scene.settle });
    scene.marks?.forEach((mark) => marks.push({ id: mark.id, time: start + mark.at }));
    return start;
  };

  place(buildHandScene, 0);
  place(buildIdentityExit);
  place(buildAboutScene, timeline.duration() - 0.6);
  place(buildPenScene, timeline.duration() - 0.5);
  place(buildProjectsTour);
  const shake = place(buildShakeFall);
  place(buildExperienceScene, shake + DURATION.shake + 0.9);
  place(buildHighlightsScene, timeline.duration() - 0.6);
  place(buildShatterScene);

  let active: SceneId = 'home';
  const scrollTrigger = ScrollTrigger.create({
    animation: timeline,
    trigger: stage,
    start: 'top top',
    end: () => `+=${Math.round(timeline.duration() * window.innerHeight * SCROLL_UNIT_VH)}`,
    pin: true,
    pinSpacing: true,
    scrub: true,
    anticipatePin: 1,
    invalidateOnRefresh: true,
    onUpdate: (self) => {
      const next = pickActive(marks, self.progress * timeline.duration());
      if (next !== active) {
        active = next;
        options.onActive(next);
      }
    },
    onRefresh: () => refreshers.forEach((fn) => fn()),
  });

  if (options.playEntrance) playEntrance(ctx, options.onEntranceComplete);

  return {
    timeline,
    scrollTrigger,
    scrollPositionOf: (id) => {
      const mark = marks.find((m) => m.id === id);
      const time = mark ? mark.time : 0;
      const { start, end } = scrollTrigger;
      return start + (time / timeline.duration()) * (end - start);
    },
  };
}
