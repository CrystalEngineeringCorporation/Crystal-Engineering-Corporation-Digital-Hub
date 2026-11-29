/**
 * "น้องบล็อก" — an original site mascot: a little AAC-block worker built from CSS 3D boxes
 * (hard hat, hi-vis band, stubby legs). It wanders to random spots on screen, turns to face
 * where it walks, idles and looks around, and hops when tapped. Static under reduced motion.
 */
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';

type BoxProps = { w: number; h: number; d: number; x?: number; y?: number; z?: number; c: string; className?: string; children?: ReactNode };

/** A CSS 3D box centred on (x, y, z). Faces are shaded from one base colour. */
function Box({ w, h, d, x = 0, y = 0, z = 0, c, className, children }: BoxProps) {
  const face = (fw: number, fh: number, t: string, shade: number, extra?: ReactNode): ReactNode => (
    <div
      className="vx__f"
      style={{
        width: fw,
        height: fh,
        marginLeft: -fw / 2,
        marginTop: -fh / 2,
        transform: t,
        backgroundColor: `color-mix(in srgb, ${c} ${100 - Math.abs(shade)}%, ${shade < 0 ? '#000' : '#fff'})`,
      }}
    >
      {extra}
    </div>
  );
  return (
    <div className={`vx ${className ?? ''}`} style={{ transform: `translate3d(${x}px, ${y}px, ${z}px)` } as CSSProperties}>
      {face(w, h, `translateZ(${d / 2}px)`, 0, children)}
      {face(w, h, `rotateY(180deg) translateZ(${d / 2}px)`, -30)}
      {face(d, h, `rotateY(90deg) translateZ(${w / 2}px)`, -18)}
      {face(d, h, `rotateY(-90deg) translateZ(${w / 2}px)`, -18)}
      {face(w, d, `rotateX(90deg) translateZ(${h / 2}px)`, 16)}
      {face(w, d, `rotateX(-90deg) translateZ(${h / 2}px)`, -40)}
    </div>
  );
}

export function SiteBuddy() {
  const ref = useRef<HTMLButtonElement>(null);
  const rig = useRef<HTMLDivElement>(null);
  const [walking, setWalking] = useState(false);
  const [hop, setHop] = useState(false);

  useEffect(() => {
    const el = ref.current;
    const r = rig.current;
    if (!el || !r) return;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const bounds = () => ({ x0: 24, x1: window.innerWidth - 70, y0: 150, y1: window.innerHeight - 70 });
    let { x1, y1 } = bounds();
    let x = x1 - 40;
    let y = y1 - 10;
    let tx = x;
    let ty = y;
    let ang = 20;
    let wait = 1200;
    let last = performance.now();
    let raf = 0;
    const place = () => {
      el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
      r.style.transform = `rotateX(-16deg) rotateY(${ang.toFixed(1)}deg)`;
    };
    place();
    if (reduce) return;
    const pick = () => {
      const b = bounds();
      x1 = b.x1;
      y1 = b.y1;
      tx = b.x0 + Math.random() * (b.x1 - b.x0);
      ty = b.y0 + Math.random() * (b.y1 - b.y0);
    };
    const tick = (now: number) => {
      const dt = Math.min(64, now - last);
      last = now;
      if (wait > 0) {
        wait -= dt;
        ang += Math.sin(now / 500) * 0.6; // look around while idle
        if (wait <= 0) {
          pick();
          setWalking(true);
        }
      } else {
        const dx = tx - x;
        const dy = ty - y;
        const dist = Math.hypot(dx, dy);
        if (dist < 2) {
          wait = 1200 + Math.random() * 2600;
          setWalking(false);
        } else {
          const sp = (58 * dt) / 1000;
          x += (dx / dist) * Math.min(sp, dist);
          y += (dy / dist) * Math.min(sp, dist);
          const want = (Math.atan2(dx, dy) * 180) / Math.PI; // 0 = facing the viewer
          let diff = ((want - ang + 540) % 360) - 180;
          diff = Math.max(-6, Math.min(6, diff));
          ang += diff;
        }
      }
      x = Math.min(Math.max(x, 0), x1);
      y = Math.min(Math.max(y, 0), y1);
      place();
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <button
      ref={ref}
      type="button"
      className={`buddy${walking ? ' is-walking' : ''}${hop ? ' is-hop' : ''}`}
      aria-label="น้องบล็อก"
      title="น้องบล็อก"
      tabIndex={-1}
      onClick={() => {
        setHop(true);
        window.setTimeout(() => setHop(false), 650);
      }}
    >
      <span className="buddy__shadow" />
      <div className="buddy__stage">
        <div ref={rig} className="buddy__rig">
          <div className="buddy__bob">
            {/* AAC block body with face + hi-vis band */}
            <Box w={34} h={26} d={24} y={-8} c="#e9e7e0" className="buddy__body">
              <span className="buddy__eye buddy__eye--l" />
              <span className="buddy__eye buddy__eye--r" />
              <span className="buddy__mouth" />
              <span className="buddy__band" />
            </Box>
            {/* hard hat: dome + brim */}
            <Box w={28} h={9} d={22} y={-26} c="#f2c230" />
            <Box w={38} h={3} d={30} y={-21} z={2} c="#e0ad18" />
            <Box w={6} h={10} d={20} y={-28} c="#f6d35a" />
          </div>
          {/* legs */}
          <div className="buddy__leg buddy__leg--l">
            <Box w={9} h={12} d={9} x={-8} y={10} c="#3b3d3f" />
          </div>
          <div className="buddy__leg buddy__leg--r">
            <Box w={9} h={12} d={9} x={8} y={10} c="#3b3d3f" />
          </div>
        </div>
      </div>
    </button>
  );
}
