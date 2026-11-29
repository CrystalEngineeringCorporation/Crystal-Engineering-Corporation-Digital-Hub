/**
 * Decorative drafting board for the dashboard: a 2D floor plan that draws itself like a
 * shop drawing (walls → openings → grid & dimensions → room names), beside a 3D wireframe
 * of the same house turning slowly. Purely visual (aria-hidden).
 */
import { useEffect, useRef } from 'react';
import { useI18n } from '../../i18n/useI18n';

/* ---------------- 2D plan (metres) ---------------- */
const S = 34; // px per metre
const OX = 64; // plan origin in the svg
const OY = 86;
const P = (x: number, y: number) => `${(OX + x * S).toFixed(1)} ${(OY + y * S).toFixed(1)}`;
const L = (a: [number, number], b: [number, number]) => `M${P(...a)}L${P(...b)}`;

const WALLS: string[] = [
  L([0, 0], [12, 0]),
  L([12, 0], [12, 8]),
  L([12, 8], [3, 8]),
  L([2, 8], [0, 8]),
  L([0, 8], [0, 0]),
  L([5, 0], [5, 2.6]),
  L([5, 3.6], [5, 5.2]),
  L([5, 6.8], [5, 8]),
  L([5, 4.5], [10, 4.5]),
  L([10.9, 4.5], [12, 4.5]),
  L([9, 4.5], [9, 8]),
];
const DOORS: string[] = [
  `M${P(5, 2.6)}L${P(6, 2.6)}A${S} ${S} 0 0 1 ${P(5, 3.6)}`,
  `M${P(2, 8)}L${P(2, 7)}A${S} ${S} 0 0 1 ${P(3, 8)}`,
  `M${P(10, 4.5)}L${P(10, 5.4)}A${0.9 * S} ${0.9 * S} 0 0 0 ${P(10.9, 4.5)}`,
];
const WINDOWS: [number, number, number, number][] = [
  [1.5, 0, 3.5, 0],
  [7.5, 0, 10, 0],
  [12, 1, 12, 3],
  [0, 3, 0, 5.5],
];
const FURNITURE: string[] = [
  `M${P(9.2, 0.5)}L${P(11.5, 0.5)}L${P(11.5, 3)}L${P(9.2, 3)}Z M${P(9.2, 1.1)}L${P(11.5, 1.1)}`, // bed
  `M${P(0.5, 0.6)}L${P(1.4, 0.6)}L${P(1.4, 3)}L${P(0.5, 3)}Z`, // sofa
  `M${P(2.4, 1.2)}L${P(3.8, 1.2)}L${P(3.8, 2.4)}L${P(2.4, 2.4)}Z`, // table
  `M${P(5.3, 7.4)}L${P(8.7, 7.4)}M${P(5.3, 7.4)}L${P(5.3, 8)}`, // counter
  `M${P(11.2, 7)}m-10 0a10 12 0 1 0 20 0a10 12 0 1 0 -20 0`, // WC
];
const GRID_X: [string, number][] = [
  ['A', 0],
  ['B', 5],
  ['C', 9],
  ['D', 12],
];
const GRID_Y: [string, number][] = [
  ['1', 0],
  ['2', 4.5],
  ['3', 8],
];
const ROOMS = {
  th: [
    ['ห้องนั่งเล่น', 2.5, 5.3],
    ['ห้องนอน', 7, 2.3],
    ['ครัว', 7, 6.4],
    ['ห้องน้ำ', 10.5, 6],
  ],
  en: [
    ['LIVING', 2.5, 5.3],
    ['BEDROOM', 7, 2.3],
    ['KITCHEN', 7, 6.4],
    ['BATH', 10.5, 6],
  ],
} as const;

function Plan2D({ lang }: { lang: 'th' | 'en' }) {
  let i = 0;
  const d = () => ({ style: { ['--i' as string]: i++ } });
  return (
    <svg className="draft__plan" viewBox="0 0 530 440" preserveAspectRatio="xMidYMid meet" focusable="false">
      {/* grid lines + bubbles */}
      {GRID_X.map(([n, x]) => (
        <g key={n} className="draft__grid" {...d()}>
          <path d={`M${P(x, -1.1)}L${P(x, 9.1)}`} pathLength={1} />
          <circle cx={OX + x * S} cy={OY + 9.5 * S} r={11} />
          <text x={OX + x * S} y={OY + 9.5 * S + 4}>
            {n}
          </text>
        </g>
      ))}
      {GRID_Y.map(([n, y]) => (
        <g key={n} className="draft__grid" {...d()}>
          <path d={`M${P(-1.1, y)}L${P(12.6, y)}`} pathLength={1} />
          <circle cx={OX - 1.5 * S} cy={OY + y * S} r={11} />
          <text x={OX - 1.5 * S} y={OY + y * S + 4}>
            {n}
          </text>
        </g>
      ))}
      {/* walls: double line = thick ink + paper core */}
      {WALLS.map((w, k) => (
        <g key={k} {...d()}>
          <path className="draft__wall" d={w} pathLength={1} />
          <path className="draft__wall-core" d={w} pathLength={1} />
        </g>
      ))}
      {WINDOWS.map(([x1, y1, x2, y2], k) => (
        <g key={k} className="draft__win" {...d()}>
          <path className="draft__wall" d={L([x1, y1], [x2, y2])} pathLength={1} />
          <path className="draft__wall-core" d={L([x1, y1], [x2, y2])} pathLength={1} />
          <path className="draft__glass" d={L([x1, y1], [x2, y2])} pathLength={1} />
        </g>
      ))}
      {DOORS.map((p, k) => (
        <path key={k} className="draft__door" d={p} pathLength={1} {...d()} />
      ))}
      {FURNITURE.map((p, k) => (
        <path key={k} className="draft__furn" d={p} pathLength={1} {...d()} />
      ))}
      {/* dimension chain on top + left */}
      <g className="draft__dim" {...d()}>
        <path d={`M${P(0, -0.6)}L${P(12, -0.6)}`} pathLength={1} />
        {[0, 5, 9, 12].map((x) => (
          <path key={x} d={`M${P(x, -0.8)}l8 -8 M${P(x, -0.8)}l-8 8`} transform={`translate(0 ${0.2 * S})`} />
        ))}
        <text x={OX + 2.5 * S} y={OY - 0.75 * S}>5.00</text>
        <text x={OX + 7 * S} y={OY - 0.75 * S}>4.00</text>
        <text x={OX + 10.5 * S} y={OY - 0.75 * S}>3.00</text>
      </g>
      <g className="draft__dim" {...d()}>
        <path d={`M${P(12.6, 0)}L${P(12.6, 8)}`} pathLength={1} />
        <text x={OX + 13 * S} y={OY + 2.25 * S} transform={`rotate(90 ${OX + 13 * S} ${OY + 2.25 * S})`}>4.50</text>
        <text x={OX + 13 * S} y={OY + 6.25 * S} transform={`rotate(90 ${OX + 13 * S} ${OY + 6.25 * S})`}>3.50</text>
      </g>
      {ROOMS[lang].map(([n, x, y]) => (
        <text key={n} className="draft__room" x={OX + x * S} y={OY + y * S} {...d()}>
          {n}
        </text>
      ))}
      <g className="draft__north" {...d()}>
        <circle cx={500} cy={40} r={14} />
        <path d="M500 24l6 18h-12z" />
        <text x={500} y={18}>N</text>
      </g>
    </svg>
  );
}

/* ---------------- 3D wireframe (metres) ---------------- */
type V = [number, number, number]; // x (width), y (up), z (depth)
const W = 12;
const D = 8;
const FL = 3; // storey height
function buildEdges(): [V, V][] {
  const e: [V, V][] = [];
  const rect = (y: number) => {
    const c: V[] = [
      [0, y, 0],
      [W, y, 0],
      [W, y, D],
      [0, y, D],
    ];
    for (let k = 0; k < 4; k++) e.push([c[k], c[(k + 1) % 4]]);
  };
  [0, FL, 2 * FL].forEach(rect);
  // columns on grid A-D × 1-3
  for (const x of [0, 5, 9, 12]) for (const z of [0, 4.5, 8]) e.push([[x, 0, z], [x, 2 * FL, z]]);
  // gable roof, ridge along x
  const r = 2 * FL + 2.6;
  e.push([[-0.6, 2 * FL - 0.2, -0.6], [-0.6, r, D / 2]], [[-0.6, r, D / 2], [-0.6, 2 * FL - 0.2, D + 0.6]]);
  e.push([[W + 0.6, 2 * FL - 0.2, -0.6], [W + 0.6, r, D / 2]], [[W + 0.6, r, D / 2], [W + 0.6, 2 * FL - 0.2, D + 0.6]]);
  e.push([[-0.6, r, D / 2], [W + 0.6, r, D / 2]], [[-0.6, 2 * FL - 0.2, -0.6], [W + 0.6, 2 * FL - 0.2, -0.6]], [[-0.6, 2 * FL - 0.2, D + 0.6], [W + 0.6, 2 * FL - 0.2, D + 0.6]]);
  // openings on the front face (z = 0)
  const win = (x: number, y: number, w: number, h: number) => {
    const c: V[] = [
      [x, y, 0],
      [x + w, y, 0],
      [x + w, y + h, 0],
      [x, y + h, 0],
    ];
    for (let k = 0; k < 4; k++) e.push([c[k], c[(k + 1) % 4]]);
  };
  win(1.5, 0.9, 2, 1.4);
  win(7.5, 0.9, 2.5, 1.4);
  win(1.5, FL + 0.9, 2, 1.4);
  win(6, FL + 0.9, 4, 1.4);
  win(2, 0, 1, 2.1);
  return e;
}
const EDGES = buildEdges();

function Model3D() {
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const svg = ref.current;
    if (!svg) return;
    const frame = svg.querySelector<SVGPathElement>('.draft__m-frame');
    const ground = svg.querySelector<SVGPathElement>('.draft__m-ground');
    if (!frame || !ground) return;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const cx = 210;
    const cy = 250;
    const sc = 15;
    const draw = (t: number) => {
      const a = reduce ? 0.6 : t / 6000;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const proj = ([x, y, z]: V) => {
        const px = x - W / 2;
        const pz = z - D / 2;
        const rx = px * ca - pz * sa;
        const rz = px * sa + pz * ca;
        return `${(cx + rx * sc).toFixed(1)} ${(cy - y * sc + rz * sc * 0.42).toFixed(1)}`;
      };
      frame.setAttribute('d', EDGES.map(([p, q]) => `M${proj(p)}L${proj(q)}`).join(''));
      let g = '';
      for (let k = -2; k <= 14; k += 2) g += `M${proj([k, 0, -2])}L${proj([k, 0, 10])}`;
      for (let k = -2; k <= 10; k += 2) g += `M${proj([-2, 0, k])}L${proj([14, 0, k])}`;
      ground.setAttribute('d', g);
    };
    let raf = 0;
    let visible = true;
    const loop = (t: number) => {
      draw(t);
      if (!reduce && visible) raf = requestAnimationFrame(loop);
    };
    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(loop);
    });
    io.observe(svg);
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, []);
  return (
    <svg ref={ref} className="draft__model" viewBox="0 0 420 330" preserveAspectRatio="xMidYMid meet" focusable="false">
      <path className="draft__m-ground" />
      <path className="draft__m-frame" />
    </svg>
  );
}

export function DraftingBoard() {
  const { lang } = useI18n();
  const th = lang !== 'en';
  return (
    <section className="draft" aria-hidden="true">
      <div className="draft__sheet draft__sheet--plan">
        <span className="draft__tag">{th ? 'แปลน 2D · ร่างแบบ' : '2D PLAN · DRAFTING'}</span>
        <Plan2D lang={th ? 'th' : 'en'} />
      </div>
      <div className="draft__sheet draft__sheet--model">
        <span className="draft__tag">{th ? 'โมเดล 3D' : '3D MODEL'}</span>
        <Model3D />
      </div>
      <div className="draft__title">
        <b>CRYSTAL ENGINEERING</b>
        <span>SHOP DRAWING</span>
        <span>{th ? 'แปลนพื้นชั้น 1' : 'GROUND FLOOR PLAN'}</span>
        <span>SCALE 1:100</span>
        <span>A-101</span>
      </div>
    </section>
  );
}
