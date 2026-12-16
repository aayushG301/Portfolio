import type { Achievement } from '@/types/content';

export const achievements: Achievement[] = [
  {
    id: 'competitive-programming',
    title: 'Competitive programming',
    value: '1590 / 1311',
    description:
      '1590 rating on CodeChef (2★) and Pupil on Codeforces (1311): solving problems under time pressure, where choosing the right approach quickly matters as much as getting it right.',
    date: 'Ongoing',
    visible: true,
    order: 1,
    link: 'https://www.codechef.com/users/aayush_301',
  },
  {
    id: 'leetcode',
    title: '300+ LeetCode problems solved',
    value: '300+',
    description:
      'Consistent Data Structures and Algorithms practice in Java, focused on constraint analysis and edge cases, and on choosing the right time and space trade-off deliberately rather than taking the first solution that passes.',
    date: 'Ongoing',
    visible: true,
    order: 2,
    link: 'https://leetcode.com/u/AayushGarg301/',
  },
  {
    id: 'flagfilter-pr',
    title: 'Open-source contribution to flagfilter',
    value: 'PR #236',
    description:
      'Added explicit width and height to dynamically generated flag images so browsers can reserve space before they load, preventing layout shift. The dimensions are defined once and reused, not hard-coded into templates.',
    date: 'Pull request #236',
    visible: true,
    order: 3,
    link: 'https://github.com/matalve/flagfilter/pull/236',
  },
];
