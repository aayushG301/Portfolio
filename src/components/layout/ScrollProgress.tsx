import { useEffect, useRef } from 'react';
import { ScrollTrigger } from '@/lib/gsap';
import s from './ScrollProgress.module.css';

/** Thin line along the top edge showing how far through the page the reader is. */
export function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;
    const trigger = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => {
        bar.style.transform = `scaleX(${self.progress})`;
      },
    });
    return () => trigger.kill();
  }, []);

  return <div ref={barRef} className={s.bar} aria-hidden="true" />;
}
