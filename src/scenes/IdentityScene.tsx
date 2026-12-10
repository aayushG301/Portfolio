import { GloveHand } from '@/components/graphics/GloveHand';
import { ChipList } from '@/components/ui/ChipList';
import { education, profile } from '@/data';
import s from './IdentityScene.module.css';

/**
 * The panel the glove drags in. The glove is a child of the carriage, so moving the carriage
 * moves the panel and the hand together.
 */
export function IdentityScene() {
  return (
    <section id="about" className={s.scene} data-scene="identity" aria-label="About me">
      <div className={s.carriage} data-carriage>
        <div className={s.panel} data-identity-panel>
          <div className={s.main}>
            <h2 className={s.name}>
              {profile.name.split(' ').map((part) => (
                <span key={part} className={s.nameLine}>
                  {part}
                </span>
              ))}
            </h2>
            <ul className={s.roles}>
              {profile.roles.map((role) => (
                <li key={role}>{role}</li>
              ))}
            </ul>
            <p className={s.tagline}>{profile.tagline}</p>
            <p className={s.summary}>{profile.summary}</p>
          </div>
          <aside className={`${s.side} glass`}>
            <h3 className={s.sideTitle}>Education</h3>
            <p className={s.school}>{education.school}</p>
            <p className={s.degree}>{education.degree}</p>
            <p className={s.meta}>
              {education.period}
              <br />
              {education.place}
            </p>
            <ChipList items={profile.facts} />
          </aside>
        </div>
        <GloveHand />
      </div>
    </section>
  );
}
