import type { Profile } from '@/types/content';

export const profile: Profile = {
  name: 'Aayush Garg',
  monogram: 'AG',
  role: 'Software Engineer · Full-Stack & Backend Developer · Open to SDE Internships',
  roles: ['Software Engineer', 'Full-Stack & Backend Developer', 'Open to SDE Internships'],
  shortTitle: 'Software Engineer',
  location: 'Ghaziabad, India',
  heroEyebrow: "Hello, Welcome · Let's start with who I am.",
  heroHeadline: ['I build backend systems that hold up under real users.'],
  introduction:
    "I'm a Computer Science student who likes the parts of software people never see: authentication, job queues and database design. I build secure REST APIs and full-stack apps, and I care most about how they behave when things go wrong.",
  currently:
    'Recently shipped: BulkFlow, which turns huge spreadsheets into clean data in the background without a single timeout, and SuperPay, a payments platform built around simulated money.',
  chips: ['Backend-leaning full-stack', 'CodeChef 1590 (2★)', 'Codeforces Pupil (1311)'],
  portrait: '/images/profile/portrait.jpg',
  showPortrait: true,
  /** Disabled by default unless availability status is explicitly enabled. */
  showAvailability: false,
  availabilityText: '',
};
