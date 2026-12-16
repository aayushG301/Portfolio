import { useState } from 'react';
import { profile, resume } from '@/content';
import type { NavItem, SectionId } from '@/types/content';
import s from './Navbar.module.css';

interface NavbarProps {
  items: NavItem[];
  activeSection: SectionId;
  onNavigate: (id: SectionId) => void;
}

export function Navbar({ items, activeSection, onNavigate }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleSelect = (id: SectionId) => {
    setMenuOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header className={s.header}>
        <a
          href="#home"
          className={s.brand}
          onClick={(e) => {
            e.preventDefault();
            handleSelect('home');
          }}
          aria-label={`${profile.name} — Home`}
        >
          <img
            src={profile.portrait}
            alt={profile.name}
            width={34}
            height={34}
            className={s.monogram}
          />
          <span className={s.brandName}>{profile.name}</span>
        </a>

        <nav className={s.nav} aria-label="Primary navigation">
          <ul className={s.navList}>
            {items.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={s.navLink}
                  aria-current={activeSection === item.id ? 'true' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    handleSelect(item.id);
                  }}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className={s.actions}>
          {resume.visible ? (
            <a
              href={resume.url}
              target="_blank"
              rel="noopener noreferrer"
              className={s.resumeLink}
            >
              Résumé
            </a>
          ) : null}

          <button
            type="button"
            className={s.menuBtn}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              {menuOpen ? (
                <path
                  d="M4 4L14 14M14 4L4 14"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M2.5 5H15.5M2.5 9H15.5M2.5 13H15.5"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                />
              )}
            </svg>
          </button>
        </div>
      </header>

      {menuOpen ? (
        <nav id="mobile-nav-drawer" className={s.mobileDrawer} aria-label="Mobile navigation">
          {items.map((item, idx) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={s.mobileLink}
              aria-current={activeSection === item.id ? 'true' : undefined}
              onClick={(e) => {
                e.preventDefault();
                handleSelect(item.id);
              }}
            >
              <span>{item.label}</span>
              <span className="t-meta">0{idx + 1}</span>
            </a>
          ))}
        </nav>
      ) : null}
    </>
  );
}
