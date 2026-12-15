import { useCallback, useMemo } from 'react';
import {
  about,
  contact,
  profile,
  resume,
} from '@/content';
import {
  getActiveNavigation,
  getOrderedSkillCategories,
  getVisibleAchievements,
  getVisibleEducation,
  getVisibleExperience,
  getVisibleProjects,
  getVisibleSocialLinks,
  isSectionEnabled,
  supportsWebGL,
} from '@/lib/contentHelpers';
import { useActiveSection } from '@/hooks/useActiveSection';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useViewportSize } from '@/hooks/useViewportSize';
import { Navbar } from '@/components/navigation/Navbar';
import { SectionProgressRail } from '@/components/navigation/SectionProgressRail';
import { HomeSection } from '@/sections/Home/HomeSection';
import { ProjectsSection } from '@/sections/Projects/ProjectsSection';
import { SkillsSection } from '@/sections/Skills/SkillsSection';
import { HighlightsSection } from '@/sections/Highlights/HighlightsSection';
import { ExperienceSection } from '@/sections/Experience/ExperienceSection';
import { AboutSection } from '@/sections/About/AboutSection';
import { ContactSection } from '@/sections/Contact/ContactSection';
import type { SectionId } from '@/types/content';

export default function App() {
  const reducedMotion = useReducedMotion();
  const viewport = useViewportSize();
  const isMobile = viewport.w < 768;
  const webglSupported = useMemo(() => supportsWebGL(), []);

  const navItems = useMemo(() => getActiveNavigation(), []);
  const sectionIds = useMemo(() => navItems.map((n) => n.id), [navItems]);
  const { activeSection, scrollProgress } = useActiveSection(sectionIds);

  const sectionNumbers = useMemo(() => {
    const map = new Map<SectionId, string>();
    let count = 0;
    for (const item of navItems) {
      if (item.id === 'home') continue;
      count += 1;
      map.set(item.id, String(count).padStart(2, '0'));
    }
    return map;
  }, [navItems]);

  const visibleProjects = useMemo(() => getVisibleProjects(), []);
  const orderedSkills = useMemo(() => getOrderedSkillCategories(), []);
  const visibleAchievements = useMemo(() => getVisibleAchievements(), []);
  const visibleExperience = useMemo(() => getVisibleExperience(), []);
  const visibleEducation = useMemo(() => getVisibleEducation(), []);
  const visibleSocials = useMemo(() => getVisibleSocialLinks(), []);

  const handleNavigate = useCallback(
    (id: SectionId) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
    },
    [reducedMotion],
  );

  return (
    <div>
      <a href="#work" className="skip-link">
        Skip to Selected Work
      </a>

      <Navbar
        items={navItems}
        activeSection={activeSection}
        onNavigate={handleNavigate}
      />

      <SectionProgressRail
        items={navItems}
        activeSection={activeSection}
        scrollProgress={scrollProgress}
        onNavigate={handleNavigate}
      />

      <main id="main-content">
        {isSectionEnabled('home') ? (
          <HomeSection
            onNavigate={handleNavigate}
            webglSupported={webglSupported}
            isMobile={isMobile}
            reducedMotion={reducedMotion}
            scrollProgress={scrollProgress}
          />
        ) : null}

        {isSectionEnabled('work') ? (
          <ProjectsSection
            projects={visibleProjects}
            sectionNumber={sectionNumbers.get('work') ?? '01'}
          />
        ) : null}

        {isSectionEnabled('skills') ? (
          <SkillsSection
            categories={orderedSkills}
            projects={visibleProjects}
            sectionNumber={sectionNumbers.get('skills') ?? '02'}
          />
        ) : null}

        {isSectionEnabled('highlights') ? (
          <HighlightsSection
            achievements={visibleAchievements}
            sectionNumber={sectionNumbers.get('highlights') ?? '03'}
            reducedMotion={reducedMotion}
          />
        ) : null}

        {isSectionEnabled('experience') ? (
          <ExperienceSection
            entries={visibleExperience}
            sectionNumber={sectionNumbers.get('experience') ?? '04'}
          />
        ) : null}

        {isSectionEnabled('about') ? (
          <AboutSection
            profile={profile}
            about={about}
            education={visibleEducation}
            sectionNumber={sectionNumbers.get('about') ?? '04'}
            reducedMotion={reducedMotion}
          />
        ) : null}

        {isSectionEnabled('contact') ? (
          <ContactSection
            profile={profile}
            contact={contact}
            socialLinks={visibleSocials}
            resume={resume}
            sectionNumber={sectionNumbers.get('contact') ?? '05'}
            reducedMotion={reducedMotion}
          />
        ) : null}
      </main>
    </div>
  );
}
