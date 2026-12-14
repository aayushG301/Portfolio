import { useRef } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { SceneDots } from '@/components/layout/SceneDots';
import { ScrollProgress } from '@/components/layout/ScrollProgress';
import { Stage } from '@/components/layout/Stage';
import { SceneNavigationContext } from '@/hooks/SceneNavigation';
import { useMasterTimeline } from '@/hooks/useMasterTimeline';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useSmoothScroll } from '@/hooks/useSmoothScroll';
import { useViewportSize } from '@/hooks/useViewportSize';

export default function App() {
  const reduced = useReducedMotion();
  const size = useViewportSize();
  const stageRef = useRef<HTMLDivElement>(null);

  const lenisRef = useSmoothScroll(!reduced);
  const { activeId, goTo } = useMasterTimeline({
    stageRef,
    lenisRef,
    enabled: !reduced,
    width: size.w,
    height: size.h,
  });

  return (
    <SceneNavigationContext.Provider value={goTo}>
      <Navbar activeId={activeId} onNavigate={goTo} />
      <SceneDots activeId={activeId} onNavigate={goTo} />
      {reduced ? null : <ScrollProgress />}
      <main>
        <Stage ref={stageRef} size={size} reduced={reduced} />
      </main>
    </SceneNavigationContext.Provider>
  );
}
