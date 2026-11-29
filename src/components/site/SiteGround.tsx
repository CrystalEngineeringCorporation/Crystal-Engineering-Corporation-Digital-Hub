/** Decorative site ground at the foot of every page: aggregate piles, rebar and timber on soil. */
export function SiteGround() {
  return (
    <div className="site-ground" aria-hidden="true">
      <svg viewBox="0 0 1200 70" preserveAspectRatio="xMidYMax slice" focusable="false">
        <path d="M40 54 Q90 10 140 54Z" fill="#c9a365" />
        <path d="M160 54 Q205 18 250 54Z" fill="#6c6963" />
        {[0, 1, 2].map((r) => (
          <rect key={r} x={300 + r * 22} y={42} width={20} height={12} rx={3} fill="#e4ded0" stroke="#8e877a" />
        ))}
        {[0, 1, 2, 3].map((k) => (
          <path key={k} d={`M420 ${52 - k * 3}L640 ${46 - k * 3}`} stroke="#8a3b12" strokeWidth={2.2} />
        ))}
        {[0, 1, 2].map((r) => (
          <rect key={r} x={700 + r * 3} y={46 - r * 7} width={150} height={6} fill={r % 2 ? '#9a6a36' : '#b8854b'} />
        ))}
        <path d="M900 54 Q960 4 1020 54Z" fill="#c9a365" />
        <path d="M1040 54 Q1090 20 1140 54Z" fill="#6c6963" />
        <rect x="0" y="54" width="1200" height="16" fill="#5e5a53" />
      </svg>
    </div>
  );
}
