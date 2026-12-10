import { Chip } from './Chip';
import s from './ChipList.module.css';

export function ChipList({ items }: { items: string[] }) {
  return (
    <ul className={s.list}>
      {items.map((item) => (
        <Chip key={item}>{item}</Chip>
      ))}
    </ul>
  );
}
