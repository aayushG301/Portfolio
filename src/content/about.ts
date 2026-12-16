import type { AboutContent } from '@/types/content';

export const about: AboutContent = {
  eyebrow: 'About & Identity',
  heading: 'Understanding systems from the inside out.',
  paragraphs: [
    "I'm a Computer Science student and full-stack developer, and the part of software I enjoy most is the backend: authentication, job queues and database design. It's the work nobody sees in a screenshot, and it decides whether an app holds up once real people start using it.",
    'My day-to-day stack is Node.js and Express with React or Next.js, on MongoDB or PostgreSQL, with Redis behind the queues. But what I care about is the design underneath, not the framework. In practice that means permissions checked in one place instead of scattered across controllers, slow work handed to background workers instead of making users wait on a request, and input validated at the edge, where it enters the system.',
    "I practice Data Structures and Algorithms in Java to keep my sense for time and space complexity sharp, and I compete on CodeChef and Codeforces. I'm also learning Docker and CI/CD with GitHub Actions, so what I build can get from my laptop to production without surprises.",
  ],
  howIBuild: [
    {
      title: 'Authorization, enforced once',
      text: 'Access rules live in one place, not scattered through controllers.',
    },
    {
      title: 'Background work stays in the background',
      text: 'Queues and workers handle long jobs so requests never block.',
    },
    {
      title: 'Validation at the edge',
      text: 'Input is checked where it enters the system, not sprinkled through the code.',
    },
  ],
  exploring: ['System Design', 'Distributed Systems', 'Docker & CI/CD', 'AWS'],
  interests: [
    'Software Development',
    'Full-Stack Development',
    'UI/UX Exploration',
    'Cricket',
    'Table Tennis',
  ],
  annotations: [
    { label: 'Focus', value: 'Full-Stack & Backend Engineering' },
    { label: 'Practice', value: 'DSA in Java · Competitive Programming' },
    { label: 'Location', value: 'Ghaziabad, India' },
  ],
};
