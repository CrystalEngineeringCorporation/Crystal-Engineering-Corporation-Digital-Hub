/**
 * Page backdrop: hand-drafted drawings sketched onto the concrete wall behind every page.
 * Left: an L-shaped pool villa plan (rooms washed in, furniture, pool, deck, landscape).
 * Right: a two-point-perspective sketch of a modern two-storey house with construction lines.
 * Lines draw themselves like pencil (day) / chalk (night), hold, then redraw. Decorative only.
 */

/* ---------- shared ---------- */
const rng = (seed: number) => {
  let s = seed;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
};
/** Per-drawing stagger counter: each call returns the next `--i` for the draw animation. */
const makeStep = () => {
  let i = 0;
  return () => ({ ['--i' as string]: i++ });
};

/** A pencil-like scribble circle (tree canopy / shrub). */
function scribble(r: () => number, cx: number, cy: number, rad: number, turns = 3): string {
  let d = '';
  const n = 26 * turns;
  for (let k = 0; k <= n; k++) {
    const t = (k / 26) * Math.PI * 2;
    const rr = rad * (0.78 + r() * 0.3);
    const x = cx + Math.cos(t) * rr;
    const y = cy + Math.sin(t) * rr * 0.92;
    d += `${k ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  return d;
}

/* ---------- left: villa plan (metres → px) ---------- */
const M = 22;
const O = 70;
const p = (x: number, y: number) => `${(O + x * M).toFixed(1)} ${(O + y * M).toFixed(1)}`;
const seg = (x1: number, y1: number, x2: number, y2: number) => `M${p(x1, y1)}L${p(x2, y2)}`;
const box = (x: number, y: number, w: number, h: number) => `M${p(x, y)}L${p(x + w, y)}L${p(x + w, y + h)}L${p(x, y + h)}Z`;

const PLAN_WALLS = [
  // wing A (bedrooms), x 0-20, y 0-9
  seg(0, 0, 20, 0), seg(20, 0, 20, 9), seg(20, 9, 10, 9), seg(0, 0, 0, 26),
  seg(6, 0, 6, 4.4), seg(6, 5.4, 6, 5.5), seg(12, 0, 12, 4.4), seg(15, 0, 15, 4), seg(15, 5, 15, 9),
  seg(0, 5.5, 5, 5.5), seg(6, 5.5, 11, 5.5), seg(12, 5.5, 15, 5.5), seg(12, 4, 15, 4),
  // wing B (living), x 0-10, y 9-26
  seg(10, 9, 10, 13), seg(10, 16, 10, 26), seg(10, 26, 0, 26), seg(0, 17, 4, 17), seg(6, 17, 10, 17), seg(0, 22, 6, 22), seg(6, 22, 6, 26),
];
const PLAN_OPENINGS = [
  // door swings
  `M${p(6, 4.4)}L${p(5, 4.4)}A${M} ${M} 0 0 1 ${p(6, 5.4)}`,
  `M${p(12, 4.4)}L${p(13, 4.4)}A${M} ${M} 0 0 0 ${p(12, 5.4)}`,
  `M${p(15, 4)}L${p(16, 4)}A${M} ${M} 0 0 1 ${p(15, 5)}`,
  `M${p(4, 17)}L${p(4, 18)}A${M * 2} ${M * 2} 0 0 0 ${p(6, 17)}`,
  // sliding glass to the deck
  `M${p(10, 13)}L${p(10, 16)}M${p(10.25, 13)}L${p(10.25, 14.6)}M${p(9.75, 14.4)}L${p(9.75, 16)}`,
];
const PLAN_FURN = [
  // beds
  box(1, 0.8, 3.2, 3.6), `M${p(1, 1.6)}L${p(4.2, 1.6)}`, box(7, 0.8, 3.2, 3.6), `M${p(7, 1.6)}L${p(10.2, 1.6)}`,
  box(16, 1.2, 3.4, 4), `M${p(16, 2)}L${p(19.4, 2)}`,
  // bath: tub + basins + WC
  `M${p(12.4, 0.4)}L${p(14.6, 0.4)}L${p(14.6, 1.8)}L${p(12.4, 1.8)}Z`, `M${p(12.6, 2.6)}m-8 0a8 9 0 1 0 16 0a8 9 0 1 0 -16 0`,
  // living: L sofa + coffee table + rug
  `M${p(1, 10)}L${p(1, 14.5)}L${p(5, 14.5)}L${p(5, 13.6)}L${p(1.9, 13.6)}L${p(1.9, 10)}Z`, box(3, 10.8, 2.6, 1.8), box(2.4, 10.2, 5.8, 3),
  // dining table + 8 chairs
  box(2.5, 18.6, 5, 1.8),
  ...[3, 4.6, 6.2].flatMap((x) => [box(x, 18, 0.9, 0.5), box(x, 20.5, 0.9, 0.5)]), box(1.9, 19.2, 0.5, 0.6), box(7.6, 19.2, 0.5, 0.6),
  // kitchen counter + island
  `M${p(0.6, 22.6)}L${p(0.6, 25.4)}L${p(5.4, 25.4)}`, box(2, 23.2, 2.4, 1),
];
const PLAN_POOL = box(12.5, 12, 5.5, 13);
const PLAN_DECK = (() => {
  let d = '';
  for (let x = 11; x <= 20; x += 0.5) d += seg(x, 10.5, x, 27);
  return d;
})();
const PLAN_WATER = (() => {
  let d = '';
  for (let y = 13; y < 25; y += 1.4) {
    d += `M${p(13, y)}`;
    for (let x = 13; x < 17.6; x += 0.9) d += `Q${p(x + 0.22, y - 0.25)} ${p(x + 0.45, y)}T${p(x + 0.9, y)}`;
  }
  return d;
})();
const PLAN_WASH: [number, number, number, number, string][] = [
  [0, 0, 6, 5.5, 'a'],
  [6, 0, 6, 5.5, 'b'],
  [12, 0, 3, 4, 'c'],
  [15, 0, 5, 9, 'a'],
  [0, 9, 10, 8, 'b'],
  [0, 17, 10, 5, 'a'],
  [0, 22, 10, 4, 'c'],
];

export function PlanSketch() {
  const r = rng(907);
  const trees = [
    [22, 3, 2.2],
    [23.5, 8, 1.6],
    [22.5, 13, 2],
    [-1.8, 28.5, 1.8],
    [3, 29.4, 2.4],
    [8, 29, 1.6],
    [21.5, 22, 2.4],
    [13, 29, 1.8],
  ].map(([x, y, s]) => scribble(r, O + x * M, O + y * M, s * M, 3));
  const step = makeStep();
  return (
    <svg className="sketch sketch--plan" viewBox="0 0 640 760" preserveAspectRatio="xMinYMin meet" focusable="false">
      {PLAN_WASH.map(([x, y, w, h, t], k) => (
        <path key={k} className={`sk-wash sk-wash--${t}`} d={box(x, y, w, h)} style={step()} />
      ))}
      <path className="sk-wash sk-wash--pool" d={PLAN_POOL} style={step()} />
      <path className="sk-fine" d={PLAN_DECK} pathLength={1} style={step()} />
      {PLAN_WALLS.map((w, k) => (
        <path key={k} className="sk-wall" d={w} pathLength={1} style={step()} />
      ))}
      <path className="sk-line" d={PLAN_POOL} pathLength={1} style={step()} />
      <path className="sk-water" d={PLAN_WATER} pathLength={1} style={step()} />
      {PLAN_OPENINGS.map((w, k) => (
        <path key={k} className="sk-line" d={w} pathLength={1} style={step()} />
      ))}
      <path className="sk-line sk-line--soft" d={PLAN_FURN.join('')} pathLength={1} style={step()} />
      {trees.map((d, k) => (
        <path key={k} className="sk-tree" d={d} pathLength={1} style={step()} />
      ))}
    </svg>
  );
}

/* ---------- right: two-point perspective house ---------- */
const HZ = 380; // horizon
const VL = -620; // left vanishing point x
const VR = 1500; // right vanishing point x
const CX = 380; // near corner x
/** Point on the line from (x0,y0) toward a vanishing point, t ∈ [0,1]. */
const toVP = (x0: number, y0: number, vx: number, t: number): [number, number] => [x0 + (vx - x0) * t, y0 + (HZ - y0) * t];
const pt = ([x, y]: [number, number]) => `${x.toFixed(1)} ${y.toFixed(1)}`;

function houseLines() {
  const G = 540; // ground at near corner
  const F1 = 395; // first floor
  const R = 250; // roof
  const L = 0.36; // left face depth
  const Rr = 0.28; // right face depth
  const out = { cons: '', frame: '', glass: '', timber: '', roof: '' };
  // construction lines to both vanishing points
  for (const y of [G, F1, R - 14]) {
    out.cons += `M${pt([CX, y])}L${pt(toVP(CX, y, VL, 0.75))}M${pt([CX, y])}L${pt(toVP(CX, y, VR, 0.55))}`;
  }
  out.cons += `M${-40} ${HZ}L800 ${HZ}`;
  // volume outline
  const lg = toVP(CX, G, VL, L);
  const lt = toVP(CX, R, VL, L);
  const rg = toVP(CX, G, VR, Rr);
  const rt = toVP(CX, R, VR, Rr);
  out.frame += `M${pt([CX, G])}L${pt([CX, R])}M${pt(lg)}L${pt(lt)}M${pt(rg)}L${pt(rt)}`;
  out.frame += `M${pt(lg)}L${pt([CX, G])}L${pt(rg)}M${pt(lt)}L${pt([CX, R])}L${pt(rt)}`;
  out.frame += `M${pt(toVP(CX, F1, VL, L))}L${pt([CX, F1])}L${pt(toVP(CX, F1, VR, Rr))}`;
  // cantilevered roof slab, overhanging both faces
  const o = 0.06;
  const a = toVP(CX + 0, R - 4, VL, L + o);
  const b = toVP(CX, R - 4, VL, -o);
  const c = toVP(CX, R - 4, VR, -o * 0.8);
  const d = toVP(CX, R - 4, VR, Rr + o);
  const a2 = toVP(CX, R - 20, VL, L + o);
  const b2 = toVP(CX, R - 20, VL, -o);
  const d2 = toVP(CX, R - 20, VR, Rr + o);
  out.roof += `M${pt(a)}L${pt(b)}L${pt(c)}L${pt(d)}M${pt(a2)}L${pt(b2)}L${pt(toVP(CX, R - 20, VR, -o * 0.8))}L${pt(d2)}M${pt(a)}L${pt(a2)}M${pt(b)}L${pt(b2)}M${pt(d)}L${pt(d2)}`;
  // right face: full-height glass on ground floor, mullions
  for (let k = 1; k < 7; k++) {
    const t = (Rr * k) / 7;
    out.glass += `M${pt(toVP(CX, G, VR, t))}L${pt(toVP(CX, F1, VR, t))}`;
  }
  out.glass += `M${pt(toVP(CX, G - 70, VR, 0.02))}L${pt(toVP(CX, G - 70, VR, Rr - 0.02))}`;
  // right face upper: ribbon window
  out.glass += `M${pt(toVP(CX, F1 - 40, VR, 0.06))}L${pt(toVP(CX, F1 - 40, VR, Rr - 0.04))}L${pt(toVP(CX, F1 - 95, VR, Rr - 0.04))}L${pt(toVP(CX, F1 - 95, VR, 0.06))}Z`;
  // left face upper: vertical timber cladding
  for (let k = 1; k < 34; k++) {
    const t = (L * k) / 34;
    out.timber += `M${pt(toVP(CX, F1, VL, t))}L${pt(toVP(CX, R, VL, t))}`;
  }
  // left face ground: door + window
  out.glass += `M${pt(toVP(CX, G, VL, 0.06))}L${pt(toVP(CX, G - 105, VL, 0.06))}L${pt(toVP(CX, G - 105, VL, 0.1))}L${pt(toVP(CX, G, VL, 0.1))}`;
  out.glass += `M${pt(toVP(CX, G - 30, VL, 0.16))}L${pt(toVP(CX, G - 30, VL, 0.31))}L${pt(toVP(CX, G - 110, VL, 0.31))}L${pt(toVP(CX, G - 110, VL, 0.16))}Z`;
  return out;
}

export function HouseSketch() {
  const h = houseLines();
  const r = rng(331);
  const trees = [scribble(r, 120, 420, 60, 4), scribble(r, 170, 470, 42, 3), scribble(r, 690, 470, 50, 3), scribble(r, 620, 520, 30, 2)];
  const trunk = 'M120 470L124 545M690 515L692 548';
  let grass = '';
  for (let k = 0; k < 70; k++) {
    const x = 20 + r() * 740;
    const y = 545 + r() * 30;
    grass += `M${x.toFixed(1)} ${y.toFixed(1)}l${(r() * 4 - 2).toFixed(1)} -${(5 + r() * 8).toFixed(1)}`;
  }
  const step = makeStep();
  return (
    <svg className="sketch sketch--house" viewBox="0 0 780 600" preserveAspectRatio="xMaxYMin meet" focusable="false">
      <path className="sk-cons" d={h.cons} pathLength={1} style={step()} />
      <path className="sk-wash sk-wash--glass" d={`M${pt([CX, 540])}L${pt(toVP(CX, 540, VR, 0.28))}L${pt(toVP(CX, 395, VR, 0.28))}L${pt([CX, 395])}Z`} style={step()} />
      <path className="sk-wash sk-wash--a" d={`M${pt([CX, 395])}L${pt(toVP(CX, 395, VL, 0.36))}L${pt(toVP(CX, 250, VL, 0.36))}L${pt([CX, 250])}Z`} style={step()} />
      <path className="sk-wall" d={h.frame} pathLength={1} style={step()} />
      <path className="sk-wall" d={h.roof} pathLength={1} style={step()} />
      <path className="sk-line" d={h.glass} pathLength={1} style={step()} />
      <path className="sk-fine" d={h.timber} pathLength={1} style={step()} />
      <path className="sk-line sk-line--soft" d={`M0 548L780 548${trunk}`} pathLength={1} style={step()} />
      {trees.map((d, k) => (
        <path key={k} className="sk-tree" d={d} pathLength={1} style={step()} />
      ))}
      <path className="sk-fine" d={grass} pathLength={1} style={step()} />
    </svg>
  );
}

export function SketchBackdrop() {
  return (
    <div className="sketch-backdrop" aria-hidden="true">
      <PlanSketch />
      <HouseSketch />
    </div>
  );
}
