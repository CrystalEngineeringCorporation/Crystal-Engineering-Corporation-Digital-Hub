/**
 * Procedural concrete damage: spalled patches with exposed rusty rebar, plus crack networks.
 * Deterministic (seeded), purely decorative (aria-hidden, pointer-events none).
 */
import type { CSSProperties } from 'react';

import { crack, rng, type Seg } from './cracks';

/** One spalled patch: broken concrete edge, aggregate, rusty ribbed rebar, rust stain, radiating cracks. */
export function Spall({ seed, w = 260, h = 200, bars = 3, style, className }: { seed: number; w?: number; h?: number; bars?: number; style?: CSSProperties; className?: string }) {
  const r = rng(seed);
  const cx = w / 2;
  const cy = h * 0.42;
  const rx = w * 0.3;
  const ry = h * 0.24;
  const pts: string[] = [];
  const N = 22;
  for (let i = 0; i < N; i++) {
    const t = (i / N) * Math.PI * 2;
    const k = 0.72 + r() * 0.42;
    pts.push(`${(cx + Math.cos(t) * rx * k).toFixed(1)},${(cy + Math.sin(t) * ry * k).toFixed(1)}`);
  }
  const hole = `M${pts.join('L')}Z`;
  const id = `sp${seed}`;
  const cracks: Seg[] = [];
  for (let i = 0; i < 6; i++) {
    const t = r() * Math.PI * 2;
    cracks.push(...crack(r, cx + Math.cos(t) * rx * 0.9, cy + Math.sin(t) * ry * 0.9, t, 60 + r() * 70, 2 + r() * 1.4));
  }
  const stones = Array.from({ length: 16 }, () => ({ x: cx + (r() - 0.5) * rx * 1.6, y: cy + (r() - 0.5) * ry * 1.5, r: 2 + r() * 5, l: r() > 0.5 }));
  const hy = Array.from({ length: bars }, (_, i) => cy - ry * 0.55 + (i * ry * 1.1) / Math.max(1, bars - 1));
  return (
    <svg className={`spall ${className ?? ''}`} style={style} width={w} height={h} viewBox={`0 0 ${w} ${h}`} aria-hidden="true" focusable="false">
      <defs>
        <clipPath id={`${id}c`}>
          <path d={hole} />
        </clipPath>
        <linearGradient id={`${id}h`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#d38548" />
          <stop offset=".45" stopColor="#8f3f15" />
          <stop offset="1" stopColor="#3f1a07" />
        </linearGradient>
        <linearGradient id={`${id}v`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#d38548" />
          <stop offset=".45" stopColor="#8f3f15" />
          <stop offset="1" stopColor="#3f1a07" />
        </linearGradient>
        <linearGradient id={`${id}s`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#7a3510" stopOpacity=".55" />
          <stop offset="1" stopColor="#7a3510" stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* rust stain running down */}
      <path d={`M${cx - rx * 0.5} ${cy + ry * 0.5}Q${cx} ${h} ${cx + rx * 0.35} ${cy + ry * 0.6}L${cx + rx * 0.1} ${h}L${cx - rx * 0.2} ${h * 0.95}Z`} fill={`url(#${id}s)`} />
      {cracks.map((s, i) => (
        <g key={i} fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d={s.d} className="spall__crack-hi" strokeWidth={s.w * 0.6} transform="translate(1.2 1.2)" />
          <path d={s.d} className="spall__crack" strokeWidth={s.w} />
        </g>
      ))}
      {/* broken rim highlight + depth */}
      <path d={hole} className="spall__rim" transform="translate(-2 -2)" />
      <path d={hole} className="spall__pit" />
      <g clipPath={`url(#${id}c)`}>
        <path d={hole} className="spall__shade" transform="translate(6 7)" />
        {stones.map((s, i) => (
          <circle key={i} cx={s.x} cy={s.y} r={s.r} fill={s.l ? '#8d8a83' : '#55524c'} />
        ))}
        {hy.map((y, i) => (
          <g key={`h${i}`}>
            <rect x={0} y={y - 5} width={w} height={10} fill={`url(#${id}h)`} />
            {Array.from({ length: Math.ceil(w / 9) }, (_, k) => (
              <path key={k} d={`M${k * 9} ${y - 5}l4 10`} stroke="#3b1806" strokeWidth={1.6} opacity={0.7} />
            ))}
          </g>
        ))}
        {[cx - rx * 0.35, cx + rx * 0.4].map((x, i) => (
          <g key={`v${i}`}>
            <rect x={x - 4.5} y={0} width={9} height={h} fill={`url(#${id}v)`} />
            {Array.from({ length: Math.ceil(h / 9) }, (_, k) => (
              <path key={k} d={`M${x - 4.5} ${k * 9}l9 4`} stroke="#3b1806" strokeWidth={1.4} opacity={0.7} />
            ))}
          </g>
        ))}
      </g>
      <path d={hole} fill="none" className="spall__edge" />
    </svg>
  );
}

/** Page-wide damage layer that sits behind every page's content. */
export function PageDamage() {
  return (
    <div className="page-damage" aria-hidden="true">
      <Spall seed={3} w={300} h={230} style={{ left: '-80px', top: '980px' }} />
      <Spall seed={23} w={220} h={170} bars={2} style={{ right: '-70px', top: '1260px' }} />
      <Spall seed={7} w={280} h={210} style={{ left: '-60px', top: '1900px' }} />
      <Spall seed={57} w={240} h={180} bars={2} style={{ right: '-50px', top: '2500px' }} />
    </div>
  );
}
