import type { SkillCategory } from '@/types/content';

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Languages',
    order: 1,
    skills: [
      { id: 'typescript', name: 'TypeScript', projects: ['superpay', 'veap'] },
      { id: 'javascript', name: 'JavaScript', projects: ['bulkflow', 'okla'] },
      { id: 'java', name: 'Java', projects: [], note: 'Primary language for DSA & competitive programming' },
      { id: 'sql', name: 'SQL', projects: ['superpay'] },
      { id: 'c', name: 'C', projects: [] },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    order: 2,
    skills: [
      { id: 'react', name: 'React', projects: ['bulkflow', 'superpay', 'okla', 'veap'] },
      { id: 'nextjs', name: 'Next.js', projects: ['superpay'] },
      { id: 'html5', name: 'HTML5', projects: ['bulkflow', 'superpay', 'okla', 'veap'] },
      { id: 'css3', name: 'CSS3', projects: ['bulkflow', 'superpay', 'okla', 'veap'] },
      { id: 'tailwind', name: 'Tailwind CSS', projects: ['okla'] },
      { id: 'vite', name: 'Vite', projects: ['veap'] },
      { id: 'responsive-design', name: 'Responsive Design', projects: ['bulkflow', 'superpay', 'okla', 'veap'] },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    order: 3,
    skills: [
      { id: 'nodejs', name: 'Node.js', projects: ['bulkflow', 'superpay', 'okla', 'veap'] },
      { id: 'expressjs', name: 'Express.js', projects: ['bulkflow', 'superpay', 'okla', 'veap'] },
      { id: 'rest-api', name: 'REST API Design', projects: ['bulkflow', 'superpay', 'okla', 'veap'] },
      { id: 'jwt', name: 'JWT Auth', projects: ['okla'] },
      { id: 'rbac', name: 'Role-Based Authorization', projects: ['okla', 'veap'] },
      { id: 'bullmq', name: 'BullMQ', projects: ['bulkflow'] },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    order: 4,
    skills: [
      { id: 'postgresql', name: 'PostgreSQL', projects: ['superpay'] },
      { id: 'mongodb', name: 'MongoDB', projects: ['bulkflow', 'okla', 'veap'] },
      { id: 'redis', name: 'Redis', projects: ['bulkflow'] },
      { id: 'mysql', name: 'MySQL', projects: [] },
    ],
  },
  {
    id: 'devops',
    title: 'Tools & DevOps',
    order: 5,
    skills: [
      { id: 'git', name: 'Git', projects: ['bulkflow', 'superpay', 'okla', 'veap'] },
      { id: 'github', name: 'GitHub', projects: ['bulkflow', 'superpay', 'okla', 'veap'] },
      { id: 'docker', name: 'Docker', projects: [] },
      { id: 'github-actions', name: 'GitHub Actions', projects: [] },
      { id: 'cicd', name: 'CI/CD', projects: [] },
      { id: 'npm', name: 'npm', projects: ['bulkflow', 'superpay', 'okla', 'veap'] },
    ],
  },
  {
    id: 'core-cs',
    title: 'Core CS',
    order: 6,
    skills: [
      { id: 'data-structures', name: 'Data Structures', projects: [] },
      { id: 'algorithms', name: 'Algorithms', projects: [] },
      { id: 'oop', name: 'OOP', projects: ['okla'] },
      { id: 'complexity', name: 'Time & Space Complexity', projects: [] },
      { id: 'os', name: 'Operating Systems', projects: [] },
      { id: 'cn', name: 'Computer Networks', projects: [] },
      { id: 'dbms', name: 'Database Management Systems', projects: ['superpay', 'okla'] },
    ],
  },
];
