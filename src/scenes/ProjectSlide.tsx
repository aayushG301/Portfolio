import { ChipList } from '@/components/ui/ChipList';
import type { Project } from '@/types/content';
import s from './ProjectSlide.module.css';

interface Props {
  project: Project;
  index: number;
  total: number;
  /** Only the last project falls during the screen shake; earlier rooms stay put. */
  falls: boolean;
}

const pad = (n: number) => String(n).padStart(2, '0');

/** One project, told as a short case study on its own wall of the room. */
export function ProjectSlide({ project, index, total, falls }: Props) {
  const fall = falls ? '' : undefined;
  const links = project.links.filter((link) => link.url.trim() !== '');

  return (
    <section
      id={index === 0 ? 'projects' : undefined}
      className={s.scene}
      data-scene="project"
      data-project-slide
      aria-label={`Project: ${project.name}`}
    >
      <div className={s.grid}>
        <header className={s.head} data-project-item data-fall={fall}>
          <p className={s.count}>
            {pad(index + 1)} / {pad(total)}
          </p>
          <h2 className={s.name}>{project.name}</h2>
          <p className={s.tagline}>{project.tagline}</p>
          <ul className={s.meta}>
            <li className={project.status === 'Shipped' ? s.shipped : s.progress}>{project.status}</li>
            <li>{project.year}</li>
            <li>{project.kind}</li>
            <li>{project.role}</li>
          </ul>
          <p className={s.summary}>{project.summary}</p>
          <ChipList items={project.stack} />
          {links.length > 0 ? (
            <ul className={s.links}>
              {links.map((link) => (
                <li key={link.label}>
                  <a href={link.url} target="_blank" rel="noreferrer noopener">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </header>

        <div className={s.panels}>
          <article className={`${s.panel} glass`} data-project-item data-fall={fall}>
            <h3 className={s.panelTitle}>The problem</h3>
            <p className={s.text}>{project.problem}</p>
          </article>
          <article className={`${s.panel} glass`} data-project-item data-fall={fall}>
            <h3 className={s.panelTitle}>How it is built</h3>
            <ul className={s.list}>
              {project.approach.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </article>
          <article className={`${s.panel} ${s.outcome} glass`} data-project-item data-fall={fall}>
            <h3 className={s.panelTitle}>What it delivers</h3>
            <ul className={s.list}>
              {project.outcome.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
