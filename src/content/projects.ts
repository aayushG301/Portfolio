import type { Project } from '@/types/content';

export const projects: Project[] = [
  {
    id: 'bulkflow',
    slug: 'bulkflow',
    title: 'BulkFlow',
    category: 'Background data-processing pipeline · 2026 · Solo, end to end',
    description:
      'Turns messy spreadsheets into clean, enriched data in the background, with retries, progress tracking and zero timeouts.',
    longDescription: 'Processes thousands of records without ever blocking a request.',
    status: 'completed',
    statusNote: 'Processes thousands of records without ever blocking a request.',
    featured: true,
    visible: true,
    order: 1,
    technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'Redis', 'BullMQ'],
    features: [
      'A queue-and-worker architecture (BullMQ on Redis): the API accepts the upload and enqueues the work, and background workers process it.',
      'Automatic retries, so a transient failure does not lose a record.',
      'Live progress reporting, so the user can watch a job advance instead of waiting on a request.',
      'React interface, Express API and MongoDB for persistence.',
    ],
    problem:
      'Processing a large spreadsheet inside the request that uploads it holds the connection open and risks timeouts. BulkFlow takes that work out of the request path entirely.',
    solution:
      'A queue-and-worker architecture (BullMQ on Redis): the API accepts the upload and enqueues the work, and background workers process it with automatic retries and live progress reporting.',
    engineeringDecisions: [
      'A queue-and-worker architecture (BullMQ on Redis): the API accepts the upload and enqueues the work, and background workers process it.',
      'Automatic retries, so a transient failure does not lose a record.',
      'Live progress reporting, so the user can watch a job advance instead of waiting on a request.',
      'React interface, Express API and MongoDB for persistence.',
    ],
    outcomes: [
      'Requests return immediately, however large the file.',
      'Failures are retried and progress is visible while a job runs.',
    ],
    demoType: 'lms-architecture',
    architectureModules: [
      {
        id: 'upload-api',
        title: 'Upload & Enqueue API',
        layer: 'domain',
        summary: 'Accepts spreadsheet uploads and enqueues jobs without blocking the HTTP request.',
        responsibilities: [
          'Validates incoming spreadsheet uploads',
          'Enqueues background jobs onto BullMQ',
          'Returns immediate job acknowledgement to the client',
        ],
      },
      {
        id: 'queue-workers',
        title: 'BullMQ Workers & Retries',
        layer: 'infrastructure',
        summary: 'Processes thousands of records asynchronously on Redis with automatic retries.',
        responsibilities: [
          'Executes record parsing and enrichment off the request path',
          'Retries transient failures automatically without losing records',
          'Isolates heavy processing from API responsiveness',
        ],
      },
      {
        id: 'progress-persistence',
        title: 'Progress & Persistence',
        layer: 'progress',
        summary: 'Tracks live job advancement and persists enriched data in MongoDB.',
        responsibilities: [
          'Publishes live progress updates for active jobs',
          'Persists cleaned and enriched records in MongoDB',
          'Surfaces job status to the React interface',
        ],
      },
    ],
    repositoryUrl: 'https://github.com/aayushG301/BulkFlow',
  },
  {
    id: 'superpay',
    slug: 'superpay',
    title: 'SuperPay',
    category: 'Simulated digital payments platform · 2026 · Solo, end to end',
    description:
      'A simulated digital payment platform, built as a mini payments core to practise the structure and correctness that payment systems demand.',
    longDescription: 'A payments platform where the money is simulated and the engineering is real.',
    status: 'completed',
    statusNote: 'A payments platform where the money is simulated and the engineering is real.',
    featured: true,
    visible: true,
    order: 2,
    technologies: ['TypeScript', 'Next.js', 'React', 'Node.js', 'Express', 'PostgreSQL'],
    features: [
      'Designed before it was coded: the architecture is documented in a versioned design.md that guided the build.',
      'A TypeScript API on Node.js and Express, with PostgreSQL as the database and the schema managed through SQL migrations.',
      'A Next.js and React front end on top of the API.',
      'Everything runs on simulated money, so payment flows can be exercised end to end without real-world risk.',
    ],
    problem:
      'Payment systems have very little room for error: every transfer has to be accurate and traceable. SuperPay is a safe sandbox, running on simulated money, for designing and testing that core.',
    solution:
      'Designed in a versioned design.md first, then implemented as a TypeScript API on Node.js and Express with PostgreSQL (schema managed via SQL migrations) and a Next.js + React front end.',
    engineeringDecisions: [
      'Designed before it was coded: the architecture is documented in a versioned design.md that guided the build.',
      'A TypeScript API on Node.js and Express, with PostgreSQL as the database and the schema managed through SQL migrations.',
      'A Next.js and React front end on top of the API.',
      'Everything runs on simulated money, so payment flows can be exercised end to end without real-world risk.',
    ],
    outcomes: [
      'A working mini payments core with a web interface, built on simulated money.',
      'A clear example of planning a system on paper first, then implementing it in TypeScript and PostgreSQL.',
    ],
    demoType: 'lms-architecture',
    architectureModules: [
      {
        id: 'design-spec',
        title: 'Architecture & Design Spec',
        layer: 'infrastructure',
        summary: 'Versioned design.md specification that guided the system before implementation.',
        responsibilities: [
          'Documents core payment flows and invariants upfront',
          'Defines traceable transfer states on simulated money',
          'Aligns API contracts with database schema design',
        ],
      },
      {
        id: 'payments-api',
        title: 'TypeScript Payments API',
        layer: 'domain',
        summary: 'Node.js and Express API enforcing structured, traceable simulated transfers.',
        responsibilities: [
          'Handles simulated payment and transfer workflows',
          'Enforces type-safe request and response contracts',
          'Keeps transfer operations traceable end to end',
        ],
      },
      {
        id: 'postgres-migrations',
        title: 'PostgreSQL & SQL Migrations',
        layer: 'progress',
        summary: 'Relational persistence layer with schema managed through SQL migrations.',
        responsibilities: [
          'Manages schema evolution via versioned SQL migrations',
          'Stores account balances and transfer records',
          'Supports the Next.js and React front end',
        ],
      },
    ],
    repositoryUrl: 'https://github.com/aayushG301/SuperPay',
  },
  {
    id: 'okla',
    slug: 'okla',
    title: 'Okla',
    category: 'Learning management system · 2026 · Solo, end to end',
    description:
      'A production-grade LMS where the permission model is as rigorous as the UI: three roles, one authorization system, zero shortcuts.',
    longDescription: 'Every course is a path, not a page.',
    status: 'completed',
    statusNote: 'Every course is a path, not a page.',
    featured: true,
    visible: true,
    order: 3,
    technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS', 'Zod'],
    features: [
      'Role-based authorization enforced in one place rather than inside individual controllers: three roles, one authorization system.',
      'JWT authentication with password hashing, and requests validated at the edge with Zod.',
      'A full course model: courses, sections and lessons, with student enrollment, lesson completion and progress tracking.',
      'Reviews with rating aggregation.',
      'Feature-based backend modules, each with its own models, validation, services, controllers and routes.',
    ],
    problem:
      'A learning platform serves several kinds of users with very different powers. Without one clear permission model, access rules scatter across the codebase and become hard to trust.',
    solution:
      'Role-based authorization enforced in one place rather than inside individual controllers, JWT authentication with password hashing, Zod edge validation, and feature-based backend modules.',
    architectureModules: [
      {
        id: 'auth',
        title: 'Authentication',
        layer: 'auth',
        summary: 'Secures identity and enforces role-based access across the API.',
        responsibilities: [
          'JWT token issuance & verification',
          'Password hashing before persistence',
          'Centralised role-based authorisation guards',
        ],
        endpoints: ['POST /api/auth/register', 'POST /api/auth/login', 'GET /api/auth/me'],
        files: ['auth.routes.js', 'auth.controller.js', 'auth.service.js', 'auth.middleware.js'],
      },
      {
        id: 'courses',
        title: 'Course Management',
        layer: 'domain',
        summary: 'Models structured learning content across courses, sections and lessons.',
        responsibilities: [
          'Course creation & metadata management',
          'Ordered sections & lesson hierarchies',
          'Zod validation at route boundaries',
        ],
        endpoints: ['GET /api/courses', 'POST /api/courses', 'POST /api/courses/:id/sections'],
        files: ['course.model.js', 'section.model.js', 'lesson.model.js', 'course.service.js'],
      },
      {
        id: 'progress',
        title: 'Learning Progress',
        layer: 'progress',
        summary: 'Tracks student enrollments, lesson completions and overall course progress.',
        responsibilities: [
          'Enrollment state management',
          'Per-lesson completion recording',
          'Computed completion percentage',
        ],
        endpoints: ['POST /api/enrollments', 'PATCH /api/progress/complete', 'GET /api/enrollments/me'],
        files: ['enrollment.model.js', 'enrollment.service.js', 'progress.controller.js'],
      },
      {
        id: 'reviews',
        title: 'Reviews & Ratings',
        layer: 'engagement',
        summary: 'Collects student feedback and aggregates course ratings.',
        responsibilities: [
          'Review submission & ownership checks',
          'Average rating aggregation per course',
          'Validated rating bounds',
        ],
        endpoints: ['POST /api/courses/:id/reviews', 'GET /api/courses/:id/reviews'],
        files: ['review.model.js', 'review.service.js', 'review.validation.js'],
      },
    ],
    engineeringDecisions: [
      'Role-based authorization enforced in one place rather than inside individual controllers: three roles, one authorization system.',
      'JWT authentication with password hashing, and requests validated at the edge with Zod.',
      'Feature-based backend modules, each with its own models, validation, services, controllers and routes.',
    ],
    outcomes: [
      'A complete LMS backend covering authentication, course management, enrollments, progress tracking and reviews.',
      'Self-contained feature modules, so a change in one feature stays in that feature.',
    ],
    demoType: 'lms-architecture',
    demoUrl: 'https://okla-lms.netlify.app/',
    repositoryUrl: 'https://github.com/aayushG301/Okla',
  },
  {
    id: 'veap',
    slug: 'veap',
    title: 'VEAP',
    category: 'Verified Emergency Access Protocol · 2026 · Full-stack build',
    description:
      "A QR-based emergency health ID. Responders scan a code to reach a patient's critical medical information, and three access levels decide who sees what.",
    longDescription: 'Emergency medical access, one QR scan away.',
    status: 'Hackathon',
    statusNote: 'Emergency medical access, one QR scan away.',
    featured: true,
    visible: true,
    order: 4,
    technologies: ['React', 'Vite', 'TypeScript', 'Node.js', 'Express', 'MongoDB'],
    features: [
      'Three access levels, so the more sensitive the information, the stronger the verification.',
      'Level 2 adds OTP verification. Level 3 sits behind simulated hospital IDs in the demo, so the most sensitive record is visibly protected.',
      'An Express and TypeScript API on MongoDB, with a React and Vite front end.',
      'A FastAPI service for machine-learning features is planned but not part of the live demo.',
    ],
    problem:
      "In an emergency, responders need a patient's critical details immediately. But medical data is private: open access is unsafe, and locked-down access is too slow.",
    solution:
      'Three tiered access levels (open emergency summary, OTP-verified Level 2, and simulated hospital-ID-gated Level 3) served by an Express + TypeScript API on MongoDB with a React + Vite front end.',
    engineeringDecisions: [
      'Three access levels, so the more sensitive the information, the stronger the verification.',
      'Level 2 adds OTP verification. Level 3 sits behind simulated hospital IDs in the demo, so the most sensitive record is visibly protected.',
      'An Express and TypeScript API on MongoDB, with a React and Vite front end.',
      'A FastAPI service for machine-learning features is planned but not part of the live demo.',
    ],
    outcomes: [
      'A hackathon prototype of the full flow, from QR scan to the protected medical record.',
      'An access model where speed and privacy are balanced by design, not by chance.',
    ],
    demoType: 'lms-architecture',
    architectureModules: [
      {
        id: 'qr-level-1',
        title: 'QR Scan & Level 1 Access',
        layer: 'domain',
        summary: 'Immediate emergency health ID entry point via QR scan for responders.',
        responsibilities: [
          'Provides instant access to critical baseline medical info',
          'Routes responders from QR scan to tiered verification',
          'Built with React and Vite for fast mobile rendering',
        ],
      },
      {
        id: 'otp-level-2',
        title: 'Level 2 · OTP Verification',
        layer: 'auth',
        summary: 'Adds OTP verification before revealing more sensitive medical details.',
        responsibilities: [
          'Gates intermediate medical records behind OTP checks',
          'Balances emergency speed with patient privacy',
          'Enforced by the Express and TypeScript API',
        ],
      },
      {
        id: 'hospital-level-3',
        title: 'Level 3 · Hospital ID Gate',
        layer: 'infrastructure',
        summary: 'Protects the most sensitive records behind simulated hospital IDs in the demo.',
        responsibilities: [
          'Restricts highest-sensitivity records to verified hospital IDs',
          'Persists emergency health profiles in MongoDB',
          'Separates planned FastAPI ML features from the live demo',
        ],
      },
    ],
    repositoryUrl: 'https://github.com/aayushG301/VEAP',
  },
];
