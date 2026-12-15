import type { NavItem, SectionId } from '@/types/content';
import s from './SectionProgressRail.module.css';

interface SectionProgressRailProps {
  items: NavItem[];
  activeSection: SectionId;
  scrollProgress: number;
  onNavigate: (id: SectionId) => void;
}

export function SectionProgressRail({
  items,
  activeSection,
  scrollProgress,
  onNavigate,
}: SectionProgressRailProps) {
  return (
    <aside className={s.rail} aria-label="Section progress">
      {items.map((item) => (
        <a
          key={item.id}
          href={`#${item.id}`}
          className={s.item}
          aria-current={activeSection === item.id ? 'true' : undefined}
          onClick={(e) => {
            e.preventDefault();
            onNavigate(item.id);
          }}
        >
          <span className={s.label}>{item.label}</span>
          <span className={s.dot} aria-hidden="true" />
        </a>
      ))}
      <div className={s.progressTrack} aria-hidden="true">
        <div
          className={s.progressFill}
          style={{ width: `${Math.round(scrollProgress * 100)}%` }}
        />
      </div>
    </aside>
  );
}
