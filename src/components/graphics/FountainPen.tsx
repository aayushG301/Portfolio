import s from './FountainPen.module.css';

/** Slim upright fountain pen, about the size of its own cap. The nib tip is the element's transform origin, so it sits exactly on the line. */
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
        <rect x="40" y="12" width="3.6" height="50" rx="1.8" fill="url(#penGold)" />
        <path
          d="M22 0H38A3 3 0 0 1 41 3V150L36 190H24L19 150V3A3 3 0 0 1 22 0Z"
          fill="url(#penBody)"
        />
        <rect x="19" y="146" width="22" height="6" rx="2" fill="url(#penGold)" />
        <path d="M24 190H36L34.5 215L30 258L25.5 215Z" fill="url(#penGold)" />
        <path d="M30 226V258" stroke="#3a2c0a" strokeWidth="1.2" strokeLinecap="round" />
        <circle cx="30" cy="222" r="2.4" fill="#3a2c0a" />
        <path d="M24 10V140" stroke="rgba(255,255,255,0.25)" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    </div>
  );
}
