import { useEffect, useState } from 'react';

export interface ViewportSize {
  w: number;
  h: number;
}

const measure = (): ViewportSize => ({
  w: document.documentElement.clientWidth,
  h: window.innerHeight,
});

/**
 * Viewport size, debounced. Small height changes (mobile browser toolbars sliding away)
 * are ignored so the whole scroll story is not rebuilt on every swipe.
 */
export function useViewportSize(debounceMs = 180): ViewportSize {
  const [size, setSize] = useState<ViewportSize>(measure);

  useEffect(() => {
    let timer: number | undefined;
    const onResize = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        const next = measure();
        setSize((prev) =>
          prev.w === next.w && Math.abs(prev.h - next.h) < 90 ? prev : next,
        );
      }, debounceMs);
    };
    window.addEventListener('resize', onResize);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('resize', onResize);
    };
  }, [debounceMs]);

  return size;
}
