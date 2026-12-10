import s from './Chip.module.css';

export function Chip({ children }: { children: string }) {
  return <li className={s.chip}>{children}</li>;
}
