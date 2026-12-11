import { forwardRef } from 'react';
import { RoomBackdrop } from '@/components/graphics/RoomBackdrop';
import { ShatterLayer } from '@/components/graphics/ShatterLayer';
import { IntroScene } from '@/scenes/IntroScene';
import { IdentityScene } from '@/scenes/IdentityScene';
import { SkillsScene } from '@/scenes/SkillsScene';
import { ProjectsScene } from '@/scenes/ProjectsScene';
import { HighlightsScene } from '@/scenes/HighlightsScene';
import { ContactScene } from '@/scenes/ContactScene';
import type { ViewportSize } from '@/hooks/useViewportSize';
import s from './Stage.module.css';

interface Props {
  size: ViewportSize;
  /** Reduced-motion visitors get a plain stacked layout instead of the pinned story. */
  reduced: boolean;
}

/**
 * Layer cake (outside in):
 *   stage    the pinned 100vh viewport
 *   shaker   what the screen-shake moves
 *   camera   what the room-shift zooms
 *   world    200% wide strip that pans left
 *   room     one screen wide each; scenes live inside
 *   shatter  glass layer above everything, used by the final transition
 */
export const Stage = forwardRef<HTMLDivElement, Props>(function Stage({ size, reduced }, ref) {
  return (
    <div ref={ref} className={s.stage} data-static={reduced ? '' : undefined}>
      <div className={s.shaker} data-shaker>
        <RoomBackdrop />
        <div className={s.camera} data-camera>
          <div className={s.world} data-world>
            <div className={s.room} data-room="a">
              <IntroScene />
              <IdentityScene />
              <SkillsScene size={size} />
            </div>
            <div className={s.room} data-room="b">
              <ProjectsScene />
              <HighlightsScene />
              <ContactScene />
            </div>
          </div>
        </div>
        <ShatterLayer size={size} />
      </div>
    </div>
  );
});
