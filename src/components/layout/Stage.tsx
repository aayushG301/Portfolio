import { forwardRef, type CSSProperties } from 'react';
import { RoomBackdrop } from '@/components/graphics/RoomBackdrop';
import { ShatterLayer } from '@/components/graphics/ShatterLayer';
import { IntroScene } from '@/scenes/IntroScene';
import { IdentityScene } from '@/scenes/IdentityScene';
import { AboutScene } from '@/scenes/AboutScene';
import { SkillsScene } from '@/scenes/SkillsScene';
import { ProjectSlide } from '@/scenes/ProjectSlide';
import { ExperienceScene } from '@/scenes/ExperienceScene';
import { projects } from '@/data';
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
 *   world    a wide strip (one screen per room) that pans left
 *   room     one screen wide each: the first holds intro, about and skills;
 *            then one room per project; the last also holds experience, highlights, contact
 *   shatter  glass layer above everything, used by the final transition
 */
export const Stage = forwardRef<HTMLDivElement, Props>(function Stage({ size, reduced }, ref) {
  const rooms = projects.length + 1;
  const lastIndex = projects.length - 1;

  return (
    <div ref={ref} className={s.stage} data-static={reduced ? '' : undefined}>
      <div className={s.shaker} data-shaker>
        <RoomBackdrop />
        <div className={s.camera} data-camera>
          <div className={s.world} data-world style={{ '--rooms': rooms } as CSSProperties}>
            <div className={s.room} data-room="intro">
              <IntroScene />
              <IdentityScene />
              <AboutScene />
              <SkillsScene size={size} />
            </div>
            {projects.map((project, i) => (
              <div key={project.name} className={s.room} data-room={`project-${i + 1}`}>
                <ProjectSlide project={project} index={i} total={projects.length} falls={i === lastIndex} />
                {i === lastIndex ? (
                  <>
                    <ExperienceScene />
                    <HighlightsScene />
                    <ContactScene />
                  </>
                ) : null}
              </div>
            ))}
          </div>
        </div>
        <ShatterLayer size={size} />
      </div>
    </div>
  );
});
