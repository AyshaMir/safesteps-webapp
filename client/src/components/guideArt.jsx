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


export const EarthquakeArt = (p) => (
  <Art title="Earthquake" {...p}>
    <rect x="11" y="20" width="26" height="22" rx="3" fill={SKIN} />
    <path
      d="M5 23L24 7L43 23Z"
      fill={BODY}
      strokeLinejoin="round"
      stroke={BODY}
      strokeWidth="3"
    />
    <rect x="16" y="25" width="6" height="7" rx="1.5" fill={CREAM} />
    <rect x="28" y="30" width="6" height="12" rx="2" fill={AMBER} />
    <path
      d="M26 19l-4 7 5 5-4 6 3 5"
      fill="none"
      stroke={AMBER}
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <g
      fill="none"
      stroke={BODY}
      strokeWidth="2.5"
      strokeLinecap="round"
    >
      <path d="M5 28l-2 5 2 5" />
      <path d="M43 28l2 5-2 5" />
    </g>
  </Art>
);

export const FireArt = (p) => (
  <Art title="Fire" {...p}>
    <path
      d="M27 3c2 11-10 13-8 23-5-2-7-6-7-10C5 24 5 30 8 37c3 6 9 9 16 9 11 0 18-8 18-18 0-8-5-15-10-19 1 7-2 10-4 11 2-7 1-12-1-17z"
      fill={FLAME}
    />
    <path
      d="M25 22c1 6-5 8-4 13-3-1-4-3-4-5-4 5-4 8-2 12 2 3 5 4 9 4 6 0 11-4 11-10 0-5-4-10-6-12 0 5-2 7-3 8 1-4 0-7-1-10z"
      fill={FLAME_IN}
    />
    <path
      d="M24 34c-4 4-5 6-4 8a5 5 0 0 0 9-2c0-2-2-4-5-6z"
      fill={CREAM}
    />
  </Art>
);

export const HeavyRainfallArt = (p) => (
  <Art title="Heavy rain" {...p}>
    <path
      d="M11 25a8 8 0 0 1-1-16 12 12 0 0 1 22 2 7 7 0 1 1 4 14z"
      fill={SLATE}
    />
    <g
      stroke={TEAL}
      strokeWidth="3.5"
      strokeLinecap="round"
    >
      <path d="M13 29l-3 6" />
      <path d="M25 29l-3 6" />
      <path d="M37 29l-3 6" />
    </g>
    <path
      d="M3 39q5-4 10 0t11 0t11 0t10 0v6H3z"
      fill={CUSHION}
    />
    <path
      d="M3 43q5-4 10 0t11 0t11 0t10 0v4H3z"
      fill={TEAL}
    />
  </Art>
);

export const HeatwaveArt = (p) => (
  <Art title="Extreme heat" {...p}>
    <circle cx="18" cy="20" r="10" fill="#efb45b" />
    <g
      stroke="#efb45b"
      strokeWidth="3"
      strokeLinecap="round"
    >
      <path d="M18 3v4" />
      <path d="M18 33v4" />
      <path d="M1 20h4" />
      <path d="M31 20h4" />
      <path d="M6 8l3 3" />
      <path d="M27 29l3 3" />
      <path d="M6 32l3-3" />
      <path d="M27 11l3-3" />
    </g>
    <rect x="33" y="9" width="9" height="27" rx="4.5" fill={HANDS} />
    <circle cx="37.5" cy="38" r="8" fill={HANDS} />
    <rect x="35.5" y="18" width="4" height="21" rx="2" fill={BLOOD} />
    <circle cx="37.5" cy="38" r="5" fill={BLOOD} />
  </Art>
);
