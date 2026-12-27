export function MysuruMemoryArt({ id }) {
  switch (id) {
    case 'coffee':
      return (
        <svg viewBox="0 0 120 90" className="w-24 h-20" role="img" aria-label="Two coffee cups with rising steam">
          <g className="steam-group">
            <path d="M35 28 Q31 20 36 13 Q40 7 36 2" fill="none" stroke="#8B5E3C" strokeWidth="2.2" strokeLinecap="round" className="steam-line steam-1" />
            <path d="M46 27 Q50 19 45 12 Q41 6 45 2" fill="none" stroke="#8B5E3C" strokeWidth="2.2" strokeLinecap="round" className="steam-line steam-2" />
            <path d="M74 28 Q70 20 75 13 Q79 7 75 2" fill="none" stroke="#8B5E3C" strokeWidth="2.2" strokeLinecap="round" className="steam-line steam-1" />
            <path d="M85 27 Q89 19 84 12 Q80 6 84 2" fill="none" stroke="#8B5E3C" strokeWidth="2.2" strokeLinecap="round" className="steam-line steam-2" />
          </g>
          <path d="M24 34 H56 L53 64 C52 70 46 73 40 73 C34 73 28 70 27 64 Z" fill="#FFF4DF" stroke="#5C3D2E" strokeWidth="2.4" />
          <path d="M55 40 C63 40 63 54 54 54" fill="none" stroke="#5C3D2E" strokeWidth="2.4" strokeLinecap="round" />
          <ellipse cx="40" cy="34" rx="16" ry="4" fill="#6B4423" />
          <path d="M64 34 H96 L93 64 C92 70 86 73 80 73 C74 73 68 70 67 64 Z" fill="#F8E5A9" stroke="#5C3D2E" strokeWidth="2.4" />
          <path d="M95 40 C103 40 103 54 94 54" fill="none" stroke="#5C3D2E" strokeWidth="2.4" strokeLinecap="round" />
          <ellipse cx="80" cy="34" rx="16" ry="4" fill="#6B4423" />
          <ellipse cx="60" cy="77" rx="44" ry="5" fill="#D8B894" opacity="0.55" />
        </svg>
      );
    case 'pav-bhaji':
      return (
        <svg viewBox="0 0 120 90" className="w-24 h-20" role="img" aria-label="Illustrated plate of pav bhaji">
          <ellipse cx="60" cy="62" rx="46" ry="18" fill="#FFF4DF" stroke="#5C3D2E" strokeWidth="2.4" />
          <ellipse cx="60" cy="60" rx="39" ry="13" fill="#F5E1C8" />
          <circle cx="44" cy="56" r="14" fill="#D96B27" stroke="#5C3D2E" strokeWidth="2" />
          <circle cx="42" cy="54" r="8" fill="#E87D35" />
          <rect x="39" y="51" width="7" height="6" rx="1.5" fill="#F8E5A9" />
          <rect x="61" y="42" width="18" height="15" rx="4" fill="#E2A86B" stroke="#5C3D2E" strokeWidth="2" />
          <rect x="75" y="47" width="18" height="15" rx="4" fill="#D89858" stroke="#5C3D2E" strokeWidth="2" />
          <circle cx="50" cy="49" r="2" fill="#FFF4DF" />
          <circle cx="47" cy="61" r="1.5" fill="#6F9A58" />
        </svg>
      );
    case 'badam-milk':
      return (
        <svg viewBox="0 0 120 90" className="w-24 h-20" role="img" aria-label="Illustrated glass of badam milk">
          <ellipse cx="60" cy="76" rx="26" ry="5" fill="#D8B894" opacity="0.55" />
          <path d="M40 22 H80 L74 72 C73 75 68 77 60 77 C52 77 47 75 46 72 Z" fill="#FFF9EC" stroke="#5C3D2E" strokeWidth="2.4" />
          <path d="M43 32 H77 L72 69 C71 71 67 73 60 73 C53 73 49 71 48 69 Z" fill="#F8E5A9" />
          <ellipse cx="60" cy="32" rx="17" ry="4" fill="#FBECC0" stroke="#D1A954" strokeWidth="1.2" />
          <ellipse cx="55" cy="31" rx="3.2" ry="1.5" fill="#8B5E3C" transform="rotate(-18 55 31)" />
          <ellipse cx="65" cy="32" rx="3.2" ry="1.5" fill="#8B5E3C" transform="rotate(20 65 32)" />
          <path d="M58 30 L62 33" stroke="#D9532F" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M70 16 L71.5 20 L75 21.5 L71.5 23 L70 27 L68.5 23 L65 21.5 L68.5 20 Z" fill="#F8E5A9" stroke="#6B4423" strokeWidth="1" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 120 90" className="w-24 h-20" role="img" aria-label="Roaming around Mysuru city illustration">
          <circle cx="90" cy="24" r="10" fill="#F8E5A9" />
          <path d="M18 60 L18 44 Q30 30 42 44 L42 60 Z" fill="#DFC3A2" stroke="#5C3D2E" strokeWidth="1.8" />
          <path d="M48 60 L48 38 Q62 20 76 38 L76 60 Z" fill="#EBD3B4" stroke="#5C3D2E" strokeWidth="1.8" />
          <path d="M80 60 L80 46 Q92 34 104 46 L104 60 Z" fill="#DFC3A2" stroke="#5C3D2E" strokeWidth="1.8" />
          <path d="M12 72 Q42 60 64 70 T108 66" fill="none" stroke="#6B4423" strokeWidth="2.6" strokeDasharray="5 5" strokeLinecap="round" />
          <circle cx="34" cy="66" r="3.5" fill="#6B4423" />
          <circle cx="88" cy="68" r="3.5" fill="#D96B27" />
        </svg>
      );
  }
}

export function MovingClockArt() {
  return (
    <svg viewBox="0 0 100 100" className="w-20 h-20 shrink-0" role="img" aria-label="Slowly moving clock showing how quickly the day passed">
      <circle cx="50" cy="50" r="44" fill="#FFF4DF" stroke="#75648F" strokeWidth="3" />
      <circle cx="50" cy="50" r="37" fill="none" stroke="#E8DDF5" strokeWidth="2" />
      <circle cx="50" cy="14" r="2" fill="#75648F" />
      <circle cx="86" cy="50" r="2" fill="#75648F" />
      <circle cx="50" cy="86" r="2" fill="#75648F" />
      <circle cx="14" cy="50" r="2" fill="#75648F" />
      <line x1="50" y1="50" x2="50" y2="28" stroke="#75648F" strokeWidth="3.2" strokeLinecap="round" className="clock-hour-hand" />
      <line x1="50" y1="50" x2="68" y2="38" stroke="#4B3E60" strokeWidth="2.2" strokeLinecap="round" className="clock-minute-hand" />
      <circle cx="50" cy="50" r="3.5" fill="#F8E5A9" stroke="#75648F" strokeWidth="2" />
    </svg>
  );
}

export function SunsetJourneyArt() {
  return (
    <div className="sunset-illustration mb-4">
      <svg viewBox="0 0 600 130" className="w-full h-auto max-h-36" role="img" aria-label="Sunset transitioning to twilight stars with a travel route from Mysuru to Bangalore">
        <defs>
          <linearGradient id="skyJourney" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#FFE0B8" />
            <stop offset="50%" stopColor="#F6B89E" />
            <stop offset="100%" stopColor="#5B4D7A" />
          </linearGradient>
        </defs>
        <rect width="600" height="130" rx="18" fill="url(#skyJourney)" />
        <circle cx="115" cy="72" r="24" fill="#FFF4DF" opacity="0.9" />
        <circle cx="115" cy="72" r="32" fill="#F8E5A9" opacity="0.35" />
        <circle cx="445" cy="30" r="2.3" fill="#FFF4DF" />
        <circle cx="490" cy="46" r="1.8" fill="#FFF4DF" />
        <circle cx="535" cy="25" r="2.5" fill="#F8E5A9" />
        <circle cx="565" cy="48" r="1.8" fill="#FFF4DF" />
        <path d="M518 38 A10 10 0 1 0 530 50 A8 8 0 1 1 518 38 Z" fill="#FFF4DF" />
        <path d="M88 94 Q300 54 512 94" fill="none" stroke="#FFF4DF" strokeWidth="3" strokeDasharray="7 7" strokeLinecap="round" />
        <circle cx="88" cy="94" r="7" fill="#FFF4DF" stroke="#6B4423" strokeWidth="2.5" />
        <text x="88" y="117" textAnchor="middle" fill="#3B261D" fontSize="12" fontWeight="600" fontFamily="Poppins, sans-serif">Mysuru</text>
        <circle cx="512" cy="94" r="7" fill="#F8E5A9" stroke="#2E243D" strokeWidth="2.5" />
        <text x="512" y="117" textAnchor="middle" fill="#FFF4DF" fontSize="12" fontWeight="600" fontFamily="Poppins, sans-serif">Bangalore</text>
      </svg>
      <div className="journey-track-overlay" aria-hidden="true">
        <span className="travel-dot">🚌</span>
      </div>
    </div>
  );
}

export function ApologyEnvelopeArt() {
  return (
    <div className="apology-envelope-emblem mx-auto mb-3" aria-hidden="true">
      <svg viewBox="0 0 90 64" className="w-20 h-14 mx-auto">
        <rect x="7" y="14" width="76" height="44" rx="8" fill="#FFF4DF" stroke="#75648F" strokeWidth="2.4" />
        <path d="M9 16 L45 41 L81 16" fill="#E8DDF5" stroke="#75648F" strokeWidth="2.4" strokeLinejoin="round" />
        <circle cx="45" cy="39" r="9" fill="#F8E5A9" stroke="#75648F" strokeWidth="1.8" />
        <text x="45" y="43" textAnchor="middle" fontSize="11">🥺</text>
      </svg>
    </div>
  );
}

export function FriendshipHugArt() {
  return (
    <div className="hug-illustration-wrap mx-auto mb-4" id="hug-illustration">
      <svg viewBox="0 0 220 150" className="w-48 h-32 mx-auto" role="img" aria-label="Warm animated friendship hug illustration">
        <circle cx="110" cy="75" r="64" fill="#F8E5A9" opacity="0.45" className="hug-aura" />
        <circle cx="110" cy="75" r="48" fill="#E8DDF5" opacity="0.65" />
        <g className="hug-friend-left">
          <circle cx="88" cy="54" r="16" fill="#FFF4DF" stroke="#75648F" strokeWidth="2.5" />
          <path d="M62 114 C62 84 82 76 102 86 L108 114 Z" fill="#DCEAF7" stroke="#75648F" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M84 49 Q88 53 92 49" fill="none" stroke="#75648F" strokeWidth="2" strokeLinecap="round" />
          <path d="M96 90 Q116 86 126 95" fill="none" stroke="#75648F" strokeWidth="4" strokeLinecap="round" />
        </g>
        <g className="hug-friend-right">
          <circle cx="132" cy="54" r="16" fill="#FFF4DF" stroke="#75648F" strokeWidth="2.5" />
          <path d="M158 114 C158 84 138 76 118 86 L112 114 Z" fill="#E8DDF5" stroke="#75648F" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M128 49 Q132 53 136 49" fill="none" stroke="#75648F" strokeWidth="2" strokeLinecap="round" />
          <path d="M124 90 Q104 86 94 95" fill="none" stroke="#75648F" strokeWidth="4" strokeLinecap="round" />
        </g>
        <path d="M110 22 L112 28 L118 30 L112 32 L110 38 L108 32 L102 30 L108 28 Z" fill="#F8E5A9" stroke="#75648F" strokeWidth="1.3" className="hug-sparkle" />
      </svg>
    </div>
  );
}
