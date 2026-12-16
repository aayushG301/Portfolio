import type { ExperienceEntry } from '@/types/content';

export const experience: ExperienceEntry[] = [
  {
    id: 'independent-projects',
    organisation: 'Self-directed',
    position: 'Independent projects',
    location: 'Ghaziabad, India',
    employmentType: 'Full-Stack & Backend',
    startDate: '2025',
    current: true,
    description:
      'Four full-stack projects built end to end, each starting from the hard backend problem (queues, payments, access control) and working outward to the interface. Projects are containerised with Docker and checked automatically with GitHub Actions.',
    responsibilities: [
      "BulkFlow: moved large spreadsheet processing out of the request path into a BullMQ and Redis queue, with automatic retries and live progress, so uploads return immediately and never time out.",
      "SuperPay: designed a simulated payments platform document-first (a versioned design.md), then built it on TypeScript, PostgreSQL migrations and Next.js.",
      "Okla and VEAP: made access control the core of both systems: one role-based authorization layer for a learning platform, and a three-level, OTP-protected access model for emergency medical QR codes.",
    ],
    visible: true,
    order: 1,
  },
  {
    id: 'btech-cse',
    organisation: 'Ajay Kumar Garg Engineering College, Ghaziabad',
    position: 'B.Tech, Computer Science and Engineering',
    location: 'Ghaziabad, India',
    employmentType: 'Undergraduate',
    startDate: 'Aug 2024',
    endDate: 'May 2028',
    current: false,
    description:
      'Studying how software is built to last: the theory underneath it (algorithms, data, systems) and the practice of shipping it.',
    responsibilities: [
      "Coursework: data structures, algorithms, object-oriented programming, database management systems and software engineering.",
      "Applied directly in projects: from relational schema design in SuperPay to queue-based background processing in BulkFlow.",
    ],
    visible: true,
    order: 2,
  },
];
