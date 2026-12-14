import type { SkillGroup } from '@/types/content';

export const skills: SkillGroup[] = [
  { title: 'Languages', items: ['Java', 'JavaScript', 'TypeScript', 'SQL', 'C'] },
  {
    title: 'Frontend',
    items: ['React.js', 'Next.js', 'HTML5', 'CSS3', 'Tailwind CSS', 'Vite', 'Responsive Design'],
  },
  {
    title: 'Backend',
    items: ['Node.js', 'Express.js', 'REST API Design', 'JWT Auth', 'Role-Based Authorization', 'BullMQ', 'GraphQL'],
  },
  { title: 'Databases', items: ['MongoDB', 'MySQL', 'Redis', 'PostgreSQL'] },
  { title: 'Tools & DevOps', items: ['Git', 'GitHub', 'Docker', 'GitHub Actions', 'npm', 'AWS', 'Postman'] },
  {
    title: 'Core CS',
    items: [
      'Data Structures',
      'Algorithms',
      'OOP',
      'Time & Space Complexity',
      'Operating Systems',
      'Computer Networks',
      'Database Management Systems',
    ],
  },
];
