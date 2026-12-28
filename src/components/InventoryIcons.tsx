import type { InventoryItem } from '../types/game';

/** Chunky, bold-outlined Monkey Island–style SVG inventory object illustrations */
export function InventoryObjectIcon({
  kind,
  className = 'w-full h-full',
}: {
  kind: InventoryItem['icon'];
  className?: string;
}) {
  switch (kind) {
    case 'banana':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          {/* Extruded shadow */}
          <path
            d="M26 78 C36 96 76 102 98 68 C102 62 99 54 93 52 C88 50 86 56 83 60 C68 80 42 78 33 66 C28 60 21 69 26 78 Z"
            fill="#5b2c82"
            opacity="0.3"
            transform="translate(4,6)"
          />
          {/* Main curved banana body */}
          <path
            d="M24 72 C34 95 76 102 96 64 C99 58 96 48 91 45 L88 26 L77 28 L79 44 C70 68 44 74 31 61 C26 56 19 62 24 72 Z"
            fill="#f7d038"
            stroke="#18101c"
            strokeWidth="4.5"
            strokeLinejoin="round"
          />
          {/* Highlight curve */}
          <path
            d="M36 74 C52 84 74 82 86 60"
            fill="none"
            stroke="#fff3b0"
            strokeWidth="5"
            strokeLinecap="round"
          />
          {/* Stem cap */}
          <rect
            x="76"
            y="22"
            width="13"
            height="10"
            rx="3"
            transform="rotate(-8 82 27)"
            fill="#6b4423"
            stroke="#18101c"
            strokeWidth="3.5"
          />
          {/* Bottom brown tip */}
          <circle cx="26" cy="64" r="5" fill="#6b4423" stroke="#18101c" strokeWidth="3.5" />
        </svg>
      );

    case 'balloon':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          {/* Curly string */}
          <path
            d="M60 76 C50 86 70 92 58 102 C53 106 58 110 62 112"
            fill="none"
            stroke="#18101c"
            strokeWidth="4"
            strokeLinecap="round"
          />
          {/* Knot triangle */}
          <polygon
            points="54,78 66,78 60,70"
            fill="#c92a2a"
            stroke="#18101c"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          {/* Main balloon oval */}
          <ellipse
            cx="60"
            cy="44"
            rx="28"
            ry="32"
            fill="#e03131"
            stroke="#18101c"
            strokeWidth="4.5"
          />
          {/* Glossy shine */}
          <path
            d="M44 34 C44 24 50 18 57 17"
            fill="none"
            stroke="#ffe3e3"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <circle cx="44" cy="44" r="3" fill="#ffe3e3" />
        </svg>
      );

    case 'newspapers':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          {/* Back torn strip */}
          <path
            d="M22 28 L88 18 L98 84 L86 88 L78 82 L66 90 L52 84 L38 92 L26 86 Z"
            fill="#d9c6a3"
            stroke="#18101c"
            strokeWidth="4.5"
            strokeLinejoin="round"
          />
          {/* Front torn newspaper strip */}
          <path
            d="M18 38 L86 30 L92 94 L80 99 L68 91 L56 100 L42 92 L26 98 Z"
            fill="#f6efe0"
            stroke="#18101c"
            strokeWidth="4.5"
            strokeLinejoin="round"
          />
          {/* Bold masthead bar */}
          <rect
            x="27"
            y="43"
            width="50"
            height="11"
            rx="2"
            transform="rotate(-5 52 48)"
            fill="#5b2c82"
            stroke="#18101c"
            strokeWidth="2.5"
          />
          {/* Little headline lines */}
          <rect x="29" y="61" width="22" height="18" rx="2" transform="rotate(-5 40 70)" fill="#9d7ec1" stroke="#18101c" strokeWidth="2" />
          <line x1="56" y1="60" x2="80" y2="57" stroke="#18101c" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="57" y1="68" x2="77" y2="66" stroke="#18101c" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
          <line x1="58" y1="76" x2="81" y2="73" stroke="#18101c" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
          <line x1="30" y1="86" x2="78" y2="81" stroke="#18101c" strokeWidth="3" strokeLinecap="round" opacity="0.55" />
        </svg>
      );

    case 'goggles':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          {/* Elastic strap curving behind */}
          <path
            d="M14 58 C12 34 108 34 106 58"
            fill="none"
            stroke="#18101c"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <path
            d="M14 58 C12 34 108 34 106 58"
            fill="none"
            stroke="#1971c2"
            strokeWidth="5.5"
            strokeLinecap="round"
          />
          {/* Bridge connecting lenses */}
          <rect x="52" y="54" width="16" height="12" rx="4" fill="#18101c" />
          {/* Left goggle housing */}
          <rect x="12" y="42" width="44" height="36" rx="14" fill="#22b8cf" stroke="#18101c" strokeWidth="4.5" />
          <rect x="19" y="49" width="30" height="22" rx="9" fill="#99e9f2" stroke="#18101c" strokeWidth="3" />
          {/* Right goggle housing */}
          <rect x="64" y="42" width="44" height="36" rx="14" fill="#22b8cf" stroke="#18101c" strokeWidth="4.5" />
          <rect x="71" y="49" width="30" height="22" rx="9" fill="#99e9f2" stroke="#18101c" strokeWidth="3" />
          {/* Glass reflections */}
          <line x1="25" y1="64" x2="35" y2="53" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
          <line x1="77" y1="64" x2="87" y2="53" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );

    case 'paste':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          {/* Wooden brush sticking out */}
          <line x1="74" y1="14" x2="58" y2="54" stroke="#18101c" strokeWidth="11" strokeLinecap="round" />
          <line x1="74" y1="14" x2="58" y2="54" stroke="#b0753b" strokeWidth="5" strokeLinecap="round" />
          {/* Jar glass body */}
          <rect x="26" y="42" width="68" height="60" rx="14" fill="#e9ecef" stroke="#18101c" strokeWidth="4.5" />
          {/* Creamy flour paste inside */}
          <path
            d="M30 62 Q45 55 60 63 T90 60 V88 Q90 98 80 98 H40 Q30 98 30 88 Z"
            fill="#fcf4df"
            stroke="#18101c"
            strokeWidth="2.5"
          />
          {/* Metal lid rim */}
          <rect x="30" y="32" width="60" height="14" rx="5" fill="#d9b875" stroke="#18101c" strokeWidth="4.5" />
          {/* Cute paste label */}
          <rect x="39" y="68" width="42" height="20" rx="3" fill="#5b2c82" stroke="#18101c" strokeWidth="2.5" />
          <text
            x="60"
            y="82"
            textAnchor="middle"
            fill="#f6efe0"
            fontSize="11"
            fontWeight="900"
            fontFamily="IBM Plex Mono, monospace"
          >
            PASTE
          </text>
          {/* Sticky drip */}
          <path d="M40 46 Q43 57 47 46" fill="#fcf4df" stroke="#18101c" strokeWidth="2.5" />
        </svg>
      );

    case 'rosary':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          {/* Lanyard loop */}
          <path d="M36 42 C36 14 84 14 84 42" fill="none" stroke="#18101c" strokeWidth="8" strokeLinecap="round" />
          <path d="M36 42 C36 14 84 14 84 42" fill="none" stroke="#5b2c82" strokeWidth="4" strokeLinecap="round" />
          {/* Laminated badge card */}
          <rect x="28" y="40" width="64" height="62" rx="8" fill="#f6efe0" stroke="#18101c" strokeWidth="4.5" />
          <rect x="34" y="46" width="52" height="14" rx="3" fill="#5b2c82" stroke="#18101c" strokeWidth="2.5" />
          {/* Gold cross emblem */}
          <rect x="55" y="66" width="10" height="28" rx="2" fill="#e9c873" stroke="#18101c" strokeWidth="2.5" />
          <rect x="46" y="74" width="28" height="9" rx="2" fill="#e9c873" stroke="#18101c" strokeWidth="2.5" />
        </svg>
      );

    case 'coin':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          {/* Coin thickness shadow */}
          <circle cx="64" cy="64" r="36" fill="#868e96" stroke="#18101c" strokeWidth="4.5" />
          {/* Main silver quarter face */}
          <circle cx="57" cy="57" r="36" fill="#dee2e6" stroke="#18101c" strokeWidth="4.5" />
          <circle cx="57" cy="57" r="27" fill="#ced4da" stroke="#18101c" strokeWidth="2.5" />
          <text
            x="57"
            y="66"
            textAnchor="middle"
            fill="#18101c"
            fontSize="26"
            fontWeight="900"
            fontFamily="Fraunces, Georgia, serif"
          >
            25¢
          </text>
          {/* Shine glint */}
          <path d="M36 42 Q43 32 54 31" fill="none" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );

    case 'flyer':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <rect x="24" y="18" width="72" height="84" rx="5" transform="rotate(-4 60 60)" fill="#f6efe0" stroke="#18101c" strokeWidth="4.5" />
          <rect x="34" y="28" width="52" height="28" rx="3" transform="rotate(-4 60 42)" fill="#77a7c2" stroke="#18101c" strokeWidth="3" />
          <path d="M40 48 Q56 32 76 42 Q64 56 40 48 Z" fill="#f6efe0" stroke="#18101c" strokeWidth="2.5" />
          <line x1="36" y1="68" x2="82" y2="65" stroke="#5b2c82" strokeWidth="5" strokeLinecap="round" />
          <line x1="37" y1="78" x2="72" y2="75" stroke="#18101c" strokeWidth="3.5" strokeLinecap="round" opacity="0.65" />
          <circle cx="76" cy="84" r="9" fill="#5b2c82" stroke="#18101c" strokeWidth="2.5" />
        </svg>
      );

    case 'vhs':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <rect x="18" y="28" width="90" height="66" rx="8" fill="#5b2c82" stroke="#18101c" strokeWidth="4.5" />
          <rect x="12" y="22" width="90" height="66" rx="8" fill="#254a8a" stroke="#18101c" strokeWidth="4.5" />
          <rect x="22" y="32" width="70" height="28" rx="4" fill="#f6efe0" stroke="#18101c" strokeWidth="3.5" />
          <circle cx="40" cy="46" r="8" fill="#5b2c82" stroke="#18101c" strokeWidth="3" />
          <circle cx="40" cy="46" r="2.5" fill="#f6efe0" />
          <circle cx="74" cy="46" r="8" fill="#5b2c82" stroke="#18101c" strokeWidth="3" />
          <circle cx="74" cy="46" r="2.5" fill="#f6efe0" />
          <rect x="24" y="67" width="66" height="12" rx="3" fill="#e9d9b4" stroke="#18101c" strokeWidth="3" />
        </svg>
      );

    case 'note':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <rect x="18" y="30" width="84" height="60" rx="6" transform="rotate(-3 60 60)" fill="#f6efe0" stroke="#18101c" strokeWidth="4.5" />
          <path d="M20 34 L60 64 L100 30" fill="none" stroke="#18101c" strokeWidth="4" strokeLinejoin="round" />
          <circle cx="60" cy="63" r="11" fill="#8f222c" stroke="#18101c" strokeWidth="3.5" />
          <text x="60" y="68" textAnchor="middle" fill="#f6efe0" fontSize="13" fontWeight="900" fontFamily="Fraunces, Georgia, serif">
            G
          </text>
        </svg>
      );

    case 'token':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <circle cx="62" cy="62" r="36" fill="#9c7021" stroke="#18101c" strokeWidth="4.5" />
          <circle cx="56" cy="56" r="36" fill="#e9c873" stroke="#18101c" strokeWidth="4.5" />
          <circle cx="56" cy="56" r="26" fill="none" stroke="#8b6929" strokeWidth="3" strokeDasharray="5 4" />
          <polygon points="56,36 62,49 76,51 65,61 68,75 56,67 44,75 47,61 36,51 50,49" fill="#5b2c82" stroke="#18101c" strokeWidth="2.5" strokeLinejoin="round" />
        </svg>
      );

    case 'spray_paint':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          {/* Extruded shadow */}
          <rect x="40" y="38" width="48" height="66" rx="8" fill="#5b2c82" opacity="0.3" transform="translate(4,5)" />
          {/* Little gold mist puffs */}
          <circle cx="88" cy="22" r="4" fill="#ffd43b" stroke="#18101c" strokeWidth="2" />
          <circle cx="98" cy="18" r="3" fill="#ffe066" />
          <circle cx="96" cy="29" r="2.5" fill="#fab005" />
          {/* Nozzle tip */}
          <rect x="54" y="16" width="12" height="10" rx="2.5" fill="#f6efe0" stroke="#18101c" strokeWidth="3.5" />
          <circle cx="64" cy="21" r="2" fill="#18101c" />
          {/* Dome shoulder */}
          <path d="M36 42 C36 28 84 28 84 42 Z" fill="#dee2e6" stroke="#18101c" strokeWidth="4.5" strokeLinejoin="round" />
          {/* Metallic gold body */}
          <rect x="34" y="42" width="52" height="58" rx="7" fill="#f5c542" stroke="#18101c" strokeWidth="4.5" />
          {/* Shine stripe */}
          <rect x="42" y="46" width="9" height="50" rx="3" fill="#fff3b0" />
          {/* Crisp purple paint band label */}
          <rect x="36" y="62" width="48" height="22" fill="#5b2c82" stroke="#18101c" strokeWidth="2.5" />
          <text
            x="60"
            y="77"
            textAnchor="middle"
            fill="#f6efe0"
            fontSize="11"
            fontWeight="900"
            fontFamily="IBM Plex Mono, monospace"
          >
            GOLD
          </text>
          {/* Rim base */}
          <rect x="32" y="96" width="56" height="8" rx="4" fill="#adb5bd" stroke="#18101c" strokeWidth="3.5" />
        </svg>
      );
  }
}
