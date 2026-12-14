import type { Profile } from '@/types/content';

export const profile: Profile = {
  name: 'Aayush Garg',
  roles: ['Software Engineer', 'Full-Stack Developer (MERN)', 'Open to SDE Internships'],
  headline: 'I build resilient backend systems.',
  intro:
    'I architect reliable backend systems, secure REST APIs and production-ready full-stack applications built to scale.',
  currently:
    'Currently building BulkFlow, a pipeline that processes thousands of records without ever blocking a request.',
  location: 'Ghaziabad, India',
  email: 'aayushgarg301@gmail.com',
  facts: ['Backend-leaning full-stack', 'DSA in Java', 'Queues & background workers'],
  about: [
    "I'm a Computer Science student and full-stack developer, and the part of software I enjoy most is the backend: authentication, job queues and database design. It's the work nobody sees in a screenshot, and it decides whether an app holds up once real people start using it.",
    "My stack is MERN (MongoDB, Express.js, React.js, Node.js), but what I care about is the design underneath, not the framework. In practice that means permissions checked in one place instead of scattered across controllers, slow work handed to background workers instead of making users wait on a request, and input validated at the edge, where it enters the system.",
    "I practice Data Structures and Algorithms in Java to keep my sense for time and space complexity sharp. I'm also learning Docker and CI/CD with GitHub Actions, so what I build can get from my laptop to production without surprises.",
  ],
  principles: [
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
  contactPitch:
    "I'm looking for software engineering internships, and I'm always happy to talk about backend architecture or review something you're building.",
};
