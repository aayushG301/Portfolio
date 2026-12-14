import s from './GloveHand.module.css';

/**
 * A cartoon glove in the "pushing hand" pose: wrist coming in from the left, four layered
 * fingers pointing up and leaning forward, palm facing right, thumb tucked low on the front.
 *
 * Every part is a thick round-capped line. Drawing a dark pass a few px wider and then the light
 * pass gives a clean outline. Fingers are painted back to front, each with its own outline,
 * which creates the crisp layered look between neighbouring fingers.
 */
const INK = '#0a1226';
const OUTLINE = 12;
const FINGER_WIDTH = 60;
const LEAN = 8;

/** x position, base y, tip y. Back finger first, so the front finger is shortest. */
const FINGERS: Array<[number, number, number]> = [
  [236, 470, 80],
  [278, 470, 124],
  [320, 470, 172],
  [362, 470, 232],
];

function Capsule({ x1, y1, x2, y2, width }: { x1: number; y1: number; x2: number; y2: number; width: number }) {
  return (
    <>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={INK} strokeWidth={width + OUTLINE} />
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="url(#gloveFill)" strokeWidth={width} />
    </>
  );
}

export function GloveHand() {
  return (
    <div className={s.wrap} data-hand-wrap aria-hidden="true">
      <svg className={s.svg} viewBox="0 30 470 690" data-hand focusable="false">
        <defs>
          <linearGradient id="gloveFill" gradientUnits="userSpaceOnUse" x1="0" y1="40" x2="0" y2="700">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="1" stopColor="#c3d3f3" />
          </linearGradient>
        </defs>

        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <g transform={`rotate(${LEAN} 300 640)`}>
            {/* Palm outline first, so the fingers can sit on top of it */}
            <line x1="298" y1="585" x2="302" y2="440" stroke={INK} strokeWidth={196 + OUTLINE} />
            {FINGERS.map(([x, base, tip]) => (
              <Capsule key={x} x1={x} y1={base} x2={x} y2={tip} width={FINGER_WIDTH} />
            ))}
            {/* Palm fill hides the finger bases, so fingers grow out of the palm without seams */}
            <line x1="298" y1="585" x2="302" y2="440" stroke="url(#gloveFill)" strokeWidth="196" />
            {/* Thumb: outlined bump on the front, melting into the palm at its lower end */}
            <Capsule x1={374} y1={556} x2={382} y2={410} width={70} />
            <line x1="372" y1="590" x2="372" y2="520" stroke="url(#gloveFill)" strokeWidth="72" />
          </g>

          {/* Cuff over the wrist */}
          <rect x="8" y="528" width="238" height="168" rx="30" fill="url(#gloveFill)" stroke={INK} strokeWidth="7" />
          <path d="M52 548V676" stroke="#9fb4de" strokeWidth="4" opacity="0.7" />
          <path d="M92 548V676" stroke="#9fb4de" strokeWidth="4" opacity="0.45" />
        </g>
      </svg>
    </div>
  );
}
