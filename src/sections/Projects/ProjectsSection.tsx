import { useState } from 'react';
import { SectionContainer } from '@/components/layout/SectionContainer';
import { SectionHeading } from '@/components/ui/SectionHeading';
import type { Project } from '@/types/content';
import { LmsArchitectureDemo } from './demos/LmsArchitectureDemo';
import { GameOfLifeDemo } from './demos/GameOfLifeDemo';
import { FlagfilterDiffDemo } from './demos/FlagfilterDiffDemo';
import { FlashSalePreviewDemo } from './demos/FlashSalePreviewDemo';
import s from './ProjectsSection.module.css';

interface ProjectsSectionProps {
  projects: Project[];
  sectionNumber: string;
}

function renderDemo(project: Project) {
  switch (project.demoType) {
    case 'lms-architecture':
      return project.architectureModules ? (
        <LmsArchitectureDemo modules={project.architectureModules} />
      ) : null;
    case 'game-of-life':
      return <GameOfLifeDemo />;
    case 'flagfilter-diff':
      return <FlagfilterDiffDemo />;
    case 'flash-sale-preview':
      return <FlashSalePreviewDemo />;
    default:
      return null;
  }
}

export function ProjectsSection({ projects, sectionNumber }: ProjectsSectionProps) {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const toggleExpanded = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <SectionContainer id="work" surface="light">
      <SectionHeading
        id="work-heading"
        eyebrow={`${sectionNumber} · Selected Work`}
        title="Systems, simulations and open-source contributions."
        lead="Each project is presented with its engineering problem, architectural decisions and a working interactive demonstration."
      />

      <div className={s.list}>
        {projects.map((project, index) => {
          const isExpanded = Boolean(expandedIds[project.id]);
          const statusLabel =
            project.status === 'completed'
              ? 'Completed'
              : project.status === 'in-progress'
                ? 'In Development'
                : 'Planned';

          const externalLinks = [
            project.contributionUrl ? { label: 'Pull Request #236 ↗', url: project.contributionUrl } : null,
            project.repositoryUrl ? { label: 'Repository ↗', url: project.repositoryUrl } : null,
            project.demoUrl ? { label: 'Live Demo ↗', url: project.demoUrl } : null,
            project.caseStudyUrl ? { label: 'Case Study ↗', url: project.caseStudyUrl } : null,
          ].filter((x): x is { label: string; url: string } => Boolean(x));

          return (
            <article
              key={project.id}
              id={`project-${project.id}`}
              className={`${s.project}${!project.featured ? ` ${s.projectSecondary}` : ''}`}
            >
              <div className={s.headerRow}>
                <div>
                  <div className={s.metaRow}>
                    <span className={`t-meta ${s.indexTag}`}>0{index + 1}</span>
                    <span className="t-meta" style={{ color: 'var(--surface-text-muted)' }}>
                      {project.category}
                    </span>
                    <span className={s.statusPill}>
                      <span
                        className={`${s.statusDot}${project.status === 'in-progress' ? ` ${s.statusDotProgress}` : ''}`}
                        aria-hidden="true"
                      />
                      {statusLabel}
                    </span>
                  </div>

                  <h3 className={`t-project ${s.title}`}>{project.title}</h3>
                  <p className={`t-body ${s.description}`}>{project.description}</p>
                  {project.statusNote ? (
                    <p className={s.statusNote}>{project.statusNote}</p>
                  ) : null}

                  {externalLinks.length > 0 ? (
                    <div className={s.linksRow}>
                      {externalLinks.map((link) => (
                        <a
                          key={link.label}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={s.linkBtn}
                        >
                          {link.label}
                        </a>
                      ))}
                    </div>
                  ) : null}
                </div>

                <div>
                  <div className={s.techStack} aria-label="Technologies used">
                    {project.technologies.map((tech) => (
                      <span key={tech} className={s.techTag}>
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {renderDemo(project)}

              <button
                type="button"
                className={s.toggleDetailsBtn}
                aria-expanded={isExpanded}
                onClick={() => toggleExpanded(project.id)}
              >
                {isExpanded ? 'Hide Engineering Breakdown −' : 'Inspect Engineering Breakdown +'}
              </button>

              {isExpanded ? (
                <div className={s.detailsGrid}>
                  {project.problem ? (
                    <div className={s.detailCol}>
                      <span className={`t-meta ${s.detailLabel}`}>Problem</span>
                      <p className={s.detailText}>{project.problem}</p>
                    </div>
                  ) : null}

                  {project.solution ? (
                    <div className={s.detailCol}>
                      <span className={`t-meta ${s.detailLabel}`}>Solution</span>
                      <p className={s.detailText}>{project.solution}</p>
                    </div>
                  ) : null}

                  <div className={s.detailCol}>
                    <span className={`t-meta ${s.detailLabel}`}>Key Features & Decisions</span>
                    <ul className={s.bulletList}>
                      {(project.engineeringDecisions ?? project.features).slice(0, 4).map((item) => (
                        <li key={item} className={s.bulletItem}>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ) : null}
            </article>
          );
        })}
      </div>
    </SectionContainer>
  );
}
