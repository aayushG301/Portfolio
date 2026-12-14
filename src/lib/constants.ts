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
  hand: 3.0,
  identityHold: 0.8,
  identityExit: 0.9,
  aboutHold: 1.4,
  aboutOut: 0.8,
  pen: 3.8,
  skillsHold: 1.0,
  roomShift: 2.2,
  projectHold: 1.4,
  shake: 0.55,
  fall: 1.9,
  experienceHold: 1.4,
  experienceOut: 0.8,
  highlightsIn: 1.6,
  highlightsHold: 1.1,
  crack: 1.1,
  contactHold: 1.2,
} as const;

/** Accent hue (0-360) of each room, in order. The stage drifts between them as the camera pans. */
export const ROOM_HUES = [218, 262, 196, 240] as const;
