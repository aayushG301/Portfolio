import { ChipList } from '@/components/ui/ChipList';
import { profile } from '@/data';
import s from './AboutScene.module.css';

/** The long-form introduction: who I am, how I think about systems, what I am learning next. */
export function AboutScene() {
  return (
    <section id="about" className={s.scene} data-scene="about" aria-label="About me">
      <div className={s.text}>
        <h2 className={s.title} data-about-item>
          About
        </h2>
        {profile.about.map((paragraph) => (
          <p key={paragraph} className={s.paragraph} data-about-item>
            {paragraph}
          </p>
        ))}
      </div>
      <div className={s.side}>
        <div className={`${s.card} glass`} data-about-item>
          <h3 className={s.cardTitle}>How I build</h3>
          <ul className={s.principles}>
            {profile.principles.map((principle) => (
              <li key={principle.title}>
                <strong>{principle.title}</strong>
                <span>{principle.text}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className={`${s.card} glass`} data-about-item>
          <h3 className={s.cardTitle}>Currently exploring</h3>
          <ChipList items={profile.exploring} />
        </div>
      </div>
    </section>
  );
}
