/** Seeded crack generators and CSS crack textures for the raw site theme. */
export const rng = (seed: number) => {
  let s = seed % 2147483647 || 1;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
};

export type Seg = { d: string; w: number };

/** Branching crack from (x,y) heading `a` radians. */
export function crack(r: () => number, x: number, y: number, a: number, len: number, w: number, depth = 0): Seg[] {
  const out: Seg[] = [];
  let cx = x;
  let cy = y;
  let d = `M${cx.toFixed(1)} ${cy.toFixed(1)}`;
  const steps = 5 + Math.floor(r() * 5);
  for (let i = 0; i < steps; i++) {
    a += (r() - 0.5) * 0.9;
    const l = len / steps;
    cx += Math.cos(a) * l;
    cy += Math.sin(a) * l;
    d += `L${cx.toFixed(1)} ${cy.toFixed(1)}`;
    if (depth < 2 && r() < 0.28) out.push(...crack(r, cx, cy, a + (r() > 0.5 ? 0.9 : -0.9), len * 0.45, w * 0.55, depth + 1));
  }
  out.unshift({ d, w });
  return out;
}

/** Crack network as an SVG string — used for CSS background layers. */
export function crackSVG(seed: number, W: number, H: number, n: number): string {
  const r = rng(seed);
  const segs: Seg[] = [];
  for (let i = 0; i < n; i++) {
    const x = r() * W;
    const y = r() * H;
    segs.push(...crack(r, x, y, r() * Math.PI * 2, 80 + r() * 140, 1.6 + r() * 1.4));
  }
  const paths = segs
    .map(
      (s) =>
        `<path d='${s.d}' stroke='rgba(255,255,255,.35)' stroke-width='${(s.w * 0.6).toFixed(2)}' transform='translate(1 1)'/><path d='${s.d}' stroke='rgba(0,0,0,.72)' stroke-width='${s.w.toFixed(2)}'/>`,
    )
    .join('');
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='${W}' height='${H}'><g fill='none' stroke-linecap='round' stroke-linejoin='round'>${paths}</g></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

/** Install crack textures as CSS custom properties (--crack-a/b/c). */
export function installCrackTextures() {
  const root = document.documentElement.style;
  root.setProperty('--crack-a', crackSVG(11, 520, 420, 3));
  root.setProperty('--crack-b', crackSVG(29, 360, 300, 2));
  root.setProperty('--crack-c', crackSVG(83, 900, 700, 5));
}

