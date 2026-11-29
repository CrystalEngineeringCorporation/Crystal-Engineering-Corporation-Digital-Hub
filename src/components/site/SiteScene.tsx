/**
 * Decorative construction-site scene for the dashboard hero.
 * Purely visual (aria-hidden): background skyline of job types (house, luxury villa,
 * condo, luxury condo), and in front a mixer truck, cement bags, sand & stone piles,
 * a concrete frame with rebar starters on steel scaffolding, a tower crane, a renovation
 * house on bamboo scaffolding, timber and rebar stacks, plus an engineer, a worker and an owner.
 */
import { asset } from '../../lib/asset';

const rnd = (seed: number) => {
  let s = seed;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
};

function stones() {
  const r = rnd(4021);
  return Array.from({ length: 46 }, (_, i) => {
    const x = 520 + r() * 74;
    const h = r() * r() * 34;
    return <circle key={i} cx={x} cy={372 - h} r={2.4 + r() * 3.2} fill={r() > 0.5 ? '#7a776f' : '#55524d'} />;
  });
}

function bricks() {
  const out = [];
  const r = rnd(77);
  for (let row = 0; row < 7; row++)
    for (let c = 0; c < 9; c++)
      out.push(
        <rect key={`${row}-${c}`} x={660 + c * 24 + (row % 2 ? 12 : 0)} y={312 + row * 9} width={22} height={7} fill={r() > 0.5 ? '#b5543a' : '#9e4730'} />,
      );
  return out;
}

/** Hard-hat figure. */
function Person({ x, hat, body, prop }: { x: number; hat: string; body: string; prop?: 'plan' | 'bag' | 'tie' }) {
  return (
    <g transform={`translate(${x} 318)`}>
      <rect x={-7} y={30} width={5} height={26} fill="#1e1e1e" />
      <rect x={2} y={30} width={5} height={26} fill="#1e1e1e" />
      <path d="M-10 4h20l2 28h-24z" fill={body} />
      {body !== '#2a2b2c' && <path d="M-10 14h20M-10 22h20" stroke="#e8e6df" strokeWidth={2.2} />}
      {prop === 'tie' && <path d="M0 5l-2 4 2 12 2-12z" fill="#c0392b" />}
      <circle cx={0} cy={-4} r={7} fill="#d9a77c" />
      <path d="M-9 -6a9 9 0 0 1 18 0z" fill={hat} />
      <rect x={-11} y={-7} width={22} height={3} fill={hat} />
      {prop === 'plan' && <rect x={9} y={8} width={18} height={6} rx={3} fill="#cfe3ef" stroke="#1f4e6b" transform="rotate(-25 9 8)" />}
      {prop === 'bag' && <rect x={-14} y={-20} width={28} height={13} rx={3} fill="#e4ded0" stroke="#8e877a" />}
    </g>
  );
}

export function SiteScene() {
  const ink = '#1c1c1b';
  return (
    <svg className="site-scene" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
      <defs>
        <pattern id="ss-hz" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="11" height="22" fill="#f2c230" />
          <rect x="11" width="11" height="22" fill="#111" />
        </pattern>
        <linearGradient id="ss-con" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#b3afa6" />
          <stop offset="1" stopColor="#848078" />
        </linearGradient>
        <linearGradient id="ss-drum" x1="0" x2="1">
          <stop offset="0" stopColor="#eeebe4" />
          <stop offset="1" stopColor="#9b978e" />
        </linearGradient>
        <linearGradient id="ss-glass" x1="0" x2="1">
          <stop offset="0" stopColor="#5d7f93" />
          <stop offset="1" stopColor="#2b4656" />
        </linearGradient>
        <pattern id="ss-aac" width="64" height="28" patternUnits="userSpaceOnUse">
          <rect width="64" height="28" fill="#b9b5ab" />
          <rect x="1" y="1" width="30" height="12" fill="#ebe9e2" />
          <rect x="33" y="1" width="30" height="12" fill="#e6e4dc" />
          <rect x="-15" y="15" width="30" height="12" fill="#e8e6df" />
          <rect x="17" y="15" width="30" height="12" fill="#ecebe5" />
          <rect x="49" y="15" width="30" height="12" fill="#e4e2da" />
          {[
            [6, 4], [14, 9], [24, 5], [40, 8], [52, 3], [58, 10], [4, 19], [12, 24], [27, 21], [36, 18], [44, 24], [55, 20], [20, 11], [47, 5],
          ].map(([x, y], k) => (
            <circle key={k} cx={x} cy={y} r={0.7} fill="#c9c6bd" />
          ))}
        </pattern>
        <linearGradient id="ss-beam" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#ffd98a" stopOpacity=".55" />
          <stop offset="1" stopColor="#ffd98a" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="ss-drum-shade" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".35" />
          <stop offset=".28" stopColor="#fff" stopOpacity="0" />
          <stop offset=".7" stopColor="#000" stopOpacity=".05" />
          <stop offset="1" stopColor="#000" stopOpacity=".35" />
        </linearGradient>
        <clipPath id="ss-dc">
          <path d="M170 270 L292 242 L312 286 L306 334 L180 342 Z" />
        </clipPath>
      </defs>

      {/* Background skyline: the jobs we build */}
      <g className="site-scene__far">
        {/* single-storey house */}
        <path d="M20 372V318l52-34 52 34v54z" fill="#a9a49a" />
        <rect x="58" y="336" width="20" height="36" fill="#8c877d" />
        {/* luxury villa */}
        <path d="M150 372V270h120v102zM140 270h140v-8H140z" fill="#a39e94" />
        <rect x="162" y="284" width="96" height="30" fill="url(#ss-glass)" opacity=".7" />
        <rect x="162" y="324" width="40" height="48" fill="url(#ss-glass)" opacity=".6" />
        {/* condo (regular) */}
        <rect x="380" y="150" width="96" height="222" fill="#9e998f" />
        {Array.from({ length: 9 }, (_, i) => (
          <path key={i} d={`M390 ${168 + i * 22}h18M422 ${168 + i * 22}h18M454 ${168 + i * 22}h14`} stroke="#7f7a71" strokeWidth={8} />
        ))}
        {/* luxury condo: glass tower */}
        <path d="M940 372V96l70-18v294z" fill="url(#ss-glass)" opacity=".75" />
        {Array.from({ length: 12 }, (_, i) => (
          <path key={i} d={`M940 ${116 + i * 22}l70 -4`} stroke="#9fb8c6" strokeWidth={1} opacity=".6" />
        ))}
        <path d="M1010 78v294h18V96z" fill="#2b4656" opacity=".7" />
      </g>
      <g className="night-only site-scene__lights">
        {Array.from({ length: 40 }, (_, i) => {
          const col = i % 3;
          const row = Math.floor(i / 3);
          return (i * 7) % 5 === 0 ? null : <rect key={i} x={390 + col * 32} y={164 + row * 22} width={18} height={7} fill="#ffc86b" />;
        })}
        {Array.from({ length: 12 }, (_, i) => (i % 4 === 1 ? null : <path key={`g${i}`} d={`M944 ${108 + i * 22}h62`} stroke="#ffd58a" strokeWidth={5} opacity={0.85} />))}
        <rect x="166" y="288" width="88" height="22" fill="#ffd58a" opacity=".8" />
        <rect x="166" y="328" width="32" height="40" fill="#ffc86b" opacity=".75" />
      </g>

      {/* Tower crane */}
      <g className="site-scene__crane" stroke={ink}>
        <path d="M842 380V70M860 380V70" strokeWidth={3.5} />
        {Array.from({ length: 12 }, (_, i) => (
          <path key={i} d={`M842 ${70 + i * 26}L860 ${96 + i * 26}M860 ${70 + i * 26}L842 ${96 + i * 26}`} strokeWidth={1.3} />
        ))}
        <path d="M620 70H1100M620 84H1100" strokeWidth={2.6} />
        {Array.from({ length: 24 }, (_, i) => (
          <path key={i} d={`M${620 + i * 20} 70l20 14M${640 + i * 20} 70l-20 14`} strokeWidth={1} />
        ))}
        <path d="M851 70V40M851 40L640 70M851 40L1090 70" strokeWidth={1.8} fill="none" />
        <rect x="1060" y="86" width="40" height="28" fill={ink} />
        <path d="M700 84V196" strokeWidth={1.4} className="site-scene__hook" />
        <g className="site-scene__hook">
          <rect x="676" y="196" width="48" height="8" fill="#8a3b12" stroke="none" />
          <rect x="676" y="190" width="48" height="6" fill="#5e2a0e" stroke="none" />
        </g>
      </g>

      {/* Building under construction: concrete frame + rebar starters */}
      <g>
        {[300, 236, 172].map((y) => (
          <g key={y}>
            <rect x="640" y={y} width="250" height="14" fill="url(#ss-con)" />
            <rect x="640" y={y + 14} width="250" height="3" fill="rgba(0,0,0,.25)" />
          </g>
        ))}
        {[650, 728, 806, 870].map((x) => (
          <g key={x}>
            <rect x={x} y="186" width="14" height="190" fill="url(#ss-con)" />
            <rect x={x + 10} y="186" width="4" height="190" fill="rgba(0,0,0,.2)" />
            {[0, 1, 2, 3].map((k) => (
              <path key={k} d={`M${x + 2 + k * 3.4} 172V138`} stroke="#8a3b12" strokeWidth={1.8} />
            ))}
          </g>
        ))}
        {bricks()}
        {/* AAC (lightweight) block infill on the 2nd floor: two bays done, third stepping up */}
        <rect x="664" y="253" width="64" height="47" fill="url(#ss-aac)" />
        <rect x="742" y="253" width="64" height="47" fill="url(#ss-aac)" />
        <path d="M820 300V286H836V272H852V259H866V300Z" fill="url(#ss-aac)" />
        <rect x="738" y="330" width="44" height="46" fill="#2a2928" />
        {/* steel scaffold on the left face */}
        {[598, 618, 638].map((x) => (
          <rect key={x} x={x} y="160" width="4" height="216" fill="#6f7376" />
        ))}
        {[176, 222, 268, 314, 360].map((y) => (
          <g key={y}>
            <rect x="594" y={y} width="50" height="4" fill="#585c5f" />
            <rect x="594" y={y - 5} width="50" height="5" fill="#8c6a3f" />
            <path d={`M600 ${y}L620 ${y + 46}M620 ${y}L640 ${y + 46}`} stroke="#585c5f" strokeWidth={2} />
          </g>
        ))}
        <text x="664" y="226" className="site-scene__spray">
          FL.3 +9.60
        </text>
        <g className="site-scene__tag">
          <text x="672" y="300" transform="rotate(-6 672 300)">CEC</text>
          <path d="M684 300v14M706 298v20M728 296v10" />
        </g>
      </g>

      {/* Renovation house on bamboo scaffolding */}
      <g transform="translate(30 0)">
        <path d="M940 376V300l66-42 66 42v76z" fill="#c9c3b6" stroke={ink} strokeWidth={2} />
        <path d="M960 316l12 16-8 12M1040 306l-6 14" stroke={ink} strokeWidth={1.6} strokeDasharray="4 3" fill="none" />
        <rect x="992" y="330" width="28" height="46" fill="#6e4a22" />
        {[928, 956, 1060, 1086].map((x) => (
          <path key={x} d={`M${x} 378 C${x + 3} 320 ${x - 3} 280 ${x + 1} 236`} stroke="#a88b3c" strokeWidth={5} fill="none" />
        ))}
        {[262, 298, 334, 368].map((y) => (
          <path key={y} d={`M920 ${y}Q1006 ${y - 6} 1094 ${y + 2}`} stroke="#b89a48" strokeWidth={3.6} fill="none" />
        ))}
        {[928, 956, 1060, 1086].flatMap((x) =>
          [262, 298, 334].map((y) => <path key={`${x}-${y}`} d={`M${x - 5} ${y - 4}l10 8M${x + 5} ${y - 4}l-10 8`} stroke="#3a2a12" strokeWidth={1.6} />),
        )}
      </g>

      {/* Site floodlight (glows at night) */}
      <g>
        <path d="M600 376V150" stroke="#2a2b2c" strokeWidth={4} />
        <rect x="586" y="140" width="30" height="12" fill="#2a2b2c" />
        <path className="night-only site-scene__beam" d="M590 152 L440 376 H760 Z" fill="url(#ss-beam)" />
        <rect className="night-only" x="588" y="148" width="26" height="5" fill="#fff3c4" />
      </g>

      {/* Ground + hoarding tape */}
      <rect x="0" y="376" width="1200" height="44" fill="#5e5a53" />
      <rect x="0" y="376" width="1200" height="4" fill="#3f3c37" />
      <rect x="0" y="398" width="1200" height="14" fill="url(#ss-hz)" />

      {/* Cement bags */}
      {[0, 1, 2].flatMap((row) =>
        Array.from({ length: 4 - row }, (_, c) => (
          <g key={`${row}-${c}`}>
            <rect x={342 + c * 22 + row * 11} y={360 - row * 14} width={20} height={13} rx={3} fill="#e4ded0" stroke="#8e877a" />
            <path d={`M${345 + c * 22 + row * 11} ${366 - row * 14}h14`} stroke="#c0392b" strokeWidth={1.8} />
          </g>
        )),
      )}
      {/* Sand + stone */}
      <path d="M432 378 Q474 316 520 378Z" fill="#c9a365" />
      <path d="M470 330 Q496 344 520 378H486Z" fill="#a9864c" />
      {stones()}

      {/* Timber + rebar stacks */}
      {[0, 1, 2, 3].map((r) => (
        <rect key={r} x={1130 + r * 2} y={366 - r * 8} width={68} height={7} fill={r % 2 ? '#9a6a36' : '#b8854b'} stroke="#6e4a22" strokeWidth={0.8} />
      ))}
      {[0, 1, 2, 3, 4].map((k) => (
        <path key={k} d={`M1096 ${374 - k * 3}L1200 ${366 - k * 3}`} stroke="#8a3b12" strokeWidth={2.2} />
      ))}

      {/* Mixer truck with turning drum */}
      <g>
        <rect x="30" y="316" width="290" height="18" fill="#2a2b2c" />
        <path className="site-scene__truck-roof" d="M30 250h104v66H30z" fill="#e2500a" />
        <path d="M40 262h52v28H40z" fill="#1a2a33" />
        <path d="M44 266h18v20H44z" fill="#3b5566" />
        <text x="96" y="306" className="site-scene__stencil site-scene__stencil--cab">
          CRYSTAL
        </text>
        <path d="M170 270 L292 242 L312 286 L306 334 L180 342 Z" fill="url(#ss-drum)" stroke="#111" strokeWidth={3} />
        <g clipPath="url(#ss-dc)">
          <g className="site-scene__drum-decal">
            <g className="site-scene__drum">
              <circle cx="241" cy="292" r="40" fill="none" />
              <image href={asset('brand/logo-line-white.png')} x="201" y="252" width="80" height="80" opacity=".85" />
            </g>
          </g>
          {/* curved-drum shading over the decal so it reads as printed on the drum */}
          <path d="M170 270 L292 242 L312 286 L306 334 L180 342 Z" fill="url(#ss-drum-shade)" />
        </g>
        <path d="M312 286l20-6v13z" fill="#111" />
        {[72, 214, 280].map((x) => (
          <g key={x}>
            <circle cx={x} cy={344} r={22} fill="#111" />
            <circle cx={x} cy={344} r={9} fill="#777" />
          </g>
        ))}
      </g>

      {/* People: worker carrying cement, engineer with plans, owner */}
      <Person x={410} hat="#f2c230" body="#2f5d8a" prop="bag" />
      <Person x={566} hat="#f4f4f0" body="#2a2b2c" prop="plan" />
      <Person x={1080} hat="#1f6fb2" body="#3a3d40" prop="tie" />
    </svg>
  );
}
