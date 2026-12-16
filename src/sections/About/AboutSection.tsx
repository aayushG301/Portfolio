import { useState, type CSSProperties, type PointerEvent } from 'react';
import { SectionContainer } from '@/components/layout/SectionContainer';
import type { AboutContent, EducationEntry, Profile } from '@/types/content';
import s from './AboutSection.module.css';

interface AboutSectionProps {
  profile: Profile;
  about: AboutContent;
  education: EducationEntry[];
  sectionNumber: string;
  reducedMotion?: boolean;
}

export function AboutSection({
  profile,
  about,
  education,
  sectionNumber,
  reducedMotion = false,
}: AboutSectionProps) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, px: 50, py: 50 });

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - y) * 9,
      ry: (x - 0.5) * 9,
      px: Math.round(x * 100),
      py: Math.round(y * 100),
    });
  };

  const handlePointerLeave = () => {
    setTilt({ rx: 0, ry: 0, px: 50, py: 50 });
  };

  const frameStyle: CSSProperties = reducedMotion
    ? {}
    : ({
        transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        '--px': `${tilt.px}%`,
        '--py': `${tilt.py}%`,
      } as CSSProperties);

  return (
    <SectionContainer id="about" surface="dark">
      <div className={s.layout}>
        <div className={s.portraitStage}>
          <div
            className={s.geometricFrame}
            style={frameStyle}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
          >
            {profile.showPortrait ? (
              <img
                src={profile.portrait}
                alt={`${profile.name} portrait`}
                width={420}
                height={525}
                loading="lazy"
                className={s.portraitImg}
              />
            ) : (
              <div className={s.monogramPlaceholder} aria-label={`${profile.name} monogram`}>
                <svg
                  viewBox="0 0 200 200"
                  width="120"
                  height="120"
                  aria-hidden="true"
                  style={{ opacity: 0.4 }}
                >
                  <polygon
                    points="100,14 176,58 176,142 100,186 24,142 24,58"
                    fill="none"
                    stroke="#365BFF"
                    strokeWidth="1.5"
                  />
                  <circle cx="100" cy="14" r="3.5" fill="#D6EF54" />
                  <circle cx="176" cy="142" r="3.5" fill="#365BFF" />
                </svg>
                <span className={s.monogramMark}>{profile.monogram}</span>
                <span className={`t-meta ${s.monogramSub}`}>
                  {profile.name} · {profile.location}
                </span>
              </div>
            )}
            <div className={s.frameOverlay} aria-hidden="true" />
          </div>

          <div className={s.annotations}>
            {about.annotations.map((item) => (
              <div key={item.label} className={s.annotationRow}>
                <span className={`t-meta ${s.annotationLabel}`}>{item.label}</span>
                <span className={s.annotationValue}>{item.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className={s.editorial}>
          <div>
            <span className="t-meta" style={{ color: 'var(--color-signal-blue)' }}>
              {sectionNumber} · {about.eyebrow}
            </span>
            <h2 id="about-heading" className={s.nameDisplay} style={{ marginTop: 12 }}>
              {profile.name}
            </h2>
            <p className={`t-meta ${s.roleLine}`}>{profile.role}</p>
          </div>

          <h3 className="t-subhead" style={{ color: 'var(--color-ivory)' }}>
            {about.heading}
          </h3>

          <div className={s.paragraphs}>
            {about.paragraphs.map((p) => (
              <p key={p} className="t-body">
                {p}
              </p>
            ))}
          </div>

          {about.howIBuild && about.howIBuild.length > 0 ? (
            <div className={s.subBlock}>
              <span className="t-meta" style={{ color: 'var(--color-muted-light)' }}>
                How I build
              </span>
              <div style={{ display: 'grid', gap: 12 }}>
                {about.howIBuild.map((item) => (
                  <div key={item.title} className={s.eduCard}>
                    <div className={s.eduSchool}>{item.title}</div>
                    <p className={s.eduDesc}>{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {about.exploring && about.exploring.length > 0 ? (
            <div className={s.subBlock}>
              <span className="t-meta" style={{ color: 'var(--color-muted-light)' }}>
                Currently exploring
              </span>
              <div className={s.interests}>
                {about.exploring.map((item) => (
                  <span key={item} className={s.interestTag}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ) : null}

          <div className={s.subBlock}>
            <span className="t-meta" style={{ color: 'var(--color-muted-light)' }}>
              Interests &amp; Pursuits
            </span>
            <div className={s.interests}>
              {about.interests.map((interest) => (
                <span key={interest} className={s.interestTag}>
                  {interest}
                </span>
              ))}
            </div>
          </div>

          {education.length > 0 ? (
            <div className={s.subBlock}>
              <span className="t-meta" style={{ color: 'var(--color-muted-light)' }}>
                Education
              </span>
              {education.map((edu) => (
                <div key={edu.id} className={s.eduCard}>
                  <div className={s.eduHeader}>
                    <span className={s.eduSchool}>
                      {edu.institution} {edu.shortName ? `(${edu.shortName})` : ''}
                    </span>
                    <span className={`t-meta ${s.eduPeriod}`}>
                      {edu.startDate} – {edu.endDate}
                    </span>
                  </div>
                  <div className={s.eduDegree}>
                    {edu.qualification} in {edu.field}
                  </div>
                  {edu.description ? <p className={s.eduDesc}>{edu.description}</p> : null}
                </div>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </SectionContainer>
  );
}
