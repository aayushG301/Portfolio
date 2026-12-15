import { useMemo, useState } from 'react';
import { profile } from '@/content';
import { SectionContainer } from '@/components/layout/SectionContainer';
import { SectionHeading } from '@/components/ui/SectionHeading';
import type { Project, Skill, SkillCategory } from '@/types/content';
import s from './SkillsSection.module.css';

interface SkillsSectionProps {
  categories: SkillCategory[];
  projects: Project[];
  sectionNumber: string;
}

export function SkillsSection({ categories, projects, sectionNumber }: SkillsSectionProps) {
  const defaultSkill = categories[1]?.skills[0] ?? categories[0]?.skills[0] ?? null;
  const [selectedSkillId, setSelectedSkillId] = useState<string | null>(defaultSkill?.id ?? null);

  const projectMap = useMemo(
    () => new Map(projects.map((p) => [p.id, p])),
    [projects],
  );

  const selectedSkill: Skill | null = useMemo(() => {
    for (const cat of categories) {
      const found = cat.skills.find((sk) => sk.id === selectedSkillId);
      if (found) return found;
    }
    return null;
  }, [categories, selectedSkillId]);

  const connectedProjects = useMemo(() => {
    if (!selectedSkill) return [];
    return selectedSkill.projects
      .map((id) => projectMap.get(id))
      .filter((p): p is Project => Boolean(p));
  }, [selectedSkill, projectMap]);

  return (
    <SectionContainer id="skills" surface="dark">
      <SectionHeading
        id="skills-heading"
        eyebrow={`${sectionNumber} · Technical Capability Map`}
        title="Connected skills, grounded in real work."
        lead="Select any technology or concept node to illuminate the projects where it is actively applied."
      />

      <div className={s.atlasGrid}>
        <div className={s.categories}>
          {categories.map((category) => (
            <div key={category.id} className={s.categoryCard}>
              <div className={s.categoryHeader}>
                <h3 className={s.categoryTitle}>{category.title}</h3>
                <span className="t-meta" style={{ color: 'var(--color-muted-light)' }}>
                  {category.skills.length}
                </span>
              </div>

              <div className={s.nodeGroup} role="group" aria-label={category.title}>
                {category.skills.map((skill) => {
                  const isActive = skill.id === selectedSkillId;
                  const hasProjects = skill.projects.length > 0;
                  return (
                    <button
                      key={skill.id}
                      type="button"
                      aria-pressed={isActive}
                      className={`${s.nodeBtn}${isActive ? ` ${s.nodeBtnActive}` : ''}`}
                      onClick={() => setSelectedSkillId(skill.id)}
                    >
                      <span
                        className={`${s.nodeDot}${hasProjects ? ` ${s.nodeDotConnected}` : ''}`}
                        aria-hidden="true"
                      />
                      {skill.name}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <aside className={s.inspector} aria-live="polite">
          <div className={s.hubBox}>
            <span className={`t-meta ${s.hubLabel}`}>Central Hub</span>
            <div className={s.hubTitle}>{profile.name} — Software Engineering</div>
          </div>

          {selectedSkill ? (
            <>
              <div>
                <span className="t-meta" style={{ color: 'var(--color-muted-light)' }}>
                  Selected Node
                </span>
                <h4 className="t-subhead" style={{ marginTop: 4 }}>
                  {selectedSkill.name}
                </h4>
                {selectedSkill.note ? (
                  <p className={s.emptyNote} style={{ marginTop: 6 }}>
                    {selectedSkill.note}
                  </p>
                ) : null}
              </div>

              {connectedProjects.length > 0 ? (
                <div className={s.connectedList}>
                  <span className="t-meta" style={{ color: 'var(--color-electric-lime)' }}>
                    Applied in {connectedProjects.length}{' '}
                    {connectedProjects.length === 1 ? 'project' : 'projects'}
                  </span>
                  {connectedProjects.map((project) => (
                    <a
                      key={project.id}
                      href={`#project-${project.id}`}
                      className={s.connectedCard}
                    >
                      <span className={s.connectedTitle}>{project.title} →</span>
                      <span className={s.connectedCat}>{project.category}</span>
                    </a>
                  ))}
                </div>
              ) : (
                <p className={s.emptyNote}>
                  Core engineering &amp; problem-solving capability practised across coursework,
                  DSA training and tooling workflows.
                </p>
              )}
            </>
          ) : (
            <p className={s.emptyNote}>
              Select a node on the left to inspect its project connections.
            </p>
          )}
        </aside>
      </div>
    </SectionContainer>
  );
}
