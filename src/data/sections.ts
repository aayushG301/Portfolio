import type { SceneRef } from '@/types/content';

/** Navbar entries. Each id must match a label added in animations/masterTimeline.ts. */
export const sections: SceneRef[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'highlights', label: 'Highlights' },
  { id: 'contact', label: 'Contact' },
];
