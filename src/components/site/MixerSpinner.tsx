/** Spinning orange mixer-drum rays in the top bar (decorative). */
export function MixerSpinner() {
  return (
    <span className="mixer-spin" aria-hidden="true">
      <svg viewBox="0 0 44 44" width="40" height="40" focusable="false">
        <g className="mixer-spin__rays">
          {Array.from({ length: 8 }, (_, k) => (
            <path key={k} d={`M22 22 L${22 + Math.cos(k * 0.785) * 19} ${22 + Math.sin(k * 0.785) * 19}`} stroke="#e2500a" strokeWidth={4.5} strokeLinecap="round" />
          ))}
          <circle cx="22" cy="22" r="3.4" fill="#e2500a" />
        </g>
      </svg>
    </span>
  );
}
