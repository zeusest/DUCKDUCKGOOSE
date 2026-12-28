import { ASSETS } from '../data/gameWorld';
import type { ViewMode } from '../types/game';

interface DeskHubProps {
  onOpen: (view: ViewMode) => void;
  clueCount: number;
  boardLetterCount: number;
  unlockedLocationCount: number;
  totalLocations: number;
  savedNumberCount: number;
  inventoryCount: number;
  hintMessage: string;
}

/* Chunky 3D retro-cartoon SVG desktop icons matching the Duck Duck Goose logo style */

function NewspaperIcon() {
  return (
    <svg viewBox="0 0 120 120" className="w-full h-full" aria-hidden="true">
      <rect x="24" y="24" width="76" height="78" rx="8" fill="#5b2c82" stroke="#18101c" strokeWidth="4.5" />
      <rect x="18" y="16" width="76" height="78" rx="8" fill="#cdb6e6" stroke="#18101c" strokeWidth="4.5" />
      <rect x="12" y="12" width="76" height="78" rx="8" fill="#f6efe0" stroke="#18101c" strokeWidth="4.5" />
      <rect x="20" y="20" width="60" height="14" rx="2.5" fill="#5b2c82" stroke="#18101c" strokeWidth="3" />
      <rect x="26" y="25" width="48" height="4" rx="1" fill="#f6efe0" />
      <rect x="20" y="40" width="30" height="24" rx="2.5" fill="#9d7ec1" stroke="#18101c" strokeWidth="3" />
      <path d="M23 58 Q33 45 47 51 L47 61 L23 61 Z" fill="#f6efe0" stroke="#18101c" strokeWidth="2" />
      <circle cx="40" cy="52" r="2" fill="#18101c" />
      <rect x="55" y="41" width="25" height="5" rx="1.5" fill="#18101c" />
      <rect x="55" y="50" width="21" height="4" rx="1.5" fill="#5b2c82" />
      <rect x="55" y="58" width="25" height="4" rx="1.5" fill="#18101c" opacity="0.7" />
      <rect x="20" y="70" width="60" height="4" rx="1.5" fill="#18101c" opacity="0.75" />
      <rect x="20" y="78" width="44" height="4" rx="1.5" fill="#18101c" opacity="0.5" />
    </svg>
  );
}

function MapIcon() {
  return (
    <svg viewBox="0 0 120 120" className="w-full h-full" aria-hidden="true">
      <polygon points="18,32 48,22 78,32 106,22 106,96 78,106 48,96 18,106" fill="#5b2c82" stroke="#18101c" strokeWidth="4.5" strokeLinejoin="round" />
      <polygon points="14,26 44,16 44,90 14,100" fill="#f6efe0" stroke="#18101c" strokeWidth="4.5" strokeLinejoin="round" />
      <polygon points="44,16 74,26 74,100 44,90" fill="#e5d4f2" stroke="#18101c" strokeWidth="4.5" strokeLinejoin="round" />
      <polygon points="74,26 102,16 102,90 74,100" fill="#d9eadc" stroke="#18101c" strokeWidth="4.5" strokeLinejoin="round" />
      <path d="M16 74 Q30 66 44 72 T74 70 T100 64 L100 88 L74 97 L44 87 L16 97 Z" fill="#6fa4c2" opacity="0.85" />
      <path d="M22 36 L44 40 L74 52 L98 44" fill="none" stroke="#5b2c82" strokeWidth="5" strokeLinecap="round" strokeDasharray="6 6" />
      <path d="M59 10 C47 10 38 19 38 30 C38 45 59 64 59 64 C59 64 80 45 80 30 C80 19 71 10 59 10 Z" fill="#5b2c82" stroke="#18101c" strokeWidth="4.5" strokeLinejoin="round" />
      <circle cx="59" cy="30" r="9" fill="#f6efe0" stroke="#18101c" strokeWidth="3.5" />
    </svg>
  );
}

function CluesFolderIcon() {
  return (
    <svg viewBox="0 0 120 120" className="w-full h-full" aria-hidden="true">
      <path d="M18 32 H50 L58 42 H106 V98 H18 Z" fill="#5b2c82" stroke="#18101c" strokeWidth="4.5" strokeLinejoin="round" />
      <path d="M14 26 H46 L54 36 H100 V90 H14 Z" fill="#d9c08a" stroke="#18101c" strokeWidth="4.5" strokeLinejoin="round" />
      <rect x="24" y="18" width="52" height="36" rx="3" transform="rotate(-4 50 36)" fill="#f6efe0" stroke="#18101c" strokeWidth="3.5" />
      <rect x="40" y="20" width="44" height="30" rx="3" transform="rotate(5 62 35)" fill="#e2d1f0" stroke="#18101c" strokeWidth="3.5" />
      <rect x="12" y="42" width="88" height="50" rx="7" fill="#ebd399" stroke="#18101c" strokeWidth="4.5" />
      <circle cx="52" cy="65" r="13" fill="#b99ce0" stroke="#18101c" strokeWidth="4" />
      <circle cx="48" cy="61" r="4" fill="#f6efe0" />
      <line x1="62" y1="74" x2="73" y2="85" stroke="#18101c" strokeWidth="6.5" strokeLinecap="round" />
      <line x1="62" y1="74" x2="73" y2="85" stroke="#5b2c82" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

function TelephoneIcon() {
  return (
    <svg viewBox="0 0 120 120" className="w-full h-full" aria-hidden="true">
      <path d="M22 64 L36 42 H92 L106 64 V98 H22 Z" fill="#3a1a55" stroke="#18101c" strokeWidth="4.5" strokeLinejoin="round" />
      <path d="M16 58 L30 36 H86 L100 58 V92 H16 Z" fill="#5b2c82" stroke="#18101c" strokeWidth="4.5" strokeLinejoin="round" />
      <rect x="28" y="60" width="60" height="24" rx="4" fill="#c9b0e2" stroke="#18101c" strokeWidth="3.5" />
      <rect x="36" y="65" width="9" height="6" rx="1.5" fill="#f6efe0" stroke="#18101c" strokeWidth="2" />
      <rect x="53" y="65" width="9" height="6" rx="1.5" fill="#f6efe0" stroke="#18101c" strokeWidth="2" />
      <rect x="70" y="65" width="9" height="6" rx="1.5" fill="#f6efe0" stroke="#18101c" strokeWidth="2" />
      <rect x="36" y="74" width="9" height="6" rx="1.5" fill="#f6efe0" stroke="#18101c" strokeWidth="2" />
      <rect x="53" y="74" width="9" height="6" rx="1.5" fill="#f6efe0" stroke="#18101c" strokeWidth="2" />
      <rect x="70" y="74" width="9" height="6" rx="1.5" fill="#f6efe0" stroke="#18101c" strokeWidth="2" />
      <path
        d="M12 34 C12 18 104 18 104 34 L104 46 C104 51 96 53 90 50 L82 44 C82 36 34 36 34 44 L26 50 C20 53 12 51 12 46 Z"
        fill="#f6efe0"
        stroke="#18101c"
        strokeWidth="4.5"
        strokeLinejoin="round"
      />
      <path d="M28 28 Q58 21 88 28" fill="none" stroke="#c9b0e2" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

function InventorySatchelIcon() {
  return (
    <svg viewBox="0 0 120 120" className="w-full h-full" aria-hidden="true">
      {/* Leather strap arch */}
      <path d="M36 42 C36 18 84 18 84 42" fill="none" stroke="#18101c" strokeWidth="10" strokeLinecap="round" />
      <path d="M36 42 C36 18 84 18 84 42" fill="none" stroke="#b58838" strokeWidth="4.5" strokeLinecap="round" />
      {/* Extruded purple shadow body */}
      <rect x="20" y="42" width="84" height="58" rx="12" fill="#3a1a55" stroke="#18101c" strokeWidth="4.5" />
      {/* Main satchel bag */}
      <rect x="14" y="36" width="84" height="58" rx="12" fill="#7c4a2d" stroke="#18101c" strokeWidth="4.5" />
      {/* Top flap */}
      <path d="M14 48 C14 39 21 36 28 36 H84 C91 36 98 39 98 48 V58 L56 68 L14 58 Z" fill="#9c613c" stroke="#18101c" strokeWidth="4.5" strokeLinejoin="round" />
      {/* Gold buckle */}
      <rect x="46" y="54" width="20" height="22" rx="4" fill="#e9c873" stroke="#18101c" strokeWidth="3.5" />
      <rect x="52" y="60" width="8" height="10" rx="1.5" fill="#5b2c82" stroke="#18101c" strokeWidth="2" />
      {/* Side pocket stitches */}
      <rect x="24" y="74" width="16" height="12" rx="3" fill="#5c3621" stroke="#18101c" strokeWidth="2.5" />
      <rect x="72" y="74" width="16" height="12" rx="3" fill="#5c3621" stroke="#18101c" strokeWidth="2.5" />
    </svg>
  );
}

function EvidenceBoardIcon() {
  return (
    <svg viewBox="0 0 120 120" className="w-full h-full" aria-hidden="true">
      {/* Extruded purple shadow */}
      <rect x="16" y="24" width="92" height="76" rx="10" fill="#3a1a55" stroke="#18101c" strokeWidth="4.5" />
      {/* Walnut corkboard frame */}
      <rect x="10" y="18" width="92" height="76" rx="10" fill="#5e3a1f" stroke="#18101c" strokeWidth="4.5" />
      {/* Warm cork interior */}
      <rect x="19" y="27" width="74" height="58" rx="4" fill="#c48e58" stroke="#18101c" strokeWidth="3.5" />
      {/* Red yarn string connecting pinned notes */}
      <line x1="34" y1="39" x2="77" y2="41" stroke="#c92a2a" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="34" y1="39" x2="56" y2="66" stroke="#c92a2a" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="77" y1="41" x2="56" y2="66" stroke="#c92a2a" strokeWidth="3.5" strokeLinecap="round" />
      {/* Top-left mini polaroid */}
      <rect x="24" y="34" width="22" height="24" rx="2" transform="rotate(-6 35 46)" fill="#fcf8ef" stroke="#18101c" strokeWidth="2.5" />
      <rect x="28" y="38" width="14" height="12" rx="1" transform="rotate(-6 35 44)" fill="#77a7c2" />
      {/* Top-right mini polaroid */}
      <rect x="66" y="35" width="22" height="24" rx="2" transform="rotate(6 77 47)" fill="#fcf8ef" stroke="#18101c" strokeWidth="2.5" />
      <rect x="70" y="39" width="14" height="12" rx="1" transform="rotate(6 77 45)" fill="#e9c873" />
      {/* Center purple cutout "W" tile */}
      <rect x="44" y="54" width="24" height="26" rx="3" transform="rotate(-3 56 67)" fill="#5b2c82" stroke="#18101c" strokeWidth="2.5" />
      <text
        x="56"
        y="73"
        textAnchor="middle"
        fill="#f6efe0"
        fontSize="16"
        fontWeight="900"
        fontFamily="Fraunces, Georgia, serif"
      >
        W
      </text>
      {/* Crisp pushpin dots */}
      <circle cx="34" cy="37" r="3.5" fill="#c92a2a" stroke="#18101c" strokeWidth="1.8" />
      <circle cx="77" cy="39" r="3.5" fill="#5b2c82" stroke="#18101c" strokeWidth="1.8" />
      <circle cx="56" cy="56" r="3.5" fill="#c92a2a" stroke="#18101c" strokeWidth="1.8" />
    </svg>
  );
}

export function DeskHub({
  onOpen,
  clueCount,
  boardLetterCount,
  unlockedLocationCount,
  totalLocations,
  savedNumberCount,
  inventoryCount,
  hintMessage,
}: DeskHubProps) {
  const icons = [
    {
      id: 'newspaper',
      label: 'Newspaper',
      sub: 'Front Page',
      icon: <NewspaperIcon />,
      onClick: () => onOpen('NEWSPAPER'),
    },
    {
      id: 'map',
      label: 'Map',
      sub: `${unlockedLocationCount}/${totalLocations} Spots`,
      icon: <MapIcon />,
      onClick: () => onOpen('MAP'),
    },
    {
      id: 'clues',
      label: 'Clues',
      sub: `${clueCount} Logged`,
      icon: <CluesFolderIcon />,
      onClick: () => onOpen('CLUES'),
    },
    {
      id: 'board',
      label: 'Evidence Board',
      sub: `${boardLetterCount} ${boardLetterCount === 1 ? 'Letter' : 'Letters'}`,
      icon: <EvidenceBoardIcon />,
      onClick: () => onOpen('BOARD'),
    },
    {
      id: 'phone',
      label: 'Telephone',
      sub: `${savedNumberCount} Lines`,
      icon: <TelephoneIcon />,
      onClick: () => onOpen('PHONE'),
    },
    {
      id: 'inventory',
      label: 'INVENTORY',
      sub: `${inventoryCount} ${inventoryCount === 1 ? 'Item' : 'Items'}`,
      icon: <InventorySatchelIcon />,
      onClick: () => onOpen('INVENTORY'),
    },
  ];

  return (
    <div className="relative w-full h-full flex flex-col justify-between overflow-y-auto overflow-x-hidden">
      {/* Real photographic 1996 oak parish desk backdrop */}
      <img
        src={ASSETS.deskBg}
        alt="Father Eagle's oak parish desk"
        referrerPolicy="no-referrer"
        className="pointer-events-none fixed inset-0 w-full h-full object-cover object-center"
      />
      <div
        className="pointer-events-none fixed inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 42%, rgba(26, 18, 22, 0.14), rgba(10, 8, 6, 0.62) 92%)',
        }}
      />

      {/* Top Logo Title Centerpiece (User's transparent PNG logo!) */}
      <div className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-8 pt-6 sm:pt-8 flex flex-col items-center">
        <div
          className="w-full max-w-[460px] sm:max-w-[540px] select-none"
          style={{
            filter:
              'drop-shadow(0 0 18px rgba(246, 239, 224, 0.45)) drop-shadow(0 12px 26px rgba(0, 0, 0, 0.65))',
          }}
        >
          <img
            src={ASSETS.logo}
            alt="Duck Duck Goose"
            referrerPolicy="no-referrer"
            className="w-full h-auto block"
          />
        </div>
        <p className="mt-1 font-mono text-[11px] sm:text-xs tracking-[0.24em] uppercase text-[#f6efe0]/90 drop-shadow-[0_2px_6px_rgba(0,0,0,0.85)]">
          Santa Cruz, California · 1996
        </p>
      </div>

      {/* 6 Desktop-style chunky cartoon app icons laid right on the desk blotter */}
      <div className="relative z-10 flex-1 w-full max-w-3xl mx-auto px-4 sm:px-8 py-5 flex items-center justify-center">
        <div className="grid grid-cols-2 sm:grid-cols-3 items-start justify-items-center gap-x-6 gap-y-6 sm:gap-x-10 sm:gap-y-7 w-full">
          {icons.map((item) => (
            <button
              key={item.id}
              onClick={item.onClick}
              className="desk-object-btn group flex flex-col items-center text-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f6efe0] w-full max-w-[146px]"
            >
              <div className="w-24 h-24 sm:w-28 sm:h-28 mb-2.5 drop-shadow-[0_12px_18px_rgba(0,0,0,0.55)] transition-transform duration-150 group-hover:-translate-y-1.5 group-hover:scale-105 group-active:scale-95">
                {item.icon}
              </div>
              <span className="px-3 py-1 rounded-md bg-[#f6efe0] text-[#18101c] border-2 border-[#18101c] shadow-[3px_3px_0px_#5b2c82] font-display font-extrabold text-sm leading-none tracking-tight whitespace-nowrap group-hover:bg-[#e5d4f2] transition-colors">
                {item.label}
              </span>
              <span className="mt-1.5 font-mono text-[11px] text-[#f6efe0]/85 drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)] whitespace-nowrap">
                {item.sub}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Compact Father Eagle & Father O'Possum desk whisper */}
      <div className="relative z-10 w-full max-w-3xl mx-auto px-4 sm:px-8 pb-5">
        <div className="flex items-center gap-3 bg-[#18120e]/85 backdrop-blur-xs border-2 border-[#18101c] shadow-[4px_4px_0px_rgba(91,44,130,0.8)] rounded-xl px-3.5 py-2.5">
          <div className="flex -space-x-2 shrink-0">
            <img
              src={ASSETS.fatherEagle}
              alt="Father Eagle"
              referrerPolicy="no-referrer"
              className="w-10 h-10 rounded-full object-cover object-top border-2 border-[#f6efe0] bg-black"
            />
            <img
              src={ASSETS.fatherOpossum}
              alt="Father O'Possum"
              referrerPolicy="no-referrer"
              className="w-10 h-10 rounded-full object-cover object-top border-2 border-[#b58838] bg-black"
            />
          </div>
          <p className="text-xs sm:text-sm text-[#f6efe0]/95 leading-snug">
            <span className="font-display font-bold text-[#e2cef7] mr-1.5">
              Father O’Possum:
            </span>
            {hintMessage}
          </p>
        </div>
      </div>
    </div>
  );
}
