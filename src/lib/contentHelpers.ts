import {
  achievements,
  education,
  experience,
  navigation,
  projects,
  site,
  skillCategories,
  socialLinks,
} from '@/content';
import type {
  Achievement,
  EducationEntry,
  ExperienceEntry,
  NavItem,
  Project,
  SectionId,
  SkillCategory,
  SocialLink,
} from '@/types/content';

export function getVisibleProjects(): Project[] {
  return projects
    .filter((p) => p.visible)
    .sort((a, b) => a.order - b.order);
}

export function getVisibleAchievements(): Achievement[] {
  return achievements
    .filter((a) => a.visible)
    .sort((a, b) => a.order - b.order);
}

export function getVisibleExperience(): ExperienceEntry[] {
  return experience
    .filter((e) => e.visible)
    .sort((a, b) => a.order - b.order);
}

export function getVisibleEducation(): EducationEntry[] {
  return education
    .filter((e) => e.visible)
    .sort((a, b) => a.order - b.order);
}

export function getVisibleSocialLinks(): SocialLink[] {
  return socialLinks
    .filter((s) => s.visible && Boolean(s.url))
    .sort((a, b) => a.order - b.order);
}

export function getOrderedSkillCategories(): SkillCategory[] {
  const validProjectIds = new Set(projects.map((p) => p.id));

  return [...skillCategories]
    .sort((a, b) => a.order - b.order)
    .map((category) => ({
      ...category,
      skills: category.skills.map((skill) => ({
        ...skill,
        projects: skill.projects.filter((pid) => {
          const exists = validProjectIds.has(pid);
          if (!exists && import.meta.env.DEV) {
            console.warn(
              `[Skills Config] Skill "${skill.id}" references unknown project "${pid}".`,
            );
          }
          return exists;
        }),
      })),
    }));
}

export function isSectionEnabled(id: SectionId): boolean {
  const siteEntry = site.sections.find((s) => s.id === id);
  if (siteEntry && !siteEntry.visible) return false;
  if (id === 'experience' && getVisibleExperience().length === 0) return false;
  if (id === 'highlights' && getVisibleAchievements().length === 0) return false;
  if (id === 'work' && getVisibleProjects().length === 0) return false;
  return true;
}

export function getActiveNavigation(): NavItem[] {
  return navigation
    .filter((item) => item.visible && isSectionEnabled(item.id))
    .sort((a, b) => a.order - b.order);
}

export function supportsWebGL(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl') || canvas.getContext('experimental-webgl')),
    );
  } catch {
    return false;
  }
}
