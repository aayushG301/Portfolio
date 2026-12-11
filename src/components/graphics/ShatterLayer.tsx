import { useMemo, type CSSProperties } from 'react';
import { buildShatter } from '@/lib/shatter';
import type { ViewportSize } from '@/hooks/useViewportSize';
import { HighlightsContent } from '@/scenes/HighlightsScene';
import s from './ShatterLayer.module.css';

/**
 * The pane of glass in front of the highlights.
 *
 * Idle, it is invisible. When the story reaches the end, a bright impact appears, cracks spread
 * out from it, and the layer swaps the real highlights for shards that each carry a clipped copy
 * of the same content. The shards then fly outward and fall, revealing the contact scene.
 * The timeline lives in animations/scenes/shatterScene.ts.
 */
export function ShatterLayer({ size }: { size: ViewportSize }) {
  const geometry = useMemo(() => buildShatter(size.w, size.h), [size.w, size.h]);

  return (
    <div className={s.layer} data-shatter aria-hidden="true">
      <svg
        className={s.cracks}
        width={size.w}
        height={size.h}
        viewBox={`0 0 ${size.w} ${size.h}`}
        data-cracks
        focusable="false"
      >
        {geometry.cracks.map((crack, i) => (
          <path key={i} className={s.crack} d={crack.d} pathLength={1} data-crack data-ring={crack.ring} />
        ))}
      </svg>

      <span className={s.impact} data-impact style={{ left: geometry.cx, top: geometry.cy }} />

      {geometry.shards.map((shard) => (
        <div
          key={shard.id}
          className={s.shard}
          data-shard
          data-ux={shard.ux.toFixed(3)}
          data-uy={shard.uy.toFixed(3)}
          data-rank={shard.rank.toFixed(3)}
          style={{
            left: shard.x,
            top: shard.y,
            width: shard.width,
            height: shard.height,
            transformOrigin: `${shard.originX}px ${shard.originY}px`,
          }}
        >
          <div
            className={s.pane}
            style={{ clipPath: shard.clip, '--sheen': `${shard.sheen}deg` } as CSSProperties}
          >
            <div
              className={s.content}
              style={{ left: -shard.x, top: -shard.y, width: size.w, height: size.h }}
            >
              <HighlightsContent clone />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
