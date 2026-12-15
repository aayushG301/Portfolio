/**
 * Graceful SVG fallback when WebGL is unavailable or disabled.
 * Preserves the exact Living Systems Atlas geometric motif.
 */
export function AtlasFallback() {
  return (
    <svg
      viewBox="0 0 400 400"
      width="100%"
      height="100%"
      aria-hidden="true"
      style={{ maxWidth: 420, margin: '0 auto' }}
    >
      <g fill="none" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1">
        <circle cx="200" cy="200" r="152" />
        <ellipse cx="200" cy="200" rx="168" ry="86" transform="rotate(-24 200 200)" stroke="#365BFF" strokeOpacity="0.65" />
        <ellipse cx="200" cy="200" rx="150" ry="74" transform="rotate(32 200 200)" />
        <polygon points="200,82 302,141 302,259 200,318 98,259 98,141" strokeOpacity="0.45" />
        <polygon points="200,120 270,160 270,240 200,280 130,240 130,160" stroke="#365BFF" strokeOpacity="0.55" />
        <line x1="200" y1="82" x2="200" y2="318" strokeOpacity="0.2" />
        <line x1="98" y1="141" x2="302" y2="259" strokeOpacity="0.2" />
        <line x1="302" y1="141" x2="98" y2="259" strokeOpacity="0.2" />
      </g>
      <g>
        <circle cx="200" cy="82" r="4.5" fill="#365BFF" />
        <circle cx="302" cy="141" r="4" fill="#F1F0E9" />
        <circle cx="302" cy="259" r="4.5" fill="#D6EF54" />
        <circle cx="200" cy="318" r="4" fill="#F1F0E9" />
        <circle cx="98" cy="259" r="4.5" fill="#365BFF" />
        <circle cx="98" cy="141" r="4" fill="#F1F0E9" />
        <circle cx="200" cy="200" r="5" fill="#365BFF" />
      </g>
    </svg>
  );
}
