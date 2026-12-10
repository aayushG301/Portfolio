import { sections } from '@/data';
import type { SceneId } from '@/types/content';
import s from './SceneDots.module.css';

interface Props {
  activeId: SceneId;
  onNavigate: (id: SceneId) => void;
}

/** Compact section indicator for small screens, where the navbar links are hidden. */
export function SceneDots({ activeId, onNavigate }: Props) {
  return (
    <nav className={s.dots} aria-label="Section dots">
      {sections.map(({ id, label }) => (
        <button
          key={id}
          className={s.dot}
          onClick={() => onNavigate(id)}
          aria-label={label}
          aria-current={activeId === id ? 'true' : undefined}
        />
      ))}
    </nav>
  );
}
