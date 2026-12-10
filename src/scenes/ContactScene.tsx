import { profile, profileLinks, resumeUrl } from '@/data';
import s from './ContactScene.module.css';

export function ContactScene() {
  const links = profileLinks.filter((link) => link.url.trim() !== '');

  return (
    <section id="contact" className={s.scene} data-scene="contact" aria-label="Contact">
      <div className={s.inner}>
        <h2 className={s.title} data-contact-item>
          Let&rsquo;s build something solid.
        </h2>
        <p className={s.lead} data-contact-item>
          I&rsquo;m looking for software engineering internships. If your team ships backend-heavy
          products, I&rsquo;d love to hear from you.
        </p>
        <div className={s.actions} data-contact-item>
          <a className={s.primary} href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          <a className={s.secondary} href={resumeUrl} download>
            Download resume
          </a>
        </div>
        {links.length > 0 ? (
          <ul className={s.links} data-contact-item>
            {links.map((link) => (
              <li key={link.label}>
                <a href={link.url} target="_blank" rel="noreferrer noopener">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
      <p className={s.foot} data-contact-item>
        &copy; {new Date().getFullYear()} {profile.name}
      </p>
    </section>
  );
}
