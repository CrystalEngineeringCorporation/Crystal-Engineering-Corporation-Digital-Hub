/**
 * Decorative hazard tape under the top bar, scrolling construction safety signs
 * (ISO 7010 style): mandatory (blue), warning (yellow), prohibition (red), safe condition (green).
 * Each sign is drawn once as an SVG <symbol> and stamped with <use>.
 */

const B = '#1a5dab'; // mandatory blue
const Y = '#f6c21c'; // warning yellow
const R = '#d32f2f'; // prohibition red
const G = '#1e8c4e'; // safe green
const K = '#111';

type Sign = { id: string; body: string };

const mandatory = (picto: string) => `<circle cx="16" cy="16" r="15" fill="${B}"/><g fill="#fff" stroke="#fff">${picto}</g>`;
const warning = (picto: string) =>
  `<path d="M16 2.5 30.5 28.5H1.5Z" fill="${Y}" stroke="${K}" stroke-width="2.4" stroke-linejoin="round"/><g fill="${K}" stroke="${K}">${picto}</g>`;
const prohibit = (picto: string) =>
  `<circle cx="16" cy="16" r="15" fill="#fff"/><g fill="${K}" stroke="${K}">${picto}</g><circle cx="16" cy="16" r="13" fill="none" stroke="${R}" stroke-width="3.6"/><path d="M6.8 6.8 25.2 25.2" stroke="${R}" stroke-width="3.6"/>`;
const safe = (picto: string, bg = G) => `<rect x="1" y="1" width="30" height="30" rx="3" fill="${bg}"/><g fill="#fff" stroke="#fff">${picto}</g>`;

const SIGNS: Sign[] = [
  // mandatory
  { id: 'helmet', body: mandatory('<path d="M8 20a8 8 0 0 1 16 0z" stroke="none"/><rect x="6.5" y="19.5" width="19" height="3" rx="1.5" stroke="none"/><rect x="14.6" y="9.5" width="2.8" height="5" stroke="none" fill="' + B + '"/>') },
  { id: 'boots', body: mandatory('<path d="M10 8h6v11l7 2.5c1.6.6 2 1.6 2 3.5H9z" stroke="none"/><path d="M9 24.8h16" stroke="' + B + '" stroke-width="1.4"/>') },
  { id: 'gloves', body: mandatory('<path d="M11 25v-6l-2.6-4.2c-.6-1 .8-2 1.6-1.2L12 16V8.6c0-1.3 2-1.3 2 0V14h.4V7.2c0-1.3 2-1.3 2 0V14h.4V8c0-1.3 2-1.3 2 0v6.4h.3V10c0-1.3 1.9-1.3 1.9 0v9l-2 6z" stroke="none"/>') },
  { id: 'goggles', body: mandatory('<path d="M5.5 13.5h21v6.5a2 2 0 0 1-2 2h-5l-2-2.6h-3L12.5 22h-5a2 2 0 0 1-2-2z" stroke="none"/><rect x="8" y="15.5" width="6" height="3.5" rx="1" stroke="none" fill="' + B + '"/><rect x="18" y="15.5" width="6" height="3.5" rx="1" stroke="none" fill="' + B + '"/>') },
  { id: 'vest', body: mandatory('<path d="M11 6.5h3.2l1.8 4 1.8-4H21l3.5 3V26h-17V9.5z" stroke="none"/><path d="M8 17h16M8 21h16" stroke="' + B + '" stroke-width="1.5"/>') },
  { id: 'harness', body: mandatory('<circle cx="16" cy="7.5" r="2.6" stroke="none"/><path d="M12.5 11h7l1 9h-2.2l-.5 7h-4.6l-.5-7h-2.2z" stroke="none"/><path d="M12.6 12.5l6.8 6.5M19.4 12.5l-6.8 6.5M16 11V5.5" stroke="' + B + '" stroke-width="1.3" fill="none"/><path d="M16 5.5V2.5" stroke-width="1.6" fill="none"/>') },
  { id: 'ears', body: mandatory('<path d="M9 16a7 7 0 0 1 14 0" fill="none" stroke-width="2.4"/><rect x="6.5" y="14.5" width="5" height="9" rx="2.2" stroke="none"/><rect x="20.5" y="14.5" width="5" height="9" rx="2.2" stroke="none"/>') },
  // warning
  { id: 'general', body: warning('<rect x="14.6" y="11" width="2.8" height="9.5" rx="1" stroke="none"/><circle cx="16" cy="24" r="1.7" stroke="none"/>') },
  { id: 'electric', body: warning('<path d="M17.5 9.5 11.5 19h4l-2 7.5 6.8-10.2h-4.2l2-6.8z" stroke="none"/>') },
  { id: 'load', body: warning('<path d="M16 9v5" fill="none" stroke-width="1.6"/><path d="M14.4 14a1.6 1.6 0 1 0 3.2 0" fill="none" stroke-width="1.4"/><path d="M12 16.5h8l1.5 4H10.5z" stroke="none"/><path d="M8 26h16" stroke-width="1.6"/>') },
  { id: 'falling', body: warning('<circle cx="18.5" cy="10.8" r="1.8" stroke="none"/><path d="M14.5 14.5l4 2.5-2 3.5 3 2.2M14.5 14.5l-3.8 2M16.6 20.5l-4.6 1.2" fill="none" stroke-width="1.9" stroke-linecap="round"/><path d="M6 26h7" stroke-width="1.8"/>') },
  { id: 'objects', body: warning('<path d="M13 9.5l3 1.2-1 2.6-3-.8zM18.5 12.5l2.6.8-.6 2.6-2.6-.6z" stroke="none"/><circle cx="15.5" cy="22" r="1.9" stroke="none"/><path d="M12.6 26c0-1.6 1.3-2.4 2.9-2.4s2.9.8 2.9 2.4" stroke="none"/>') },
  // prohibition
  { id: 'noentry', body: prohibit('<circle cx="16" cy="8.8" r="2.2" stroke="none"/><path d="M13.6 12h4.8l.8 7h-1.8l-.6 8h-2l-.6-8h-1.8z" stroke="none"/>') },
  { id: 'nosmoke', body: prohibit('<rect x="7" y="16.5" width="14" height="3.6" stroke="none"/><rect x="21.6" y="16.5" width="3" height="3.6" stroke="none"/><path d="M23 14.5c0-2 2-2 2-4" fill="none" stroke-width="1.2"/>') },
  // safe condition
  { id: 'firstaid', body: safe('<path d="M13 7h6v6h6v6h-6v6h-6v-6H7v-6h6z" stroke="none"/>') },
  { id: 'assembly', body: safe('<path d="M5 5l6 6M27 5l-6 6M5 27l6-6M27 27l-6-6" fill="none" stroke-width="2"/><path d="M5 5h3.6M5 5v3.6M27 5h-3.6M27 5v3.6M5 27h3.6M5 27v-3.6M27 27h-3.6M27 27v-3.6" fill="none" stroke-width="2"/><circle cx="13.5" cy="14.5" r="1.5" stroke="none"/><circle cx="18.5" cy="14.5" r="1.5" stroke="none"/><path d="M11.8 21v-4.2h3.4V21M16.8 21v-4.2h3.4V21" stroke="none"/>') },
  { id: 'extinguisher', body: safe('<rect x="12" y="10" width="7" height="16" rx="2.4" stroke="none"/><path d="M14 10V7.5h3V10M17 8.2h3.5l2 2.6" fill="none" stroke-width="1.6"/><path d="M22.5 10.8v6" fill="none" stroke-width="1.4"/>', '#d32f2f') },
  { id: 'exit', body: safe('<circle cx="11.5" cy="8.8" r="2" stroke="none"/><path d="M11 12l3.6 2 1.6 4.4 3.6 1.2M11 12l-1.6 4.8-3 1.4M14.6 14l-2.4 5 2.2 5.4M12.2 19l-3.6 5.4" fill="none" stroke-width="1.9" stroke-linecap="round"/><rect x="20" y="7" width="7" height="18" fill="none" stroke-width="1.6"/>') },
];

/** Order on the tape: mix the four families so the colours alternate. */
const ORDER = ['helmet', 'general', 'boots', 'noentry', 'vest', 'load', 'firstaid', 'gloves', 'electric', 'harness', 'nosmoke', 'goggles', 'falling', 'assembly', 'ears', 'objects', 'extinguisher', 'exit'];

export function HazardTape() {
  const row = ORDER.map((id, i) => (
    <span className="hazard-tape__sign" key={`${id}-${i}`}>
      <svg viewBox="0 0 32 32" width="30" height="30" focusable="false">
        <use href={`#sg-${id}`} />
      </svg>
    </span>
  ));
  return (
    <div className="hazard-tape" aria-hidden="true">
      <svg width="0" height="0" style={{ position: 'absolute' }} focusable="false">
        <defs>
          {SIGNS.map((s) => (
            <symbol key={s.id} id={`sg-${s.id}`} viewBox="0 0 32 32" dangerouslySetInnerHTML={{ __html: s.body }} />
          ))}
        </defs>
      </svg>
      <div className="hazard-tape__rail">
        {row}
        {row}
      </div>
    </div>
  );
}
