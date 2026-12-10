import { ChipList } from '@/components/ui/ChipList';
import { projects } from '@/data';
import s from './ProjectsScene.module.css';

/** Everything marked data-fall tumbles out of the frame during the shake. */
export function ProjectsScene() {
  return (
    <section id="projects" className={s.scene} data-scene="projects" aria-label="Projects">
      <header className={s.head} data-projects-head data-fall>
        <h2 className={s.title}>Projects</h2>
        <p className={s.lead}>Things I have built end to end.</p>
      </header>
      <div className={s.grid}>
        {projects.map((project) => (
          <article key={project.name} className={`${s.card} glass`} data-project data-fall>
            <div className={s.cardHead}>
              <h3 className={s.name}>{project.name}</h3>
              {project.status ? <span className={s.status}>{project.status}</span> : null}
            </div>
            <p className={s.kind}>{project.kind}</p>
            <ul className={s.points}>
              {project.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <ChipList items={project.stack} />
          </article>
        ))}
      </div>
    </section>
  );
}
