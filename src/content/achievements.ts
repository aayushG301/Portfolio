import type { Achievement } from '@/types/content';

export const achievements: Achievement[] = [
  {
    id: 'leetcode',
    title: 'LeetCode Problems Solved',
    value: '300+',
    description: 'Consistent Data Structures and Algorithms practice in Java.',
    visible: true,
    order: 1,
    link: 'https://leetcode.com/u/AayushGarg301',
  },
  {
    id: 'codechef',
    title: 'CodeChef Rating',
    value: '1500+',
    description: 'Competitive programming rating under timed problem-solving constraints.',
    visible: true,
    order: 2,
    link: '',
  },
];
