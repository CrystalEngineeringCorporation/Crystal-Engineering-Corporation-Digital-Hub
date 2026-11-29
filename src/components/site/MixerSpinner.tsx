/** Little mixer drum with orange stripes spinning in the top bar (decorative). */
export function MixerSpinner() {
  return (
    <span className="mixer-spin" aria-hidden="true">
      <svg viewBox="0 0 64 44" width="58" height="40" focusable="false">
        <defs>
          <linearGradient id="ms-drum" x1="0" x2="1">
            <stop offset="0" stopColor="#eeebe4" />
            <stop offset="1" stopColor="#9b978e" />
          </linearGradient>
          <clipPath id="ms-clip">
            <path d="M6 14 L46 4 L58 20 L54 36 L10 38 Z" />
          </clipPath>
        </defs>
        <path d="M6 14 L46 4 L58 20 L54 36 L10 38 Z" fill="url(#ms-drum)" stroke="#111" strokeWidth={2.4} />
        <g clipPath="url(#ms-clip)">
          <g className="mixer-spin__rays">
            {Array.from({ length: 8 }, (_, k) => (
              <path key={k} d={`M32 21 L${32 + Math.cos(k * 0.785) * 40} ${21 + Math.sin(k * 0.785) * 40}`} stroke="#e2500a" strokeWidth={4.5} />
            ))}
          </g>
        </g>
        <path d="M58 20l5 -2v6z" fill="#111" />
      </svg>
    </span>
  );
}
