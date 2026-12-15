import type { ReactNode } from 'react';
import type { SectionId } from '@/types/content';
import s from './SectionContainer.module.css';

interface SectionContainerProps {
  id: SectionId;
  surface: 'dark' | 'light';
  children: ReactNode;
  className?: string;
}

export function SectionContainer({ id, surface, children, className }: SectionContainerProps) {
  return (
    <section
      id={id}
      data-surface={surface}
      className={`${s.section}${className ? ` ${className}` : ''}`}
      aria-labelledby={`${id}-heading`}
    >
      <div className={s.inner}>{children}</div>
    </section>
  );
}
