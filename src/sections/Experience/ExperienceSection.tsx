import { SectionContainer } from '@/components/layout/SectionContainer';
import { SectionHeading } from '@/components/ui/SectionHeading';
import type { ExperienceEntry } from '@/types/content';
import s from './ExperienceSection.module.css';

interface ExperienceSectionProps {
  entries: ExperienceEntry[];
  sectionNumber: string;
}

export function ExperienceSection({ entries, sectionNumber }: ExperienceSectionProps) {
  if (entries.length === 0) return null;

  return (
    <SectionContainer id="experience" surface="dark">
      <SectionHeading
        id="experience-heading"
        eyebrow={`${sectionNumber} · Experience`}
        title="Engineering roles & experience."
      />

      <div className={s.list}>
        {entries.map((entry) => (
          <article key={entry.id} className={s.entry}>
            <div className={s.top}>
              <div>
                <h3 className={s.role}>{entry.position}</h3>
                <p className={s.org}>
                  {entry.organisation} · {entry.location} ({entry.employmentType})
                </p>
              </div>
              <span className="t-meta" style={{ color: 'var(--color-signal-blue)' }}>
                {entry.startDate} – {entry.current ? 'Present' : entry.endDate}
              </span>
            </div>
            <p className="t-body" style={{ color: 'var(--color-muted-light)' }}>
              {entry.description}
            </p>
            <ul className={s.points}>
              {entry.responsibilities.map((r) => (
                <li key={r}>— {r}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </SectionContainer>
  );
}
