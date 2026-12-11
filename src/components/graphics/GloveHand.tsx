import s from './GloveHand.module.css';

interface Part {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  w: number;
}

/**
 * A cartoon glove standing upright: four fingers side by side with natural lengths, and a thumb
 * that is exactly one finger thick, angled out on the pushing side.
 *
 * Each finger is a thick round-capped line. Drawing every part twice (a dark pass a few px wider,
 * then the light pass) gives one clean outline around the whole silhouette, and the narrow gaps
 * between neighbouring fingers show as crisp dark separators.
 */
const FINGER = 66;
const PARTS: Part[] = [
  { x1: 150, y1: 500, x2: 150, y2: 272, w: FINGER }, // little finger
  { x1: 223, y1: 500, x2: 223, y2: 192, w: FINGER }, // ring finger
  { x1: 296, y1: 500, x2: 296, y2: 152, w: FINGER }, // middle finger
  { x1: 369, y1: 500, x2: 369, y2: 197, w: FINGER }, // index finger
  { x1: 386, y1: 620, x2: 478, y2: 455, w: FINGER }, // thumb
];

const PALM = { x: 118, y: 440, w: 284, h: 310, r: 60 };
const CUFF = { x: 108, y: 735, w: 304, h: 140, r: 32 };
const OUTLINE = 12;
const INK = '#0a1226';

export function GloveHand() {
  return (
    <div className={s.wrap} data-hand-wrap aria-hidden="true">
      <svg className={s.svg} viewBox="90 90 440 810" data-hand focusable="false">
        <defs>
          <linearGradient id="gloveFill" gradientUnits="userSpaceOnUse" x1="0" y1="100" x2="0" y2="880">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="1" stopColor="#c3d3f3" />
          </linearGradient>
        </defs>
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* Pass 1: dark silhouette */}
          <g stroke={INK}>
            {PARTS.map((p, i) => (
              <line key={i} x1={p.x1} y1={p.y1} x2={p.x2} y2={p.y2} strokeWidth={p.w + OUTLINE} />
            ))}
            <rect
              x={PALM.x}
              y={PALM.y}
              width={PALM.w}
              height={PALM.h}
              rx={PALM.r}
              fill={INK}
              strokeWidth={OUTLINE}
            />
          </g>

          {/* Pass 2: light glove on top */}
          <g stroke="url(#gloveFill)">
            {PARTS.map((p, i) => (
              <line key={i} x1={p.x1} y1={p.y1} x2={p.x2} y2={p.y2} strokeWidth={p.w} />
            ))}
            <rect
              x={PALM.x}
              y={PALM.y}
              width={PALM.w}
              height={PALM.h}
              rx={PALM.r}
              fill="url(#gloveFill)"
              stroke="none"
            />
          </g>

          {/* Back-of-glove stitching between the fingers */}
          <g stroke="#8ea6d6" strokeWidth="5" opacity="0.95">
            <path d="M186 452 V540" />
            <path d="M260 452 V548" />
            <path d="M333 452 V540" />
          </g>

          {/* Cuff */}
          <rect
            x={CUFF.x}
            y={CUFF.y}
            width={CUFF.w}
            height={CUFF.h}
            rx={CUFF.r}
            fill="url(#gloveFill)"
            stroke={INK}
            strokeWidth="7"
          />
          <path d="M132 782 H388" stroke="#9fb4de" strokeWidth="4" opacity="0.75" />
          <path d="M132 822 H388" stroke="#9fb4de" strokeWidth="4" opacity="0.5" />
        </g>
      </svg>
    </div>
  );
}
