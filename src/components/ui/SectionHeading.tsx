import s from './SectionHeading.module.css';

interface SectionHeadingProps {
  id: string;
  eyebrow: string;
  title: string;
  lead?: string;
}

export function SectionHeading({ id, eyebrow, title, lead }: SectionHeadingProps) {
  return (
    <header className={s.header}>
      <span className={`t-meta ${s.eyebrow}`}>{eyebrow}</span>
      <h2 id={id} className="t-section">
        {title}
      </h2>
      {lead ? <p className={`t-body ${s.lead}`}>{lead}</p> : null}
    </header>
  );
}
