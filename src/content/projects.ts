import type { Project } from '@/types/content';

/**
 * Central project registry.
 * Add a new project object here to display it automatically in Selected Work
 * and link it from the interactive Skills Capability Map.
 */
export const projects: Project[] = [
  {
    id: 'lms',
    slug: 'learning-management-system',
    title: 'Learning Management System',
    category: 'Full-Stack Platform · MERN',
    description:
      'A full-stack learning platform with JWT authentication, role-based authorisation, structured courses, progress tracking and course reviews.',
    longDescription:
      'Designed around clean backend boundaries and a feature-based modular architecture. Every domain—authentication, courses, enrolments, and reviews—is separated into dedicated models, validation layers, services, controllers and routes.',
    status: 'completed',
    featured: true,
    visible: true,
    order: 1,
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'REST API'],
    features: [
      'JWT authentication & password hashing',
      'Role-based authorisation middleware',
      'Courses, sections & lessons hierarchy',
      'Student enrolments & lesson completion tracking',
      'Course reviews & rating aggregation',
      'Validated REST API workflows',
    ],
    problem:
      'Learning platforms serve distinct user roles with different permissions and deeply nested course content. Without clear module boundaries, authorisation checks and business rules quickly tangle across controllers.',
    solution:
      'Organised the Express backend into self-contained feature modules—each owning its Mongoose models, request validation, service logic, controllers and routes—with centralised JWT verification and role-based access control.',
    contribution: 'Solo end-to-end architecture, backend API design, and React frontend.',
    architecture:
      'Feature-based Express.js + MongoDB backend paired with a React.js client. Requests pass through validation and role-based authorisation before reaching service layers.',
    architectureModules: [
      {
        id: 'auth',
        title: 'Authentication',
        layer: 'auth',
        summary: 'Secures identity and enforces role-based access across the API.',
        responsibilities: [
          'JWT token issuance & verification',
          'Password hashing before persistence',
          'Role-based authorisation guards',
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
          'Input validation at route boundaries',
        ],
        endpoints: ['GET /api/courses', 'POST /api/courses', 'POST /api/courses/:id/sections'],
        files: ['course.model.js', 'section.model.js', 'lesson.model.js', 'course.service.js'],
      },
      {
        id: 'progress',
        title: 'Learning Progress',
        layer: 'progress',
        summary: 'Tracks student enrolments, lesson completions and overall course progress.',
        responsibilities: [
          'Enrolment state management',
          'Per-lesson completion recording',
          'Computed completion percentage',
        ],
        endpoints: ['POST /api/enrolments', 'PATCH /api/progress/complete', 'GET /api/enrolments/me'],
        files: ['enrolment.model.js', 'enrolment.service.js', 'progress.controller.js'],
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
      'Separated controllers from services so HTTP concerns stay decoupled from business logic.',
      'Enforced validation layers before controller execution to reject malformed payloads early.',
      'Structured feature directories instead of global type-only folders for easier maintenance.',
    ],
    challenges: [
      'Keeping progress percentages consistent when lessons are added or updated.',
      'Preventing duplicate enrolments and ensuring only enrolled students can submit reviews.',
    ],
    outcomes: [
      'Complete REST API covering authentication, courses, sections, lessons, enrolments, progress and reviews.',
      'Modular backend structure ready for independent feature evolution.',
    ],
    demoType: 'lms-architecture',
    coverImage: '/images/projects/lms/cover.webp',
  },
  {
    id: 'game-of-life',
    slug: 'conways-game-of-life',
    title: "Conway's Game of Life",
    category: 'Interactive Simulation · Cellular Automaton',
    description:
      "An interactive implementation of Conway's cellular automaton featuring a 30 × 30 grid, live cell toggling, generation stepping, randomisation and adjustable simulation speed.",
    longDescription:
      'Currently in active development. Explores deterministic state transitions, grid rendering performance, and intuitive simulation controls on a 30 × 30 cellular lattice.',
    status: 'in-progress',
    statusNote: 'In active development — interactive 30 × 30 simulation prototype embedded below.',
    featured: true,
    visible: true,
    order: 2,
    technologies: ['React.js', 'JavaScript', 'HTML5', 'CSS3'],
    features: [
      'Interactive 30 × 30 cellular grid',
      'Click or drag to activate & deactivate cells',
      'Start / Pause simulation loop',
      'Single-generation Step forward',
      'Randomise & Reset board states',
      'Adjustable tick speed & live generation counter',
    ],
    problem:
      'Demonstrating emergent behaviour from simple local rules requires responsive grid interaction, clear generation state, and zero-jank frame updates.',
    solution:
      'Built a clean next-generation state transition engine evaluating all 8 neighbours per cell simultaneously, paired with an interactive 30 × 30 grid and deterministic controls.',
    contribution: 'Solo design and implementation.',
    engineeringDecisions: [
      'Computed next-state buffers immutably so neighbour counts read strictly from the current generation.',
      'Bounded grid dimensions (30 × 30) for immediate readability across desktop and mobile viewports.',
    ],
    demoType: 'game-of-life',
    coverImage: '/images/projects/game-of-life/cover.webp',
  },
  {
    id: 'flagfilter',
    slug: 'flagfilter-open-source',
    title: 'Flagfilter Open-Source Contribution',
    category: 'Open Source · Pull Request #236',
    description:
      'Contributed PR #236 ("Add dimensions to language flag images") to matalve/flagfilter, adding explicit width and height attributes to dynamically generated flag markup.',
    longDescription:
      'Identified and resolved missing explicit image dimensions on dynamically rendered language flag icons while preserving original aspect ratios and existing image endpoints.',
    status: 'completed',
    statusNote: 'Pull Request #236 submitted to matalve/flagfilter.',
    featured: true,
    visible: true,
    order: 3,
    technologies: ['JavaScript', 'HTML5', 'Git', 'GitHub'],
    features: [
      'Added language flag dimensions in js/i18n.js',
      'Imported dimensions into js/language-picker.js',
      'Added explicit width and height attributes to generated <img> markup',
      'Preserved image proportions and existing image endpoints',
    ],
    problem:
      'Dynamically generated language flag <img> elements lacked explicit width and height attributes, preventing browsers from reserving layout space before images decoded.',
    solution:
      'Defined explicit flag dimensions in js/i18n.js, imported them in js/language-picker.js, and injected width and height attributes into the generated flag image markup without altering endpoints or proportions.',
    contribution: 'Authored and submitted Pull Request #236 ("Add dimensions to language flag images").',
    engineeringDecisions: [
      'Centralised dimension metadata in js/i18n.js rather than hardcoding magic numbers in DOM templates.',
      'Preserved existing image endpoints and aspect ratios to avoid visual regressions.',
    ],
    outcomes: [
      'Targeted, minimal diff across js/i18n.js and js/language-picker.js.',
      'Explicit intrinsic dimensions supplied on every generated flag image.',
    ],
    demoType: 'flagfilter-diff',
    coverImage: '/images/projects/flagfilter/cover.webp',
    repositoryUrl: 'https://github.com/matalve/flagfilter',
    contributionUrl: 'https://github.com/matalve/flagfilter/pull/236',
  },
  {
    id: 'flash-sale',
    slug: 'flash-sale-platform',
    title: 'Flash Sale Frontend Platform',
    category: 'Frontend Storefront · E-Commerce UI',
    description:
      'A responsive flash-sale storefront featuring live countdown timers, promotional banners, product displays and reusable React components.',
    longDescription:
      'Built with reusable React components to present time-sensitive promotional drops, clean product cards, and responsive layouts across screen sizes.',
    status: 'completed',
    featured: false,
    visible: true,
    order: 4,
    technologies: ['React.js', 'JavaScript', 'HTML5', 'CSS3'],
    features: [
      'Responsive storefront layout',
      'Live countdown timers',
      'Promotional hero banners',
      'Reusable product display cards',
      'Interactive category filtering & quick preview',
    ],
    problem:
      'Time-limited storefronts need clear visual hierarchy so shoppers immediately see remaining sale time, pricing, and product availability without clutter.',
    solution:
      'Composed modular React components for countdown banners, product grids, and interactive filtering with responsive CSS layout rules.',
    contribution: 'Frontend architecture, component design, and responsive styling.',
    demoType: 'flash-sale-preview',
    coverImage: '/images/projects/flash-sale/cover.webp',
  },
  {
    id: 'dsa-tracker',
    slug: 'dsa-problem-tracker',
    title: 'DSA Problem Tracker',
    category: 'Team Mini-Project (4 Members)',
    description:
      'A collaborative mini-project developed by a 4-member team to organise and track Data Structures and Algorithms practice.',
    longDescription:
      'Developed as a 4-member team mini-project. Currently hidden in the portfolio configuration pending verification of individual module contributions.',
    status: 'completed',
    featured: false,
    /** Disabled in content configuration until individual contributions are verified. */
    visible: false,
    order: 5,
    technologies: ['Java', 'JavaScript', 'HTML5', 'CSS3'],
    features: ['Collaborative 4-member team project'],
    contribution: 'Team project (4 members) — individual contribution breakdown pending verification.',
    demoType: 'none',
  },
];
