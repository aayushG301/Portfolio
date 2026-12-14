import type { ExperienceEntry } from '@/types/content';

export const experience: ExperienceEntry[] = [
  {
    period: '2025 – Present',
    title: 'Independent projects',
    organisation: 'Self-directed',
    points: [
      'Designed and shipped three full-stack applications end to end, each with a deliberate bias toward backend architecture over surface-level CRUD.',
      "Worked with queues, background workers, authorization models and REST API design: the infrastructure decisions that don't show up in a UI screenshot.",
      'Containerised projects with Docker and automated checks with GitHub Actions, closing the gap between local development and something that ships.',
    ],
  },
  {
    period: 'Aug 2024 – May 2028',
    title: 'B.Tech, Computer Science and Engineering',
    organisation: 'Ajay Kumar Garg Engineering College, Ghaziabad',
    points: [
      'Coursework across data structures, algorithms, OOP and database systems.',
      'Algorithmic problem solving in Java alongside applied project work.',
    ],
  },
];
