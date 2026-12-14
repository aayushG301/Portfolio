import { highlights } from '@/data';
import s from './HighlightsScene.module.css';

interface ContentProps {
  /**
   * A clone is a decorative copy of the same content that the glass shards carry.
   * It has no animation hooks (data attributes) and is hidden from assistive tech.
   */
  clone?: boolean;
}

/** The highlight blocks. Shared by the real scene and by every glass shard. */
export function HighlightsContent({ clone = false }: ContentProps) {
  const hook = clone ? undefined : '';
  return (
    <div className={s.layout} aria-hidden={clone || undefined}>
      <h2 className={s.heading} data-highlight={hook}>
        Highlights
      </h2>
      {highlights.map((item) => (
        <article key={item.title} className={s.block} data-highlight={hook}>
          <p className={s.period}>{item.period}</p>
          <h3 className={s.title}>{item.title}</h3>
          <p className={s.text}>{item.text}</p>
        </article>
      ))}
    </div>
  );
}

export function HighlightsScene() {
  return (
    <section id="highlights" data-scene="highlights" aria-label="Highlights" className={s.wrapper}>
      <HighlightsContent />
    </section>
  );
}
