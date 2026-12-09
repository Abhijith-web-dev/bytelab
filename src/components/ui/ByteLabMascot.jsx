import React from 'react';

export function ByteLabMascot({ pose = 'lab', size = 48, className = '' }) {
  const activePose = ['lab', 'reading', 'terminal'].includes(pose) ? pose : 'lab';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label={`ByteLab hedgehog mascot (${activePose})`}
    >
      {/* Spiky hedgehog quills */}
      <path
        d="M14 36L8 30L14 26L10 18L19 18L20 10L28 15L34 8L39 15L47 11L46 20L54 22L48 29L54 35L46 39"
        fill="#4d4f46"
        stroke="#23251d"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Body & Face */}
      <ellipse
        cx="32"
        cy="37"
        rx="17"
        ry="14"
        fill="#eeefe9"
        stroke="#23251d"
        strokeWidth="2.5"
      />

      {/* Soft belly / muzzle highlight */}
      <ellipse cx="32" cy="41" rx="11" ry="8" fill="#ffffff" />

      {/* Ears */}
      <circle cx="20" cy="25" r="4" fill="#eeefe9" stroke="#23251d" strokeWidth="2.2" />
      <circle cx="44" cy="25" r="4" fill="#eeefe9" stroke="#23251d" strokeWidth="2.2" />

      {/* Eyes */}
      <circle cx="26" cy="34" r="2.2" fill="#23251d" />
      <circle cx="38" cy="34" r="2.2" fill="#23251d" />

      {/* Nose */}
      <ellipse cx="32" cy="38.5" rx="2.8" ry="2" fill="#23251d" />

      {/* Pose-specific engineering accessories */}
      {activePose === 'lab' && (
        <g>
          {/* Safety goggles */}
          <rect
            x="20"
            y="29"
            width="10"
            height="7"
            rx="2.5"
            fill="#f7a501"
            fillOpacity="0.35"
            stroke="#23251d"
            strokeWidth="2"
          />
          <rect
            x="34"
            y="29"
            width="10"
            height="7"
            rx="2.5"
            fill="#f7a501"
            fillOpacity="0.35"
            stroke="#23251d"
            strokeWidth="2"
          />
          <line x1="30" y1="32.5" x2="34" y2="32.5" stroke="#23251d" strokeWidth="2" />
          {/* Amber lab flask */}
          <path
            d="M47 42H51L54 51C54.3 52 53.6 53 52.5 53H45.5C44.4 53 43.7 52 44 51L47 42Z"
            fill="#f7a501"
            stroke="#23251d"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <line x1="46.5" y1="42" x2="51.5" y2="42" stroke="#23251d" strokeWidth="2" strokeLinecap="round" />
        </g>
      )}

      {activePose === 'reading' && (
        <g>
          {/* Open sketchbook */}
          <path
            d="M17 44L32 47L47 44V55L32 58L17 55V44Z"
            fill="#ffffff"
            stroke="#23251d"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <line x1="32" y1="47" x2="32" y2="58" stroke="#23251d" strokeWidth="2" />
          <line x1="21" y1="49" x2="28" y2="50.5" stroke="#f7a501" strokeWidth="2" strokeLinecap="round" />
          <line x1="36" y1="50.5" x2="43" y2="49" stroke="#4d4f46" strokeWidth="2" strokeLinecap="round" />
        </g>
      )}

      {activePose === 'terminal' && (
        <g>
          {/* Compact terminal screen */}
          <rect
            x="18"
            y="43"
            width="28"
            height="15"
            rx="2.5"
            fill="#23251d"
            stroke="#23251d"
            strokeWidth="2"
          />
          {/* Prompt chevron & cursor */}
          <polyline
            points="23,48 26.5,50.5 23,53"
            stroke="#f7a501"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <line
            x1="29"
            y1="53"
            x2="35"
            y2="53"
            stroke="#ffffff"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </g>
      )}
    </svg>
  );
}
