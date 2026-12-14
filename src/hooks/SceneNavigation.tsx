import { createContext, useContext } from 'react';
import type { SceneId } from '@/types/content';

type Navigate = (id: SceneId) => void;

/** Lets any screen jump to another scene (for example a "View projects" button). */
export const SceneNavigationContext = createContext<Navigate>(() => {});

export function useSceneNavigation(): Navigate {
  return useContext(SceneNavigationContext);
}
