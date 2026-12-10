import { CurveLine } from '@/components/graphics/CurveLine';
import { FountainPen } from '@/components/graphics/FountainPen';
import { ChipList } from '@/components/ui/ChipList';
import { skills } from '@/data';
import { getCardAnchors, getCardWidth } from '@/lib/curve';
import type { ViewportSize } from '@/hooks/useViewportSize';
import s from './SkillsScene.module.css';

export function SkillsScene({ size }: { size: ViewportSize }) {
  const anchors = getCardAnchors(skills.length, size.w, size.h);
  const cardWidth = getCardWidth(size.w, size.h);

  return (
    <section id="skills" className={s.scene} data-scene="skills" aria-label="Skills">
      <header className={s.head} data-skills-head>
        <h2 className={s.title}>Skills</h2>
        <p className={s.lead}>The tools I reach for, drawn out one stroke at a time.</p>
      </header>

      <CurveLine width={size.w} height={size.h} />

      {skills.map((group, i) => (
        <article
          key={group.title}
          className={`${s.card} glass`}
          data-skill-card
          style={{ left: anchors[i]?.x, top: anchors[i]?.y, width: cardWidth }}
        >
          <h3 className={s.cardTitle}>{group.title}</h3>
          <ChipList items={group.items} />
        </article>
      ))}

      <FountainPen />
    </section>
  );
}
