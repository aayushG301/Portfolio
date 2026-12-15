# Content & Configuration Guide — The Living Systems Atlas

All personal information, projects, skills, achievements, links and visual settings live in typed configuration files under `src/content/` and `src/styles/`. You do not need to edit React components or animation code to update your portfolio.

---

## 1. Change your name and professional title
Edit `src/content/profile.ts`:
```ts
export const profile: Profile = {
  name: 'Aayush Garg',
  monogram: 'AG',
  role: 'Software Engineer | Full-Stack Developer (MERN) | Problem Solver',
  shortTitle: 'Software Engineer',
  ...
};
```

## 2. Update your introduction
Edit `heroEyebrow`, `heroHeadline`, and `introduction` in `src/content/profile.ts`.

## 3. Replace your photograph
1. Place your image at `public/images/profile/portrait.jpeg` (or `.jpg` / `.webp`).
2. In `src/content/profile.ts`, set `showPortrait: true`:
```ts
portrait: '/images/profile/portrait.jpeg',
showPortrait: true,
```

## 4. Add a project
Open `src/content/projects.ts` and append a new `Project` object to the `projects` array:
```ts
{
  id: 'my-new-project',
  slug: 'my-new-project',
  title: 'New System',
  category: 'Backend Service',
  description: 'Short summary shown on the work section.',
  status: 'completed',
  featured: true,
  visible: true,
  order: 5,
  technologies: ['Node.js', 'PostgreSQL'],
  features: ['Feature one', 'Feature two'],
  demoType: 'none',
  repositoryUrl: 'https://github.com/aayush301-coder/my-new-project',
}
```

## 5. Remove (or hide) a project
In `src/content/projects.ts`, either delete the project object or set `visible: false`.

## 6. Change project descriptions
Edit `description`, `longDescription`, `problem`, `solution`, `engineeringDecisions`, or `outcomes` on the matching object in `src/content/projects.ts`.

## 7. Replace project images
Place images inside `public/images/projects/<project-slug>/` and update `coverImage` or `gallery` in `src/content/projects.ts`.

## 8. Add a technology
Open `src/content/skills.ts` and add a skill entry to the relevant category, referencing real project IDs from `src/content/projects.ts`:
```ts
{ id: 'redis', name: 'Redis', projects: ['lms'] }
```

## 9. Remove a skill
Delete the skill entry from its `skills` array in `src/content/skills.ts`.

## 10. Update LeetCode or CodeChef achievements
Open `src/content/achievements.ts` and update `value`, `description`, or `link` on the `leetcode` or `codechef` entry.

## 11. Add achievements
Append a new object to `achievements` in `src/content/achievements.ts`:
```ts
{
  id: 'hackathon',
  title: 'Hackathon Finalist',
  value: 'Top 5',
  description: 'Built a real-time API monitor.',
  visible: true,
  order: 3,
}
```

## 12. Add internship or work experience
Open `src/content/experience.ts` and add an `ExperienceEntry` object with `visible: true`. As soon as at least one visible entry exists, the **Experience** section and its navigation link appear automatically.

## 13. Change education
Edit `src/content/education.ts`.

## 14. Edit About information
Edit `heading`, `paragraphs`, `interests`, and `annotations` in `src/content/about.ts`.

## 15. Update email
Edit `email` in `src/content/contact.ts`. (To display your phone number publicly, set `showPhone: true` in the same file.)

## 16. Add social links
Open `src/content/socialLinks.ts` and add or edit an entry. Entries with `visible: false` or an empty `url` are hidden automatically.

## 17. Change résumé
Replace `public/Aayush_Garg_Resume.pdf`, or update `url` and `label` in `src/content/resume.ts`.

## 18. Hide a section
In `src/content/site.ts`, set `visible: false` on the section inside `site.sections`. Its navigation link hides automatically.

## 19. Reorder projects
Update the `order` number on each project in `src/content/projects.ts`.

## 20. Change section visibility
Update `visible` in `src/content/site.ts` (for sections) or `src/content/navigation.ts` (for nav items).

## 21. Update the colour palette
Edit the CSS custom properties at the top of `src/styles/tokens.css` (`--color-graphite`, `--color-ivory`, `--color-signal-blue`, `--color-electric-lime`, etc.).

## 22. Adjust animation settings
- Toggle 3D sculpture globally via `enable3D` in `src/content/site.ts`.
- Adjust transition timings via `--dur-fast`, `--dur-base`, and `--dur-slow` in `src/styles/tokens.css`.
