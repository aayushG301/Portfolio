import type { ProfileLink } from '@/types/content';

/**
 * Add your URLs here. Entries with an empty url are hidden automatically,
 * so nothing on the site ever points to a broken link.
 */
export const profileLinks: ProfileLink[] = [
  { label: 'GitHub', url: '' },
  { label: 'LinkedIn', url: '' },
  { label: 'LeetCode', url: '' },
  { label: 'Codeforces', url: '' },
  { label: 'CodeChef', url: '' },
];

/** File lives in /public, so it is served from the site root. */
export const resumeUrl = '/Aayush_Garg_Resume.pdf';
