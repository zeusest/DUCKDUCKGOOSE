import type { LocationId } from '../types/game';

/** Chunky 3D bold-outlined retro-cartoon icons matching the Duck Duck Goose logo style */

export function DaysMarketIcon({ className = 'w-full h-full' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <rect x="20" y="42" width="84" height="58" rx="6" fill="#5b2c82" stroke="#18101c" strokeWidth="4.5" />
      <rect x="14" y="36" width="84" height="58" rx="6" fill="#f6efe0" stroke="#18101c" strokeWidth="4.5" />
      <rect x="54" y="50" width="38" height="36" rx="3" fill="#77a7c2" stroke="#18101c" strokeWidth="3.5" />
      <path
        d="M60 72 Q72 56 88 64 Q80 76 60 72 Z"
        fill="#f6efe0"
        fillOpacity="0.45"
        stroke="#5b2c82"
        strokeWidth="3"
        strokeDasharray="4 4"
      />
      <rect x="22" y="54" width="24" height="40" rx="2.5" fill="#9d7ec1" stroke="#18101c" strokeWidth="3.5" />
      <circle cx="40" cy="75" r="2.5" fill="#f6efe0" stroke="#18101c" strokeWidth="1.5" />
      <path d="M10 38 L18 18 H94 L102 38 Z" fill="#5b2c82" stroke="#18101c" strokeWidth="4.5" strokeLinejoin="round" />
      <path d="M30 18 L24 38 H38 L42 18 Z" fill="#f6efe0" stroke="#18101c" strokeWidth="3" />
      <path d="M56 18 L54 38 H68 L68 18 Z" fill="#f6efe0" stroke="#18101c" strokeWidth="3" />
      <path d="M82 18 L82 38 H94 L89 18 Z" fill="#c9b0e2" stroke="#18101c" strokeWidth="3" />
    </svg>
  );
}

export function VideoStoreIcon({ className = 'w-full h-full' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <rect x="18" y="30" width="90" height="66" rx="8" fill="#5b2c82" stroke="#18101c" strokeWidth="4.5" />
      <rect x="12" y="24" width="90" height="66" rx="8" fill="#254a8a" stroke="#18101c" strokeWidth="4.5" />
      <rect x="22" y="34" width="70" height="28" rx="4" fill="#f6efe0" stroke="#18101c" strokeWidth="3.5" />
      <circle cx="40" cy="48" r="8" fill="#5b2c82" stroke="#18101c" strokeWidth="3" />
      <circle cx="40" cy="48" r="2.5" fill="#f6efe0" />
      <circle cx="74" cy="48" r="8" fill="#5b2c82" stroke="#18101c" strokeWidth="3" />
      <circle cx="74" cy="48" r="2.5" fill="#f6efe0" />
      <rect x="24" y="69" width="66" height="12" rx="3" fill="#e9d9b4" stroke="#18101c" strokeWidth="3" />
      <rect x="31" y="73" width="32" height="4" rx="1" fill="#18101c" opacity="0.7" />
    </svg>
  );
}

export function HarborIcon({ className = 'w-full h-full' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <rect x="20" y="24" width="86" height="78" rx="10" fill="#5b2c82" stroke="#18101c" strokeWidth="4.5" />
      <rect x="14" y="18" width="86" height="78" rx="10" fill="#77a7c2" stroke="#18101c" strokeWidth="4.5" />
      <path d="M16 70 Q36 60 57 70 T98 66 L98 94 L16 94 Z" fill="#3b6e85" stroke="#18101c" strokeWidth="3" />
      <line x1="54" y1="26" x2="54" y2="70" stroke="#18101c" strokeWidth="4.5" strokeLinecap="round" />
      <polygon points="56,28 56,64 86,64" fill="#f6efe0" stroke="#18101c" strokeWidth="4" strokeLinejoin="round" />
      <polygon points="50,36 50,62 28,62" fill="#e9d9b4" stroke="#18101c" strokeWidth="3.5" strokeLinejoin="round" />
      <path d="M24 66 H88 L79 80 H33 Z" fill="#b58838" stroke="#18101c" strokeWidth="4" strokeLinejoin="round" />
    </svg>
  );
}

export function RioTheatreIcon({ className = 'w-full h-full' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <rect x="18" y="34" width="90" height="64" rx="8" fill="#3a1a55" stroke="#18101c" strokeWidth="4.5" />
      <rect x="12" y="28" width="90" height="64" rx="8" fill="#5b2c82" stroke="#18101c" strokeWidth="4.5" />
      <rect x="22" y="38" width="70" height="44" rx="5" fill="#f6efe0" stroke="#18101c" strokeWidth="3.5" />
      {/* Marquee bulbs */}
      <circle cx="20" cy="34" r="3" fill="#e9d9b4" />
      <circle cx="57" cy="33" r="3" fill="#e9d9b4" />
      <circle cx="94" cy="34" r="3" fill="#e9d9b4" />
      <circle cx="20" cy="86" r="3" fill="#e9d9b4" />
      <circle cx="57" cy="87" r="3" fill="#e9d9b4" />
      <circle cx="94" cy="86" r="3" fill="#e9d9b4" />
      {/* Star */}
      <polygon
        points="57,43 62,55 75,56 65,64 68,77 57,70 46,77 49,64 39,56 52,55"
        fill="#8f222c"
        stroke="#18101c"
        strokeWidth="3"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function BoardwalkIcon({ className = 'w-full h-full' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <rect x="20" y="24" width="86" height="78" rx="10" fill="#5b2c82" stroke="#18101c" strokeWidth="4.5" />
      <rect x="14" y="18" width="86" height="78" rx="10" fill="#e5d4f2" stroke="#18101c" strokeWidth="4.5" />
      <path d="M16 74 H98 V94 H16 Z" fill="#6fa4c2" stroke="#18101c" strokeWidth="3" />
      {/* Giant Dipper wooden coaster supports */}
      <line x1="30" y1="45" x2="30" y2="78" stroke="#18101c" strokeWidth="4" />
      <line x1="48" y1="34" x2="48" y2="78" stroke="#18101c" strokeWidth="4" />
      <line x1="68" y1="54" x2="68" y2="78" stroke="#18101c" strokeWidth="4" />
      <line x1="84" y1="42" x2="84" y2="78" stroke="#18101c" strokeWidth="4" />
      {/* Coaster track */}
      <path
        d="M18 68 Q34 18 52 46 T94 36"
        fill="none"
        stroke="#8f222c"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <path
        d="M18 68 Q34 18 52 46 T94 36"
        fill="none"
        stroke="#f6efe0"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeDasharray="6 6"
      />
    </svg>
  );
}

export function WestCliffIcon({ className = 'w-full h-full' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <rect x="20" y="24" width="86" height="78" rx="10" fill="#5b2c82" stroke="#18101c" strokeWidth="4.5" />
      <rect x="14" y="18" width="86" height="78" rx="10" fill="#3b6e85" stroke="#18101c" strokeWidth="4.5" />
      {/* Cliff ground */}
      <path d="M16 74 Q42 64 98 76 L98 94 L16 94 Z" fill="#8ec879" stroke="#18101c" strokeWidth="3.5" />
      {/* Light beam */}
      <polygon points="57,36 16,24 16,48" fill="#f6efe0" fillOpacity="0.35" />
      <polygon points="57,36 98,24 98,48" fill="#f6efe0" fillOpacity="0.35" />
      {/* Lighthouse tower */}
      <polygon points="44,74 49,38 65,38 70,74" fill="#f6efe0" stroke="#18101c" strokeWidth="4" strokeLinejoin="round" />
      <polygon points="46,58 68,58 66,47 48,47" fill="#8f222c" stroke="#18101c" strokeWidth="2.5" />
      <rect x="47" y="30" width="20" height="10" rx="2" fill="#e9d9b4" stroke="#18101c" strokeWidth="3.5" />
      <polygon points="43,30 57,21 71,30" fill="#5b2c82" stroke="#18101c" strokeWidth="3.5" strokeLinejoin="round" />
    </svg>
  );
}

export function DeLaveagaIcon({ className = 'w-full h-full' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      {/* Trunk */}
      <rect x="52" y="82" width="16" height="22" rx="2" fill="#7c4a2d" stroke="#18101c" strokeWidth="4.5" />
      {/* Bottom tier */}
      <polygon points="60,46 18,86 102,86" fill="#2f7a43" stroke="#18101c" strokeWidth="4.5" strokeLinejoin="round" />
      {/* Middle tier */}
      <polygon points="60,28 28,64 92,64" fill="#3f9452" stroke="#18101c" strokeWidth="4.5" strokeLinejoin="round" />
      {/* Top tier */}
      <polygon points="60,12 38,44 82,44" fill="#52ad63" stroke="#18101c" strokeWidth="4.5" strokeLinejoin="round" />
      {/* Little yellow golf flag / star cabin window accent */}
      <rect x="55" y="54" width="10" height="10" rx="1.5" fill="#f6efe0" stroke="#18101c" strokeWidth="3" />
    </svg>
  );
}

export function RecordStoreIcon({ className = 'w-full h-full' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      {/* LP Sleeve shadow / backing */}
      <rect x="20" y="24" width="84" height="76" rx="10" fill="#5b2c82" stroke="#18101c" strokeWidth="4.5" />
      <rect x="14" y="18" width="84" height="76" rx="10" fill="#e6ecef" stroke="#18101c" strokeWidth="4.5" />
      {/* Vinyl disc */}
      <circle cx="56" cy="56" r="30" fill="#232026" stroke="#18101c" strokeWidth="4.5" />
      {/* Vinyl grooves */}
      <circle cx="56" cy="56" r="22" fill="none" stroke="#48424d" strokeWidth="2.5" />
      <circle cx="56" cy="56" r="16" fill="none" stroke="#3c3740" strokeWidth="2" />
      {/* Mustard-gold label matching Otis's beanie */}
      <circle cx="56" cy="56" r="11" fill="#e0a82e" stroke="#18101c" strokeWidth="3.5" />
      {/* Spindle hole */}
      <circle cx="56" cy="56" r="3.2" fill="#18101c" />
    </svg>
  );
}

export function GaggleLodgeIcon({ className = 'w-full h-full' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      {/* Extruded purple shadow */}
      <rect x="22" y="42" width="80" height="58" rx="6" fill="#3a1a55" stroke="#18101c" strokeWidth="4.5" />
      {/* Main wood-paneled lodge walls */}
      <rect x="16" y="38" width="80" height="58" rx="6" fill="#f6efe0" stroke="#18101c" strokeWidth="4.5" />
      {/* Peaked lodge roof */}
      <polygon points="8,42 56,12 104,42" fill="#5b2c82" stroke="#18101c" strokeWidth="4.5" strokeLinejoin="round" />
      {/* Golden crest emblem (silly crooked fez / monocle badge) */}
      <circle cx="56" cy="34" r="10" fill="#e9c873" stroke="#18101c" strokeWidth="3.5" />
      <circle cx="56" cy="34" r="4" fill="#f6efe0" stroke="#18101c" strokeWidth="2.5" />
      {/* Cozy double doors with crimson velvet curtain trim */}
      <rect x="42" y="58" width="28" height="38" rx="4" fill="#8f222c" stroke="#18101c" strokeWidth="3.5" />
      <line x1="56" y1="58" x2="56" y2="96" stroke="#18101c" strokeWidth="3" />
      <circle cx="51" cy="78" r="2" fill="#e9c873" />
      <circle cx="61" cy="78" r="2" fill="#e9c873" />
      {/* Side glowing clubhouse windows */}
      <rect x="23" y="56" width="13" height="16" rx="2.5" fill="#e9c873" stroke="#18101c" strokeWidth="3" />
      <rect x="76" y="56" width="13" height="16" rx="2.5" fill="#e9c873" stroke="#18101c" strokeWidth="3" />
    </svg>
  );
}

export function TrainTrestlesIcon({ className = 'w-full h-full' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      {/* Extruded purple shadow */}
      <rect x="18" y="24" width="88" height="76" rx="10" fill="#3a1a55" stroke="#18101c" strokeWidth="4.5" />
      {/* Sky & sandy beach tile */}
      <rect x="12" y="18" width="88" height="76" rx="10" fill="#e9d9b4" stroke="#18101c" strokeWidth="4.5" />
      {/* San Lorenzo river strip */}
      <path d="M14 68 Q40 60 64 70 T98 66 V92 H14 Z" fill="#5aa8bd" stroke="#18101c" strokeWidth="3" />
      {/* Heavy railroad bridge deck */}
      <rect x="12" y="42" width="88" height="10" rx="2" fill="#495057" stroke="#18101c" strokeWidth="4" />
      {/* Steel/timber trestle criss-cross truss legs */}
      <line x1="26" y1="52" x2="22" y2="82" stroke="#18101c" strokeWidth="5" strokeLinecap="round" />
      <line x1="42" y1="52" x2="46" y2="82" stroke="#18101c" strokeWidth="5" strokeLinecap="round" />
      <line x1="26" y1="56" x2="44" y2="76" stroke="#18101c" strokeWidth="3" />
      <line x1="42" y1="56" x2="24" y2="76" stroke="#18101c" strokeWidth="3" />
      <line x1="68" y1="52" x2="64" y2="82" stroke="#18101c" strokeWidth="5" strokeLinecap="round" />
      <line x1="84" y1="52" x2="88" y2="82" stroke="#18101c" strokeWidth="5" strokeLinecap="round" />
      <line x1="68" y1="56" x2="86" y2="76" stroke="#18101c" strokeWidth="3" />
      <line x1="84" y1="56" x2="66" y2="76" stroke="#18101c" strokeWidth="3" />
      {/* Little metallic gold spray paint glint underneath the bridge! */}
      <circle cx="56" cy="70" r="6" fill="#f5c542" stroke="#18101c" strokeWidth="2.5" />
    </svg>
  );
}

export function TheWharfIcon({ className = 'w-full h-full' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      {/* Extruded shadow */}
      <rect x="18" y="24" width="88" height="76" rx="10" fill="#3a1a55" stroke="#18101c" strokeWidth="4.5" />
      {/* Sky backdrop */}
      <rect x="12" y="18" width="88" height="76" rx="10" fill="#d7ecf2" stroke="#18101c" strokeWidth="4.5" />
      {/* Ocean water */}
      <path d="M14 68 Q34 60 56 68 T98 66 V92 H14 Z" fill="#4f95ad" stroke="#18101c" strokeWidth="3" />
      {/* Timber pier pilings */}
      <rect x="24" y="54" width="9" height="32" rx="2" fill="#6b4226" stroke="#18101c" strokeWidth="3" />
      <rect x="52" y="54" width="9" height="32" rx="2" fill="#6b4226" stroke="#18101c" strokeWidth="3" />
      <rect x="80" y="54" width="9" height="32" rx="2" fill="#6b4226" stroke="#18101c" strokeWidth="3" />
      {/* Wharf deck */}
      <rect x="12" y="48" width="88" height="10" rx="2.5" fill="#b88450" stroke="#18101c" strokeWidth="3.5" />
      {/* Little red-and-white wharf bait shack */}
      <rect x="28" y="30" width="32" height="18" rx="2" fill="#f6efe0" stroke="#18101c" strokeWidth="3" />
      <polygon points="24,31 44,20 64,31" fill="#c94b4b" stroke="#18101c" strokeWidth="3" strokeLinejoin="round" />
      {/* Hanging life ring */}
      <circle cx="77" cy="40" r="8" fill="#f6efe0" stroke="#18101c" strokeWidth="3" />
      <circle cx="77" cy="40" r="3.5" fill="#d7ecf2" stroke="#c94b4b" strokeWidth="2.5" />
    </svg>
  );
}

export function SurfBowlIcon({ className = 'w-full h-full' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      {/* Extruded shadow */}
      <rect x="18" y="24" width="88" height="76" rx="10" fill="#3a1a55" stroke="#18101c" strokeWidth="4.5" />
      {/* Tile backdrop */}
      <rect x="12" y="18" width="88" height="76" rx="10" fill="#f5e6d3" stroke="#18101c" strokeWidth="4.5" />
      {/* Stylized bowling pin */}
      <path
        d="M54 26 C54 22 66 22 66 26 C66 32 62 35 63 40 C68 48 73 59 71 78 C70 83 50 83 49 78 C47 59 52 48 57 40 C58 35 54 32 54 26 Z"
        fill="#fcf8ef"
        stroke="#18101c"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      {/* Classic red pin stripes */}
      <rect x="54.5" y="38" width="11" height="4.5" rx="1" fill="#c92a2a" />
      <rect x="53.5" y="45" width="13" height="3.5" rx="1" fill="#c92a2a" />
      {/* Bright ocean-teal bowling ball */}
      <circle cx="39" cy="67" r="19" fill="#2b8fa3" stroke="#18101c" strokeWidth="4.5" />
      {/* Ball glossy highlight */}
      <path d="M29 58 Q33 52 41 53" fill="none" stroke="#a6e3ef" strokeWidth="3.5" strokeLinecap="round" />
      {/* Three finger holes */}
      <circle cx="43" cy="60" r="2.6" fill="#18101c" />
      <circle cx="48" cy="65" r="2.6" fill="#18101c" />
      <circle cx="41" cy="68" r="2.6" fill="#18101c" />
    </svg>
  );
}

export function SurfShopIcon({ className = 'w-full h-full' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      {/* Extruded shadow */}
      <rect x="18" y="24" width="88" height="76" rx="10" fill="#3a1a55" stroke="#18101c" strokeWidth="4.5" />
      {/* Sunny coastal backdrop */}
      <rect x="12" y="18" width="88" height="76" rx="10" fill="#d9f0ef" stroke="#18101c" strokeWidth="4.5" />
      {/* Sandy base */}
      <path d="M14 76 Q56 68 98 76 V92 H14 Z" fill="#ebd28b" stroke="#18101c" strokeWidth="3" />
      {/* Bright coral tilted surfboard */}
      <g transform="rotate(14 68 56)">
        <ellipse cx="68" cy="56" rx="12" ry="31" fill="#e86f51" stroke="#18101c" strokeWidth="4" />
        <line x1="68" y1="26" x2="68" y2="86" stroke="#fcf8ef" strokeWidth="3" />
      </g>
      {/* Classic golden-yellow front surfboard */}
      <g transform="rotate(-12 46 56)">
        <ellipse cx="46" cy="56" rx="13" ry="33" fill="#f4c44e" stroke="#18101c" strokeWidth="4" />
        <line x1="46" y1="24" x2="46" y2="88" stroke="#2b8fa3" strokeWidth="4.5" />
        <path d="M35 50 H57" stroke="#fcf8ef" strokeWidth="4" />
      </g>
    </svg>
  );
}

export function LocationCartoonIcon({
  id,
  className = 'w-full h-full',
}: {
  id: LocationId;
  className?: string;
}) {
  switch (id) {
    case 'days_market':
      return <DaysMarketIcon className={className} />;
    case 'video_store':
      return <VideoStoreIcon className={className} />;
    case 'record_store':
      return <RecordStoreIcon className={className} />;
    case 'harbor':
      return <HarborIcon className={className} />;
    case 'rio_theatre':
      return <RioTheatreIcon className={className} />;
    case 'gaggle_lodge':
      return <GaggleLodgeIcon className={className} />;
    case 'boardwalk':
      return <BoardwalkIcon className={className} />;
    case 'train_trestles':
      return <TrainTrestlesIcon className={className} />;
    case 'the_wharf':
      return <TheWharfIcon className={className} />;
    case 'surf_bowl':
      return <SurfBowlIcon className={className} />;
    case 'surf_shop':
      return <SurfShopIcon className={className} />;
    case 'west_cliff':
      return <WestCliffIcon className={className} />;
  }
}
