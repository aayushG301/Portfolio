import { useEffect, useState } from 'react';
import type { SectionId } from '@/types/content';

interface SectionTracker {
  activeSection: SectionId;
  scrollProgress: number;
}

export function useActiveSection(sectionIds: SectionId[]): SectionTracker {
  const [activeSection, setActiveSection] = useState<SectionId>(sectionIds[0] ?? 'home');
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      setScrollProgress(progress);

      const offset = window.innerHeight * 0.35;
      let current: SectionId = sectionIds[0] ?? 'home';

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= offset) {
          current = id;
        }
      }

      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [sectionIds]);

  return { activeSection, scrollProgress };
}
