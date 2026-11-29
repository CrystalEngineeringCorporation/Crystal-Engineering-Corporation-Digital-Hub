/**
 * "น้องบล็อก" — an original site mascot: a little AAC-block site engineer built from CSS 3D boxes
 * (white hard hat, green hi-vis vest, tablet in one hand, tape measure in the other). It wanders to random spots on screen, turns to face
 * where it walks, idles and looks around, and hops when tapped. Static under reduced motion.
 */
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';

type BoxProps = { w: number; h: number; d: number; x?: number; y?: number; z?: number; c: string; className?: string; sideClass?: string; children?: ReactNode };

/** A CSS 3D box centred on (x, y, z). Faces are shaded from one base colour. */
function Box({ w, h, d, x = 0, y = 0, z = 0, c, className, sideClass, children }: BoxProps) {
  const face = (fw: number, fh: number, t: string, shade: number, extra?: ReactNode, side = false): ReactNode => (
    <div
      className={`vx__f${side && sideClass ? ` ${sideClass}` : ''}`}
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
      {face(w, h, `translateZ(${d / 2}px)`, 0, children, true)}
      {face(w, h, `rotateY(180deg) translateZ(${d / 2}px)`, -30, undefined, true)}
      {face(d, h, `rotateY(90deg) translateZ(${w / 2}px)`, -18, undefined, true)}
      {face(d, h, `rotateY(-90deg) translateZ(${w / 2}px)`, -18, undefined, true)}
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
            {/* AAC block body wearing a green hi-vis vest */}
            <Box w={34} h={26} d={24} y={-8} c="#e9e7e0" className="buddy__body" sideClass="buddy__vest">
              <span className="buddy__eye buddy__eye--l" />
              <span className="buddy__eye buddy__eye--r" />
              <span className="buddy__mouth" />
              <span className="buddy__badge" />
            </Box>
            {/* white engineer's hard hat: dome + brim + ridge */}
            <Box w={28} h={9} d={22} y={-26} c="#f4f4ef" />
            <Box w={38} h={3} d={30} y={-21} z={2} c="#dedcd4" />
            <Box w={6} h={10} d={20} y={-28} c="#ffffff" />
            {/* left arm holding a tablet with a drawing on screen */}
            <div className="buddy__arm buddy__arm--l">
              <Box w={6} h={13} d={6} x={-20} y={-6} c="#43c22a" />
              <div className="buddy__tablet">
                <Box w={17} h={13} d={2} x={-15} y={0} z={15} c="#1d1f22">
                  <span className="buddy__screen" />
                </Box>
              </div>
            </div>
            {/* right arm holding a tape measure */}
            <div className="buddy__arm buddy__arm--r">
              <Box w={6} h={13} d={6} x={20} y={-6} c="#43c22a" />
              <Box w={10} h={10} d={6} x={21} y={4} z={5} c="#f2c230">
                <span className="buddy__reel" />
              </Box>
              <div className="buddy__tape">
                <Box w={16} h={2} d={4} x={33} y={8} z={5} c="#f6d84a">
                  <span className="buddy__ticks" />
                </Box>
              </div>
            </div>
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
