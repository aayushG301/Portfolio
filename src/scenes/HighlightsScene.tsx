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
  return (
    <div className={s.layout} aria-hidden={clone || undefined}>
      {highlights.map((block) => (
        <div key={block.title} className={s.block} data-highlight={clone ? undefined : ''}>
          <h2 className={s.title}>{block.title}</h2>
          <ul className={s.items}>
            {block.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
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
