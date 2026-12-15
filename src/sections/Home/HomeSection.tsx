import { lazy, Suspense } from 'react';
import { profile, resume, site } from '@/content';
import { Button } from '@/components/ui/Button';
import { AtlasFallback } from '@/components/graphics/AtlasFallback';
import type { SectionId } from '@/types/content';
import s from './HomeSection.module.css';

const AtlasSculpture = lazy(() =>
  import('@/components/graphics/AtlasSculpture').then((m) => ({
    default: m.AtlasSculpture,
  })),
);

interface HomeSectionProps {
  onNavigate: (id: SectionId) => void;
  webglSupported: boolean;
  isMobile: boolean;
  reducedMotion: boolean;
  scrollProgress: number;
}

export function HomeSection({
  onNavigate,
  webglSupported,
  isMobile,
  reducedMotion,
  scrollProgress,
}: HomeSectionProps) {
  const show3D = site.enable3D && webglSupported;

  return (
    <section id="home" data-surface="dark" className={s.hero} aria-labelledby="home-heading">
      <div className={s.grid}>
        <div className={s.content}>
          <p className={`t-meta ${s.eyebrow} ${s.reveal}`}>
            <span className={s.eyebrowDot} aria-hidden="true" />
            {profile.heroEyebrow}
          </p>

          <h1 id="home-heading" className={`t-hero ${s.headline} ${s.reveal} ${s.revealDelay1}`}>
            {profile.heroHeadline.map((line) => (
              <span key={line} className={s.headlineLine}>
                {line}
              </span>
            ))}
          </h1>

          <p className={`t-body ${s.intro} ${s.reveal} ${s.revealDelay2}`}>
            {profile.introduction}
          </p>

          <div className={`${s.ctaRow} ${s.reveal} ${s.revealDelay3}`}>
            <Button
              variant="primary"
              href="#work"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('work');
              }}
            >
              Explore My Work
              <span aria-hidden="true">→</span>
            </Button>

            {resume.visible ? (
              <Button
                variant="secondary"
                href={resume.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {resume.label}
              </Button>
            ) : null}
          </div>
        </div>

        <div className={s.sculptureWrap}>
          {show3D ? (
            <Suspense fallback={<AtlasFallback />}>
              <AtlasSculpture
                scrollFactor={scrollProgress}
                simplified={isMobile}
                reducedMotion={reducedMotion}
              />
            </Suspense>
          ) : (
            <AtlasFallback />
          )}
        </div>
      </div>
    </section>
  );
}
