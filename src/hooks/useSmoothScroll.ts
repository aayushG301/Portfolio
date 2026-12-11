import { useEffect, useRef, type MutableRefObject } from 'react';
import Lenis from 'lenis';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { SMOOTH_SCROLL_LERP, WHEEL_MULTIPLIER } from '@/lib/constants';

/** Lenis smooth scrolling, wired into GSAP's ticker so ScrollTrigger stays in perfect sync. */
export function useSmoothScroll(enabled: boolean): MutableRefObject<Lenis | null> {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (!enabled) return;

    const lenis = new Lenis({
      lerp: SMOOTH_SCROLL_LERP,
      wheelMultiplier: WHEEL_MULTIPLIER,
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    const onTick = (time: number) => lenis.raf(time * 1000);
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(onTick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [enabled]);

  return lenisRef;
}
