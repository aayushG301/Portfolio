import type { gsap } from '@/lib/gsap';

import type { SceneId } from '@/types/content';

export type Timeline = ReturnType<typeof gsap.timeline>;
export type Selector = ReturnType<typeof gsap.utils.selector>;

export interface SceneContext {
  /** The pinned stage element. */
  stage: HTMLElement;
  /** Scoped selector: q('[data-x]') only searches inside the stage. */
  q: Selector;
  /** Register a function to re-run after ScrollTrigger recalculates layout. */
  onRefresh: (fn: () => void) => void;
}

export interface SceneResult {
  timeline: Timeline;
  /** Time inside `timeline` where this scene is fully shown. Used by the nav. */
  settle: number;
  /** Optional nav id for this scene. */
  id?: SceneId;
  /** Extra nav marks inside this scene, as times inside `timeline`. */
  marks?: Array<{ id: SceneId; at: number }>;
}

export type SceneBuilder = (ctx: SceneContext) => SceneResult;
