import type { Project } from '@/types/content';

export const projects: Project[] = [
  {
    name: 'Okla',
    kind: 'Learning management system',
    stack: ['MongoDB', 'Express', 'React', 'Node.js'],
    points: [
      'Modular backend covering auth, courses, sections, lessons, enrollments, progress and reviews.',
      'JWT authentication, password hashing and role-based authorization.',
      'Feature-based modules: models, validation, services, controllers and routes.',
    ],
  },
  {
    name: 'FlashMart',
    kind: 'Flash sale platform',
    stack: ['MongoDB', 'Express', 'React', 'Node.js'],
    points: [
      'Countdown timers, promotional banners and product displays backed by REST APIs.',
      'Responsive UI with a structure that keeps the backend easy to scale.',
    ],
  },
  {
    name: 'BulkFlow',
    kind: 'Work in progress',
    status: 'In progress',
    stack: ['TypeScript', 'Node.js'],
    points: ['Currently being built. Details will land here as it takes shape.'],
  },
];
