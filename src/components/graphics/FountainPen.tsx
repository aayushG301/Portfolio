import s from './FountainPen.module.css';

/** Upright fountain pen. The nib tip is the element's transform origin, so it sits exactly on the line. */
export function FountainPen() {
  return (
    <div className={s.pen} data-pen aria-hidden="true">
      <svg viewBox="0 0 60 260" width="100%" height="100%" focusable="false">
        <defs>
          <linearGradient id="penBody" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#0d1a3d" />
            <stop offset="0.45" stopColor="#27438a" />
            <stop offset="1" stopColor="#0a1330" />
          </linearGradient>
          <linearGradient id="penGold" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#a8873c" />
            <stop offset="0.5" stopColor="#f5dc95" />
            <stop offset="1" stopColor="#a8873c" />
          </linearGradient>
        </defs>
        <rect x="44" y="12" width="4" height="52" rx="2" fill="url(#penGold)" />
        <path
          d="M18 0H42A4 4 0 0 1 46 4V150L38 190H22L14 150V4A4 4 0 0 1 18 0Z"
          fill="url(#penBody)"
        />
        <rect x="14" y="146" width="32" height="7" rx="2" fill="url(#penGold)" />
        <path d="M22 190H38L36 215L30 258L24 215Z" fill="url(#penGold)" />
        <path d="M30 226V258" stroke="#3a2c0a" strokeWidth="1.2" strokeLinecap="round" />
        <circle cx="30" cy="222" r="2.4" fill="#3a2c0a" />
        <path d="M19 10V140" stroke="rgba(255,255,255,0.22)" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </div>
  );
}
