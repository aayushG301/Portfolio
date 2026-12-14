import type { Project } from '@/types/content';

/**
 * Each project is told as a short case study: the problem, how it was built, what it delivers.
 * Add a url to any link and it appears on the project screen; empty urls stay hidden.
 */
export const projects: Project[] = [
  {
    name: 'BulkFlow',
    tagline: 'Processes thousands of records without ever blocking a request.',
    status: 'In progress',
    year: '2026',
    kind: 'Background data-processing pipeline',
    role: 'Solo, end to end',
    summary:
      'Turns messy spreadsheets into clean, enriched data in the background, with retries, progress tracking and zero timeouts.',
    problem:
      'Processing a large spreadsheet inside the request that uploads it holds the connection open and risks timeouts. BulkFlow takes that work out of the request path entirely.',
    approach: [
      'A queue-and-worker architecture (BullMQ on Redis): the API accepts the upload and enqueues the work, and background workers process it.',
      'Automatic retries, so a transient failure does not lose a record.',
      'Live progress reporting, so the user can watch a job advance instead of waiting on a request.',
      'React interface, Express API and MongoDB for persistence.',
    ],
    outcome: [
      'Requests return immediately, however large the file.',
      'Failures are retried and progress is visible while a job runs.',
    ],
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Redis', 'BullMQ'],
    links: [
      { label: 'Source code', url: '' },
      { label: 'Case study', url: '' },
    ],
  },
  {
    name: 'Okla',
    tagline: 'Every course is a path, not a page.',
    status: 'Shipped',
    year: '2026',
    kind: 'Learning management system',
    role: 'Solo, end to end',
    summary:
      'A production-grade LMS where the permission model is as rigorous as the UI: three roles, one authorization system, zero shortcuts.',
    problem:
      'A learning platform serves several kinds of users with very different powers. Without one clear permission model, access rules scatter across the codebase and become hard to trust.',
    approach: [
      'Role-based authorization enforced in one place rather than inside individual controllers: three roles, one authorization system.',
      'JWT authentication with password hashing, and requests validated at the edge with Zod.',
      'A full course model: courses, sections and lessons, with student enrollment, lesson completion and progress tracking.',
      'Reviews with rating aggregation.',
      'Feature-based backend modules, each with its own models, validation, services, controllers and routes.',
    ],
    outcome: [
      'A complete LMS backend covering authentication, course management, enrollments, progress tracking and reviews.',
      'Self-contained feature modules, so a change in one feature stays in that feature.',
    ],
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS', 'Zod'],
    links: [
      { label: 'Live demo', url: '' },
      { label: 'Source code', url: '' },
      { label: 'Case study', url: '' },
    ],
  },
  {
    name: 'FlashMart',
    tagline: 'Countdown-driven sales that never lie about the time left.',
    status: 'Shipped',
    year: '2025',
    kind: 'Flash-sale storefront',
    role: 'Solo, end to end',
    summary:
      'A flash-sale storefront where the countdown is backed by the server, not the browser clock, so the sale is exactly as open as it claims to be.',
    problem:
      "A countdown that runs on the visitor's own clock can drift or be changed, so a page can show a sale as open after it has closed.",
    approach: [
      'The countdown is driven by server time rather than the browser clock.',
      'Product displays and promotional banners served through REST APIs backed by MongoDB.',
      'React interface with countdown timers, built responsive with clean UI and UX.',
      'Structured for maintainability and scalable backend workflows.',
    ],
    outcome: [
      'Every visitor sees the same, accurate time left, whatever their device clock says.',
      'A full-stack storefront from the database to the interface.',
    ],
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'REST API'],
    links: [
      { label: 'Live demo', url: '' },
      { label: 'Source code', url: '' },
      { label: 'Case study', url: '' },
    ],
  },
];
