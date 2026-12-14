import type { Highlight } from '@/types/content';

export const highlights: Highlight[] = [
  {
    title: 'Shipped a production-grade LMS backend, solo',
    period: '2026',
    text: 'Designed and built a complete learning-management backend (authentication, course management, enrollments, progress tracking and reviews) as independent, self-contained feature modules rather than one tangled codebase.',
  },
  {
    title: 'Replaced a blocking request with a real processing pipeline',
    period: '2026',
    text: 'Rebuilt a synchronous upload flow into a queue-and-worker architecture with retries and live progress reporting: the piece of system design most student projects skip entirely.',
  },
  {
    title: 'Disciplined DSA practice in Java',
    period: 'Ongoing',
    text: 'Consistent problem solving on LeetCode, focused on constraint analysis and edge cases, and on choosing the right time and space trade-off deliberately rather than taking the first solution that passes.',
  },
];
