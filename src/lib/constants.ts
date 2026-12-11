/**
 * How much real scrolling one timeline "unit" costs, as a fraction of the viewport height.
 * Higher = slower, more cinematic. Lower = snappier.
 */
export const SCROLL_UNIT_VH = 0.4;

/** Lenis smoothing. Higher lerp = catches up with your wheel faster; lower = glidier. */
export const SMOOTH_SCROLL_LERP = 0.12;

/** How far one wheel notch travels. Higher = more sensitive. */
export const WHEEL_MULTIPLIER = 1.5;

/** Durations (in timeline units) for each beat of the story. Tweak freely. */
export const DURATION = {
  hand: 3.2,
  identityHold: 1.0,
  identityExit: 0.9,
  pen: 3.8,
  skillsHold: 1.0,
  roomShift: 2.6,
  projectsHold: 1.4,
  shake: 0.55,
  fall: 1.9,
  highlightsIn: 1.6,
  highlightsHold: 1.3,
  crack: 1.1,
  contactHold: 1.2,
} as const;
