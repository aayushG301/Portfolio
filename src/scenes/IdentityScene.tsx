import { GloveHand } from '@/components/graphics/GloveHand';
import { ChipList } from '@/components/ui/ChipList';
import { education, profile, profileLinks, resumeUrl } from '@/data';
import { useSceneNavigation } from '@/hooks/SceneNavigation';
import s from './IdentityScene.module.css';

/**
 * The panel the glove drags in. The glove is a child of the carriage, so moving the carriage
 * moves the panel and the hand together.
 */
export function IdentityScene() {
  const goTo = useSceneNavigation();
  const github = profileLinks.find((link) => link.label === 'GitHub' && link.url.trim() !== '');

  return (
    <section className={s.scene} data-scene="identity" aria-label="Introduction">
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
            <p className={s.headline}>{profile.headline}</p>
            <p className={s.intro}>{profile.intro}</p>
            <p className={s.currently}>{profile.currently}</p>
            <div className={s.actions}>
              <button className={s.primary} onClick={() => goTo('projects')}>
                View projects
              </button>
              <a className={s.secondary} href={resumeUrl} download>
                Resume
              </a>
              {github ? (
                <a className={s.secondary} href={github.url} target="_blank" rel="noreferrer noopener">
                  GitHub
                </a>
              ) : null}
            </div>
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
            <p className={s.meta}>Worked in </p>
            <ChipList items={profile.facts} />
          </aside>
        </div>
        <GloveHand />
      </div>
    </section>
  );
}
