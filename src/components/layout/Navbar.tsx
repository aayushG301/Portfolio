import { resumeUrl, sections } from '@/data';
import type { SceneId } from '@/types/content';
import s from './Navbar.module.css';

interface Props {
  activeId: SceneId;
  onNavigate: (id: SceneId) => void;
}

export function Navbar({ activeId, onNavigate }: Props) {
  return (
    <header className={s.nav}>
      <button className={s.logo} onClick={() => onNavigate('home')} aria-label="Back to the start">
        AG
      </button>
      <nav className={s.links} aria-label="Sections">
        <ul>
          {sections.map(({ id, label }) => (
            <li key={id}>
              <button
                className={s.link}
                onClick={() => onNavigate(id)}
                aria-current={activeId === id ? 'true' : undefined}
              >
                {label}
              </button>
            </li>
          ))}
        </ul>
      </nav>
      <a className={s.resume} href={resumeUrl} download>
        Resume
      </a>
    </header>
  );
}
