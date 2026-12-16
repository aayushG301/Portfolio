import { useEffect, useRef, useState } from 'react';
import { SectionContainer } from '@/components/layout/SectionContainer';
import { SectionHeading } from '@/components/ui/SectionHeading';
import type { Achievement } from '@/types/content';
import s from './HighlightsSection.module.css';

interface HighlightsSectionProps {
  achievements: Achievement[];
  sectionNumber: string;
  reducedMotion?: boolean;
}

function AnimatedMetric({
  value,
  active,
  reducedMotion,
}: {
  value: string;
  active: boolean;
  reducedMotion: boolean;
}) {
  const match = value.match(/^(\d+)(.*)$/);
  const target = match ? Number(match[1]) : null;
  const suffix = match ? match[2] : '';

  const [display, setDisplay] = useState<string>(
    reducedMotion || target === null ? value : `0${suffix}`,
  );

  useEffect(() => {
    if (reducedMotion || target === null) {
      setDisplay(value);
      return;
    }
    if (!active) return;

    let rafId = 0;
    const duration = 680;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(target * eased);
      setDisplay(`${current}${suffix}`);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [active, reducedMotion, suffix, target, value]);

  return <>{display}</>;
}

export function HighlightsSection({
  achievements,
  sectionNumber,
  reducedMotion = false,
}: HighlightsSectionProps) {
  const gridRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(reducedMotion);

  useEffect(() => {
    if (reducedMotion || inView) return;
    const el = gridRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [inView, reducedMotion]);

  if (achievements.length === 0) return null;

  return (
    <SectionContainer id="highlights" surface="light">
      <SectionHeading
        id="highlights-heading"
        eyebrow={`${sectionNumber} · Highlights`}
        title="Verified milestones."
        lead="Consistent algorithmic problem solving and competitive programming practice."
      />

      <div ref={gridRef} className={s.grid}>
        {achievements.map((item, idx) => (
          <article key={item.id} className={s.card}>
            <div className={s.topRow}>
              <span className="t-meta" style={{ color: 'var(--surface-text-muted)' }}>
                {item.date ?? `Milestone 0${idx + 1}`}
              </span>
              <span className={s.nodePulse} aria-hidden="true" />
            </div>
            <div className={s.value}>
              <AnimatedMetric
                value={item.value}
                active={inView}
                reducedMotion={reducedMotion}
              />
            </div>
            <h3 className={s.title}>{item.title}</h3>
            <p className={`t-body ${s.desc}`}>{item.description}</p>
            {item.link ? (
              <a
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className={s.link}
              >
                View profile ↗
              </a>
            ) : null}
          </article>
        ))}
      </div>
    </SectionContainer>
  );
}
