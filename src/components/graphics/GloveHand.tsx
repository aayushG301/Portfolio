import s from './GloveHand.module.css';

interface Part {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  w: number;
}

/**
 * A cartoon glove built from thick round-capped lines. Drawing every part twice (a dark pass
 * a few px wider, then the light pass) gives one clean outline around the whole silhouette,
 * with no seams where fingers meet the palm.
 */
const PARTS: Part[] = [
  { x1: 330, y1: 300, x2: 520, y2: 300, w: 280 }, // palm
  { x1: 430, y1: 200, x2: 600, y2: 80, w: 84 }, // thumb
  { x1: 560, y1: 215, x2: 880, y2: 190, w: 78 }, // index
  { x1: 560, y1: 295, x2: 925, y2: 295, w: 82 }, // middle
  { x1: 560, y1: 375, x2: 895, y2: 402, w: 78 }, // ring
  { x1: 540, y1: 430, x2: 800, y2: 478, w: 66 }, // pinky
];

const OUTLINE = 12;

export function GloveHand() {
  return (
    <div className={s.wrap} data-hand-wrap aria-hidden="true">
      <svg className={s.svg} viewBox="40 10 940 520" data-hand focusable="false">
        <defs>
          <linearGradient id="gloveFill" gradientUnits="userSpaceOnUse" x1="0" y1="40" x2="0" y2="520">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="1" stopColor="#c3d3f3" />
          </linearGradient>
        </defs>
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <g stroke="#0a1226">
            {PARTS.map((p, i) => (
              <line key={i} x1={p.x1} y1={p.y1} x2={p.x2} y2={p.y2} strokeWidth={p.w + OUTLINE} />
            ))}
          </g>
          <g stroke="url(#gloveFill)">
            {PARTS.map((p, i) => (
              <line key={i} x1={p.x1} y1={p.y1} x2={p.x2} y2={p.y2} strokeWidth={p.w} />
            ))}
          </g>
          <g stroke="#8ea6d6" strokeWidth="5" opacity="0.9">
            <path d="M470 255 L552 253" />
            <path d="M470 335 L552 336" />
            <path d="M470 405 L548 418" />
          </g>
          <rect x="70" y="140" width="130" height="320" rx="34" fill="url(#gloveFill)" stroke="#0a1226" strokeWidth="7" />
          <path d="M112 164 V436" stroke="#9fb4de" strokeWidth="4" opacity="0.7" />
          <path d="M150 164 V436" stroke="#9fb4de" strokeWidth="4" opacity="0.5" />
        </g>
      </svg>
    </div>
  );
}
