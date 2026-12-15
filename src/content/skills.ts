import type { SkillCategory } from '@/types/content';

/**
 * Central skill capability map.
 * Each skill's `projects` array references real project IDs from `src/content/projects.ts`.
 */
export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    order: 1,
    skills: [
      { id: 'java', name: 'Java', projects: [], note: 'Primary language for DSA & OOP' },
      { id: 'javascript', name: 'JavaScript', projects: ['lms', 'game-of-life', 'flagfilter', 'flash-sale'] },
      { id: 'sql', name: 'SQL', projects: [] },
      { id: 'c', name: 'C', projects: [] },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    order: 2,
    skills: [
      { id: 'react', name: 'React.js', projects: ['lms', 'game-of-life', 'flash-sale'] },
      { id: 'html5', name: 'HTML5', projects: ['lms', 'game-of-life', 'flagfilter', 'flash-sale'] },
      { id: 'css3', name: 'CSS3', projects: ['lms', 'game-of-life', 'flash-sale'] },
      { id: 'responsive-design', name: 'Responsive Design', projects: ['lms', 'game-of-life', 'flash-sale'] },
      { id: 'component-arch', name: 'Component-Based Architecture', projects: ['lms', 'game-of-life', 'flash-sale'] },
    ],
  },
  {
    id: 'backend',
    title: 'Backend and Database',
    order: 3,
    skills: [
      { id: 'nodejs', name: 'Node.js', projects: ['lms'] },
      { id: 'expressjs', name: 'Express.js', projects: ['lms'] },
      { id: 'mongodb', name: 'MongoDB', projects: ['lms'] },
      { id: 'mysql', name: 'MySQL', projects: [] },
      { id: 'rest-api', name: 'REST API Design', projects: ['lms'] },
    ],
  },
  {
    id: 'fullstack',
    title: 'Authentication and Full Stack',
    order: 4,
    skills: [
      { id: 'mern', name: 'MERN', projects: ['lms'] },
      { id: 'jwt', name: 'JWT Authentication', projects: ['lms'] },
      { id: 'password-hashing', name: 'Password Hashing', projects: ['lms'] },
      { id: 'rbac', name: 'Role-Based Authorisation', projects: ['lms'] },
    ],
  },
  {
    id: 'devops',
    title: 'Tools and DevOps',
    order: 5,
    skills: [
      { id: 'git', name: 'Git', projects: ['lms', 'game-of-life', 'flagfilter', 'flash-sale'] },
      { id: 'github', name: 'GitHub', projects: ['lms', 'game-of-life', 'flagfilter', 'flash-sale'] },
      { id: 'docker', name: 'Docker', projects: [] },
      { id: 'github-actions', name: 'GitHub Actions', projects: [] },
      { id: 'cicd', name: 'CI/CD', projects: [] },
      { id: 'vscode', name: 'VS Code', projects: ['lms', 'game-of-life', 'flagfilter', 'flash-sale'] },
      { id: 'vite', name: 'Vite', projects: ['game-of-life'] },
      { id: 'npm', name: 'npm', projects: ['lms', 'game-of-life', 'flash-sale'] },
    ],
  },
  {
    id: 'concepts',
    title: 'Core Concepts',
    order: 6,
    skills: [
      { id: 'data-structures', name: 'Data Structures', projects: ['game-of-life'] },
      { id: 'algorithms', name: 'Algorithms', projects: ['game-of-life'] },
      { id: 'oop', name: 'Object-Oriented Programming', projects: ['lms'] },
      { id: 'problem-solving', name: 'Problem Solving', projects: ['lms', 'game-of-life', 'flagfilter'] },
      { id: 'time-complexity', name: 'Time Complexity', projects: ['game-of-life'] },
      { id: 'space-complexity', name: 'Space Complexity', projects: ['game-of-life'] },
    ],
  },
];
