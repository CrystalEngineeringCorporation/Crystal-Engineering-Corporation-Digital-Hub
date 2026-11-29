/**
 * Hero column pour: a cut-away plywood column form with a rusty rebar cage, running down the
 * hero's left edge from the yellow eyebrow marker to the roof of the mixer truck. A pump hose
 * feeds concrete from the top; it falls inside the form and fills the column from the bottom up,
 * holds, then the cycle repeats. Height follows the truck's position (ResizeObserver).
 * Decorative only (aria-hidden).
 */
import { useEffect, useRef, useState } from 'react';
import { CONCRETE_TEXTURE } from './concreteTexture';

const W = 64; // drawing width (px)
const TOP = 34; // top of the form inside the drawing

export function PourColumn() {
  const ref = useRef<HTMLDivElement>(null);
  const [h, setH] = useState(0);

  useEffect(() => {
    const el = ref.current;
    const hero = el?.closest('.hero');
    if (!el || !hero) return;
    const measure = () => {
      const truck = hero.querySelector('.site-scene__truck-roof');
      if (!truck) return;
      const box = el.getBoundingClientRect();
      const tf = getComputedStyle(el).transform;
      const scale = tf && tf !== 'none' ? new DOMMatrixReadOnly(tf).a : 1; // CSS scale on small screens
      const roof = truck.getBoundingClientRect().top;
      setH(Math.max(160, Math.round((roof - box.top) / (scale || 1))));
    };
    measure();
    const raf = requestAnimationFrame(measure);
    document.fonts?.ready.then(measure).catch(() => undefined);
    const ro = new ResizeObserver(measure);
    ro.observe(hero);
    const scene = hero.querySelector('.site-scene');
    if (scene) ro.observe(scene);
    window.addEventListener('resize', measure);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  const fh = Math.max(0, h - TOP - 6); // form height
  const stirrups: string[] = [];
  for (let y = TOP + 10; y < h - 8; y += 14) stirrups.push(`M15 ${y}H49`);
  const clamps: number[] = [];
  for (let y = TOP + 40; y < h - 20; y += 78) clamps.push(y);

  return (
    <div ref={ref} className="pour-col" aria-hidden="true" style={{ height: h || undefined }}>
      {h > 0 && (
        <svg width={W + 60} height={h} viewBox={`0 0 ${W + 60} ${h}`} focusable="false">
          <defs>
            <pattern id="pc-rise" width="56" height="56" patternUnits="userSpaceOnUse">
              <image href={CONCRETE_TEXTURE} width="56" height="56" preserveAspectRatio="none" />
              <animateTransform attributeName="patternTransform" type="translate" from="0 0" to="0 56" dur="3.2s" repeatCount="indefinite" />
            </pattern>
            <pattern id="pc-fall" width="28" height="28" patternUnits="userSpaceOnUse">
              <image href={CONCRETE_TEXTURE} width="28" height="28" preserveAspectRatio="none" />
              <animateTransform attributeName="patternTransform" type="translate" from="0 0" to="0 28" dur=".45s" repeatCount="indefinite" />
            </pattern>
            <linearGradient id="pc-shade" x1="0" x2="1">
              <stop offset="0" stopColor="#000" stopOpacity=".45" />
              <stop offset=".3" stopColor="#fff" stopOpacity=".14" />
              <stop offset=".6" stopColor="#000" stopOpacity="0" />
              <stop offset="1" stopColor="#000" stopOpacity=".5" />
            </linearGradient>
            <linearGradient id="pc-ply" x1="0" x2="1">
              <stop offset="0" stopColor="#c99a5e" />
              <stop offset=".5" stopColor="#b8854b" />
              <stop offset="1" stopColor="#8f6233" />
            </linearGradient>
            <linearGradient id="pc-hose" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#ff8a3d" />
              <stop offset=".45" stopColor="#e2500a" />
              <stop offset="1" stopColor="#7a2a05" />
            </linearGradient>
            <linearGradient id="pc-steel" x1="0" x2="1">
              <stop offset="0" stopColor="#d9dadb" />
              <stop offset=".5" stopColor="#7d8083" />
              <stop offset="1" stopColor="#3b3d3f" />
            </linearGradient>
            <clipPath id="pc-inside">
              <rect x="12" y={TOP} width="40" height={fh} />
            </clipPath>
          </defs>

          {/* inside of the form (shadow) */}
          <rect x="12" y={TOP} width="40" height={fh} fill="rgba(0,0,0,.45)" />

          {/* rebar cage: 4 main bars + stirrups */}
          <g className="pour-col__rebar">
            {[18, 27, 37, 46].map((x) => (
              <path key={x} d={`M${x} ${TOP - 14}V${h - 4}`} strokeWidth={2.6} />
            ))}
            <path d={stirrups.join('')} strokeWidth={1.4} />
          </g>

          <g clipPath="url(#pc-inside)">
            {/* falling stream */}
            <rect className="pour-col__stream" x="27" y={TOP - 4} width="10" height={fh + 4} fill="url(#pc-fall)" />
            {/* rising concrete with lumpy top */}
            <g className="pour-col__fill" style={{ ['--fh' as string]: `${fh}px` }}>
              <rect x="10" y={TOP + fh} width="44" height={fh + 20} fill="url(#pc-rise)" />
              <rect x="10" y={TOP + fh} width="44" height={fh + 20} fill="url(#pc-shade)" />
              <path
                d={`M10 ${TOP + fh + 2}q5 -7 10 -3t11 -4t10 3t13 -2v8h-44z`}
                fill="url(#pc-rise)"
              />
              <path d={`M12 ${TOP + fh - 2}q6 -5 12 -2t10 -3t10 2t8 -1`} fill="none" stroke="rgba(255,255,255,.5)" strokeWidth={1.1} />
            </g>
          </g>

          {/* plywood form sides (front cut away) + steel clamps */}
          <rect x="4" y={TOP} width="8" height={fh} fill="url(#pc-ply)" stroke="#5e3f1c" strokeWidth={1} />
          <rect x="52" y={TOP} width="8" height={fh} fill="url(#pc-ply)" stroke="#5e3f1c" strokeWidth={1} />
          {clamps.map((y) => (
            <g key={y}>
              <rect x="1" y={y} width="62" height="6" fill="url(#pc-steel)" stroke="#111" strokeWidth={0.8} />
              <circle cx="4" cy={y + 3} r="1.6" fill="#222" />
              <circle cx="60" cy={y + 3} r="1.6" fill="#222" />
            </g>
          ))}
          {/* base plate on the truck roof */}
          <rect x="0" y={h - 6} width={W} height="6" fill="#3b3d3f" stroke="#111" strokeWidth={0.8} />

          {/* hopper + pump hose curling in from the yellow marker */}
          <path d={`M14 ${TOP - 2}L22 ${TOP - 16}H42L50 ${TOP - 2}Z`} fill="url(#pc-steel)" stroke="#111" strokeWidth={1.2} />
          <path d={`M${W + 58} 12 C${W + 20} 8 44 4 34 ${TOP - 18}`} fill="none" stroke="#151515" strokeWidth={16} strokeLinecap="round" />
          <path d={`M${W + 58} 12 C${W + 20} 8 44 4 34 ${TOP - 18}`} fill="none" stroke="url(#pc-hose)" strokeWidth={12.5} strokeLinecap="round" />
          <path className="pour-col__ribs" d={`M${W + 58} 12 C${W + 20} 8 44 4 34 ${TOP - 18}`} />
        </svg>
      )}
    </div>
  );
}
