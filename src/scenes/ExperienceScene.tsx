import { experience } from '@/data';
import s from './ExperienceScene.module.css';

export function ExperienceScene() {
  return (
    <section id="experience" className={s.scene} data-scene="experience" aria-label="Experience">
      <h2 className={s.title} data-experience-item>
        Experience
      </h2>
      <div className={s.grid}>
        {experience.map((entry) => (
          <article key={entry.title} className={`${s.card} glass`} data-experience-item>
            <p className={s.period}>{entry.period}</p>
            <h3 className={s.role}>{entry.title}</h3>
            <p className={s.org}>{entry.organisation}</p>
            <ul className={s.points}>
              {entry.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
