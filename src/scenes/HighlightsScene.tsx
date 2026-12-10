import { highlights } from '@/data';
import s from './HighlightsScene.module.css';

export function HighlightsScene() {
  return (
    <section id="highlights" className={s.scene} data-scene="highlights" aria-label="Highlights">
      {highlights.map((block) => (
        <div key={block.title} className={s.block} data-highlight>
          <h2 className={s.title}>{block.title}</h2>
          <ul className={s.items}>
            {block.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
