import type { SceneRef } from '@/types/content';

/** Navbar entries. Each id must match a mark registered by the master timeline. */
export const sections: SceneRef[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'highlights', label: 'Highlights' },
  { id: 'contact', label: 'Contact' },
];
