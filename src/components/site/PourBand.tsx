/**
 * Hero pour band: a concrete-pump hose enters from the hero's left edge and discharges fresh
 * concrete that spreads to the right over rebar mesh inside timber formwork, then the cycle repeats.
 * Sits below the call-to-action, never behind text. Decorative (aria-hidden).
 */
import { CONCRETE_TEXTURE } from './concreteTexture';

/** Lumpy top surface of freshly placed concrete (deterministic). */
function slabTop(): string {
  let s = 4021;
  const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  let d = 'M78 54';
  for (let x = 78; x < 812; ) {
    const w = 10 + r() * 26;
    const y = 50 + r() * 7;
    d += `Q${(x + w / 2).toFixed(1)} ${(y - 3 - r() * 4).toFixed(1)} ${(x + w).toFixed(1)} ${y.toFixed(1)}`;
    x += w;
  }
  return `${d}L812 100L78 100Z`;
}
const SLAB = slabTop();

export function PourBand() {
  const mesh: string[] = [];
  for (let x = 96; x <= 790; x += 26) mesh.push(`M${x} 52L${x - 10} 98`);
  for (let y = 56; y <= 96; y += 10) mesh.push(`M84 ${y}L800 ${y}`);
  return (
    <div className="pour-band" aria-hidden="true">
      <svg viewBox="0 0 800 110" preserveAspectRatio="xMinYMax slice" focusable="false">
        <defs>
          <pattern id="pb-conc" width="72" height="72" patternUnits="userSpaceOnUse">
            <image href={CONCRETE_TEXTURE} width="72" height="72" preserveAspectRatio="none" />
            <animateTransform attributeName="patternTransform" type="translate" from="0 0" to="72 0" dur="2.2s" repeatCount="indefinite" />
          </pattern>
          <pattern id="pb-conc-fall" width="40" height="40" patternUnits="userSpaceOnUse">
            <image href={CONCRETE_TEXTURE} width="40" height="40" preserveAspectRatio="none" />
            <animateTransform attributeName="patternTransform" type="translate" from="0 0" to="0 40" dur=".7s" repeatCount="indefinite" />
          </pattern>
          <linearGradient id="pb-top" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity=".32" />
            <stop offset=".25" stopColor="#fff" stopOpacity=".04" />
            <stop offset="1" stopColor="#000" stopOpacity=".45" />
          </linearGradient>
          <linearGradient id="pb-hose" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#ff8a3d" />
            <stop offset=".45" stopColor="#e2500a" />
            <stop offset="1" stopColor="#7a2a05" />
          </linearGradient>
          <linearGradient id="pb-steel" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#d9dadb" />
            <stop offset=".5" stopColor="#7d8083" />
            <stop offset="1" stopColor="#3b3d3f" />
          </linearGradient>
          <clipPath id="pb-spread">
            <rect className="pour-band__front" x="70" y="30" width="745" height="80" />
          </clipPath>
        </defs>

        {/* formwork bed + rebar mesh on chairs */}
        <rect x="80" y="48" width="720" height="52" fill="rgba(0,0,0,.3)" />
        <g className="pour-band__mesh">
          <path d={mesh.join('')} />
        </g>
        <rect x="76" y="98" width="728" height="10" fill="#9a6a36" stroke="#5e3f1c" strokeWidth={1.2} />
        <path d="M76 100h728M76 104h728" stroke="#7b5228" strokeWidth={0.8} />
        <rect x="76" y="42" width="8" height="66" fill="#b8854b" stroke="#5e3f1c" strokeWidth={1.2} />

        {/* the slab of fresh concrete, spreading right */}
        <g clipPath="url(#pb-spread)" className="pour-band__slab">
          <path d={SLAB} fill="url(#pb-conc)" />
          <path d={SLAB} fill="url(#pb-top)" />
          <path className="pour-band__sheen" d="M90 56 C200 52 330 55 460 52 C580 50 700 53 810 55" />
        </g>
        {/* rolling leading edge */}
        <g className="pour-band__lip">
          <path d="M-6 50 C6 44 16 52 14 64 C12 76 20 88 12 100 L-6 100 Z" fill="url(#pb-conc)" />
          <path d="M-6 50 C6 44 16 52 14 64 C12 76 20 88 12 100" fill="none" stroke="rgba(0,0,0,.4)" strokeWidth={1.5} />
        </g>

        {/* falling stream from the nozzle */}
        <path d="M86 36 C82 44 84 50 80 58 L104 58 C100 50 104 44 102 36 Z" fill="url(#pb-conc-fall)" />
        <path d="M86 36 C82 44 84 50 80 58 L104 58 C100 50 104 44 102 36 Z" fill="url(#pb-top)" opacity=".6" />

        {/* pump hose from the left edge: rubber with ribs + steel coupling + nozzle */}
        <path d="M-20 18 C20 14 60 10 84 22" fill="none" stroke="#1a1a1a" strokeWidth={22} strokeLinecap="round" />
        <path d="M-20 18 C20 14 60 10 84 22" fill="none" stroke="url(#pb-hose)" strokeWidth={18} strokeLinecap="round" />
        <path className="pour-band__ribs" d="M-20 18 C20 14 60 10 84 22" />
        <rect x="76" y="14" width="22" height="16" rx="3" fill="url(#pb-steel)" stroke="#111" strokeWidth={1.4} transform="rotate(24 87 22)" />
        <path d="M84 28 L104 28 L102 38 L86 38 Z" fill="url(#pb-steel)" stroke="#111" strokeWidth={1.4} />
      </svg>
    </div>
  );
}
