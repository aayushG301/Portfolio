import { buildCurvePath } from '@/lib/curve';
import s from './CurveLine.module.css';

interface Props {
  width: number;
  height: number;
}

/** The faint guide line and the bright line the pen reveals. Same path, so they always match. */
export function CurveLine({ width, height }: Props) {
  const d = buildCurvePath(width, height);
  return (
    <svg
      className={s.svg}
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      data-curve-svg
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="curveStroke" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2={width} y2={height}>
          <stop offset="0" stopColor="#5b8cff" />
          <stop offset="0.55" stopColor="#b9d0ff" />
          <stop offset="1" stopColor="#7be0ff" />
        </linearGradient>
      </defs>
      <path className={s.guide} d={d} />
      <path className={s.line} d={d} data-curve />
    </svg>
  );
}
