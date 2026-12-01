// Flat "universal sign" illustrations for the medical Learn cards.
// Inline SVG (viewBox 48, fixed flat colours) so they scale crisply and need
// no image files. Keyed from GUIDE_ICONS in LearnPage next to the line icons.

const BODY = '#e0776f'; // coral figure
const HANDS = '#f2b3ac'; // lighter coral for the clutching hands
const SKIN = '#f6c9a0'; // burn hand
const FLAME = '#f4511e';
const FLAME_IN = '#ff8a4c';
const BLOOD = '#c62828';
const CUSHION = '#a9c2de'; // soft blue, reads on the teal-tint circle

// Disaster signs stay in the Learn palette (index.css tokens) so the row is
// cohesive: navy --text frames, burnt-orange --warning accents, --teal water.
const NAVY = '#1c2541'; // --text
const AMBER = '#9a4a08'; // --warning
const CREAM = '#fdf0d5'; // --warning-bg
const TEAL = '#0f6b67'; // --teal
const SLATE = '#8a93a0'; // --line-strong

function Art({ size = 30, title, children }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      role="img"
      aria-label={title}
      xmlns="http://www.w3.org/2000/svg"
    >
      <title>{title}</title>
      {children}
    </svg>
  );
}

// Red blood drop.
export const BleedingArt = (p) => (
  <Art title="Bleeding" {...p}>
    <path
      d="M24 5s-13 13-13 23a13 13 0 0 0 26 0C37 18 24 5 24 5z"
      fill={BLOOD}
    />
    <path
      d="M18 27a6 6 0 0 0 .8 7.6"
      fill="none"
      stroke="#fff"
      strokeWidth="2.4"
      strokeLinecap="round"
      opacity="0.55"
    />
  </Art>
);

// Open hand next to a flame.
export const BurnArt = (p) => (
  <Art title="Burn" {...p}>
    <g fill={SKIN}>
      <rect x="6.5" y="23" width="5" height="13" rx="2.5" transform="rotate(-38 9 29)" />
      <rect x="14" y="10" width="5" height="18" rx="2.5" />
      <rect x="20" y="6" width="5" height="22" rx="2.5" />
      <rect x="26" y="7" width="5" height="21" rx="2.5" />
      <rect x="32" y="11" width="5" height="16" rx="2.5" />
      <path d="M13 24h24v6a12 12 0 0 1-12 12 12 12 0 0 1-12-12z" />
    </g>
    <path
      d="M34 24c3.5 3.2 5.5 5.6 5.5 9.2a5.5 5.5 0 0 1-11 0c0-1.8.6-3.3 1.6-4.5.5 1.2 1.3 1.9 2.3 2.1C32 29 32.5 26.4 34 24z"
      fill={FLAME}
    />
    <path
      d="M34 29c1.8 1.7 2.8 3 2.8 4.8a2.8 2.8 0 0 1-5.6 0c0-1.6 1.1-3 2.8-4.8z"
      fill={FLAME_IN}
    />
  </Art>
);

// Both hands clutching the throat (the universal choking sign).
export const ChokingArt = (p) => (
  <Art title="Choking" {...p}>
    <path d="M7 47C7 34 14 29 24 29s17 5 17 18z" fill={BODY} />
    <rect x="20" y="17" width="8" height="12" rx="3" fill={BODY} />
    <circle cx="24" cy="13" r="8" fill={BODY} />
    <g fill={HANDS}>
      <rect x="11" y="25" width="20" height="6.5" rx="3.25" transform="rotate(20 21 28)" />
      <rect x="17" y="25" width="20" height="6.5" rx="3.25" transform="rotate(-20 27 28)" />
    </g>
  </Art>
);

// Person lying down with legs raised on a cushion.
export const FaintingArt = (p) => (
  <Art title="Fainting" {...p}>
    <rect x="2" y="28" width="15" height="7" rx="3.5" fill={CUSHION} />
    <rect x="37" y="25" width="9" height="9" rx="2" fill={CUSHION} />
    <path d="M30 26l8-5h8" fill="none" stroke={BODY} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M16 26h14" fill="none" stroke={BODY} strokeWidth="9" strokeLinecap="round" />
    <circle cx="11" cy="26" r="5.5" fill={BODY} />
  </Art>
);

// Diamond warning sign: a cracked, shaking house.
export const EarthquakeArt = (p) => (
  <Art title="Earthquake" {...p}>
    <path d="M24 4 44 24 24 44 4 24Z" fill="none" stroke={NAVY} strokeWidth="3" strokeLinejoin="round" />
    <path d="M24 15.5 32.5 22.5V32H15.5V22.5Z" fill={NAVY} />
    <path d="M24 17l-2.2 4 3 2.6-2.2 4 2 3.4" fill="none" stroke={CREAM} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    <g fill="none" stroke={NAVY} strokeWidth="2.2" strokeLinecap="round">
      <path d="M12.5 28c-1.6 1.8-1.6 3.8 0 5.6" />
      <path d="M35.5 28c1.6 1.8 1.6 3.8 0 5.6" />
    </g>
  </Art>
);

// Triangle warning sign: a thermometer (extreme heat).
export const HeatwaveArt = (p) => (
  <Art title="Extreme heat" {...p}>
    <path d="M24 6 42.5 38H5.5Z" fill="none" stroke={NAVY} strokeWidth="3" strokeLinejoin="round" />
    <rect x="21.5" y="12.5" width="5" height="19" rx="2.5" fill={CREAM} stroke={NAVY} strokeWidth="2" />
    <path d="M24 19V31" stroke={AMBER} strokeWidth="2.6" strokeLinecap="round" />
    <circle cx="24" cy="32.5" r="4.4" fill={AMBER} stroke={NAVY} strokeWidth="2" />
    <g stroke={NAVY} strokeWidth="1.6" strokeLinecap="round">
      <path d="M27 16.5h2.4" />
      <path d="M27 20h2.4" />
      <path d="M27 23.5h2.4" />
    </g>
  </Art>
);

// Triangle warning sign: a flame (reuses the burn-card flame).
export const FireArt = (p) => (
  <Art title="Fire" {...p}>
    <path d="M24 6 42.5 38H5.5Z" fill="none" stroke={NAVY} strokeWidth="3" strokeLinejoin="round" />
    <path d="M24 13.5c3.8 4.6 6.2 7.6 6.2 11a6.2 6.2 0 0 1-12.4 0c0-1.9.7-3.6 1.8-5 .6 1.3 1.4 2 2.5 2.3C20.6 19.3 21.6 16.4 24 13.5z" fill={FLAME} />
    <path d="M24 20.5c2 2 3.2 3.6 3.2 5.5a3.2 3.2 0 0 1-6.4 0c0-1.8 1.2-3.4 3.2-5.5z" fill={FLAME_IN} />
  </Art>
);

// Storm cloud with a lightning bolt and rain.
export const HeavyRainfallArt = (p) => (
  <Art title="Heavy rain" {...p}>
    <path
      d="M12 25C7 25 6 18 11 16.8 11.4 10.5 21 9.5 23 15c6-3 12 1.2 9.5 5.2C37 20.5 36 25.8 31 25Z"
      fill={SLATE}
      stroke={NAVY}
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path d="M25 24 18.5 32.5H22.5L19 40 29.5 29H24.5Z" fill={AMBER} stroke={NAVY} strokeWidth="1.4" strokeLinejoin="round" />
    <g fill={TEAL}>
      <path d="M12 29c1.7 1.9 1.7 3.3 0 4.5-1.7-1.2-1.7-2.6 0-4.5z" />
      <path d="M34 29c1.7 1.9 1.7 3.3 0 4.5-1.7-1.2-1.7-2.6 0-4.5z" />
      <path d="M31 37c1.5 1.7 1.5 3 0 4.1-1.5-1.1-1.5-2.4 0-4.1z" />
    </g>
  </Art>
);
