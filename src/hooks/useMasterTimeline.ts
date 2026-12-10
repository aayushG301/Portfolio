import {
  useCallback,
  useLayoutEffect,
  useRef,
  useState,
  type MutableRefObject,
  type RefObject,
} from 'react';
import type Lenis from 'lenis';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { buildMasterTimeline, type MasterTimeline } from '@/animations/masterTimeline';
import type { SceneId } from '@/types/content';

interface Options {
  stageRef: RefObject<HTMLElement>;
  lenisRef: MutableRefObject<Lenis | null>;
  enabled: boolean;
  /** Changing either value rebuilds the story for the new viewport. */
  width: number;
  height: number;
}

let entrancePlayed = false;

/**
 * Builds the scroll story once the DOM exists, rebuilds it when the viewport changes,
 * and exposes `goTo` for the navbar.
 */
export function useMasterTimeline({ stageRef, lenisRef, enabled, width, height }: Options) {
  const [activeId, setActiveId] = useState<SceneId>('home');
  const masterRef = useRef<MasterTimeline | null>(null);
  const savedScroll = useRef(0);

  useLayoutEffect(() => {
    const stage = stageRef.current;
    if (!enabled || !stage) return;

    const ctx = gsap.context(() => {
      masterRef.current = buildMasterTimeline(stage, {
        onActive: setActiveId,
        playEntrance: !entrancePlayed,
        // Only counts once it has really played, so React StrictMode's dev double-run still shows it.
        onEntranceComplete: () => {
          entrancePlayed = true;
        },
      });
    }, stage);

    // After a rebuild (resize) put the reader back where they were.
    if (savedScroll.current > 0) {
      window.scrollTo(0, savedScroll.current);
      lenisRef.current?.scrollTo(savedScroll.current, { immediate: true });
      ScrollTrigger.update();
    }

    return () => {
      savedScroll.current = window.scrollY;
      masterRef.current = null;
      ctx.revert();
    };
  }, [enabled, width, height, stageRef, lenisRef]);

  const goTo = useCallback(
    (id: SceneId) => {
      const master = masterRef.current;
      if (!master) {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
        return;
      }
      const top = master.scrollPositionOf(id);
      const lenis = lenisRef.current;
      if (lenis) {
        lenis.scrollTo(top, { duration: 2.4, easing: (t: number) => 1 - Math.pow(1 - t, 4) });
      } else {
        window.scrollTo({ top, behavior: 'smooth' });
      }
    },
    [lenisRef],
  );

  return { activeId, goTo };
}
