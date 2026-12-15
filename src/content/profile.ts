import type { Profile } from '@/types/content';

export const profile: Profile = {
  name: 'Aayush Garg',
  monogram: 'AG',
  role: 'Software Engineer | Full-Stack Developer (MERN) | Problem Solver',
  shortTitle: 'Software Engineer',
  location: 'Ghaziabad, India',
  heroEyebrow: 'SOFTWARE ENGINEERING · CREATIVE DEVELOPMENT · PROBLEM SOLVING',
  heroHeadline: ['I BUILD SYSTEMS.', 'I SOLVE PROBLEMS.', 'I KEEP EXPLORING.'],
  introduction:
    "I'm a Computer Science student and Full-Stack Developer interested in building thoughtful, reliable and useful software. I enjoy understanding how things work, solving engineering problems and turning ideas into working applications.",
  portrait: '/images/profile/portrait.jpeg',
  /** Set to true once your portrait (.jpeg, .jpg, or .webp) is placed in /public/images/profile/. */
  showPortrait: false,
  /** Disabled by default unless availability status is explicitly enabled. */
  showAvailability: false,
  availabilityText: '',
};
