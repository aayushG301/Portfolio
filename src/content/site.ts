import type { SiteConfig } from '@/types/content';

export const site: SiteConfig = {
  title: 'Aayush Garg — Software Engineer',
  description:
    'Portfolio of Aayush Garg — Computer Science student and Full-Stack Developer building thoughtful, reliable software systems.',
  ogImage: '/images/og/preview.webp',
  favicon: '/favicon.svg',
  enable3D: true,
  sections: [
    { id: 'home', visible: true, surface: 'dark' },
    { id: 'work', visible: true, surface: 'light' },
    { id: 'skills', visible: true, surface: 'dark' },
    { id: 'highlights', visible: true, surface: 'light' },
    { id: 'experience', visible: true, surface: 'dark' },
    { id: 'about', visible: true, surface: 'dark' },
    { id: 'contact', visible: true, surface: 'light' },
  ],
};
