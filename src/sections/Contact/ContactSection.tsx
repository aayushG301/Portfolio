import { useState } from 'react';
import { SectionContainer } from '@/components/layout/SectionContainer';
import { Button } from '@/components/ui/Button';
import { ConvergingNetwork } from '@/components/graphics/ConvergingNetwork';
import type { ContactInfo, Profile, ResumeConfig, SocialLink } from '@/types/content';
import s from './ContactSection.module.css';

interface ContactSectionProps {
  profile: Profile;
  contact: ContactInfo;
  socialLinks: SocialLink[];
  resume: ResumeConfig;
  sectionNumber: string;
  reducedMotion?: boolean;
}

export function ContactSection({
  profile,
  contact,
  socialLinks,
  resume,
  sectionNumber,
  reducedMotion = false,
}: ContactSectionProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard may be restricted in some environments
    }
  };

  return (
    <SectionContainer id="contact" surface="light">
      <div className={s.grid}>
        <div className={s.content}>
          <span className="t-meta" style={{ color: 'var(--color-signal-blue)' }}>
            {sectionNumber} · {contact.eyebrow}
          </span>

          <h2 id="contact-heading" className={`t-section ${s.heading}`}>
            {contact.heading}
          </h2>

          <p className={`t-body ${s.sub}`}>{contact.subheading}</p>

          <div className={s.actions}>
            <Button variant="primary" href={`mailto:${contact.email}`}>
              {contact.email}
            </Button>

            <Button variant="secondary" onClick={handleCopyEmail}>
              {copied ? 'Email Copied ✓' : 'Copy Email'}
            </Button>

            {resume.visible ? (
              <Button
                variant="secondary"
                href={resume.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {resume.label} ↗
              </Button>
            ) : null}
          </div>

          {contact.showPhone && contact.phone ? (
            <p className="t-meta" style={{ color: 'var(--surface-text-muted)' }}>
              Phone: {contact.phone}
            </p>
          ) : null}

          <div className={s.socialGrid} aria-label="Social and engineering profiles">
            {socialLinks.map((link) => (
              <a
                key={link.id}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className={s.socialCard}
              >
                <span className={s.socialLabel}>{link.label} ↗</span>
                <span className={s.socialHandle}>{link.handle}</span>
              </a>
            ))}
          </div>
        </div>

        <div className={s.convergeGraphic}>
          <ConvergingNetwork reducedMotion={reducedMotion} />
        </div>
      </div>

      <footer className={s.footer}>
        <span className="t-meta">
          © {new Date().getFullYear()} {profile.name} · {contact.location}
        </span>
      </footer>
    </SectionContainer>
  );
}
