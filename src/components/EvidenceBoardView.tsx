import { useMemo, useState } from 'react';
import { ArrowLeft, BookMarked, Compass, Film, PackageOpen, Sparkles, X } from 'lucide-react';
import { ASSETS, BOARD_LETTERS, CLUES } from '../data/gameWorld';
import type { BoardLetterId, ClueId, ItemId } from '../types/game';

interface EvidenceBoardViewProps {
  onBack: () => void;
  boardLetters: BoardLetterId[];
  clues: ClueId[];
  items: ItemId[];
  onGoToInventory: () => void;
  onGoToMap: () => void;
  initialTab?: 'board' | 'clues';
}

interface BoardCardDetail {
  id: string;
  title: string;
  subtitle: string;
  body: string;
  eagleLine: string;
  opossumLine: string;
  letterBadge?: string;
  image?: string;
  action?: 'inventory' | 'map';
  actionLabel?: string;
}

/** Realistic brass/plastic pushpin head pinned right into cork */
function PushPin({ color = '#c92a2a' }: { color?: string }) {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute -top-2.5 left-1/2 -translate-x-1/2 w-5 h-5 rounded-full border-2 border-[#18101c] shadow-[0_3px_4px_rgba(0,0,0,0.45)] z-20 flex items-start justify-center pt-0.5"
      style={{ backgroundColor: color }}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-white/65 -ml-1" />
    </span>
  );
}

/** Coordinates in 1000×640 SVG space matching the responsive corkboard pin positions */
const PIN_COORDS = {
  whale: { x: 185, y: 82 },
  vhs: { x: 500, y: 82 },
  goose: { x: 815, y: 82 },
  letterW: { x: 278, y: 406 },
  clueNote: { x: 722, y: 406 },
};

const STRING_LINKS: { id: string; from: keyof typeof PIN_COORDS; to: keyof typeof PIN_COORDS; activeWhen: 'always' | 'vhs' | 'letterW' | 'harbor' }[] = [
  { id: 'whale-vhs', from: 'whale', to: 'vhs', activeWhen: 'always' },
  { id: 'vhs-goose', from: 'vhs', to: 'goose', activeWhen: 'always' },
  { id: 'whale-letterW', from: 'whale', to: 'letterW', activeWhen: 'letterW' },
  { id: 'vhs-letterW', from: 'vhs', to: 'letterW', activeWhen: 'letterW' },
  { id: 'letterW-goose', from: 'letterW', to: 'goose', activeWhen: 'letterW' },
  { id: 'vhs-note', from: 'vhs', to: 'clueNote', activeWhen: 'harbor' },
  { id: 'note-goose', from: 'clueNote', to: 'goose', activeWhen: 'harbor' },
];

export function EvidenceBoardView({
  onBack,
  boardLetters,
  clues,
  items,
  onGoToInventory,
  onGoToMap,
  initialTab = 'board',
}: EvidenceBoardViewProps) {
  const [activeTab, setActiveTab] = useState<'board' | 'clues'>(initialTab);
  const [showStrings, setShowStrings] = useState(true);
  const [selectedPin, setSelectedPin] = useState<string | null>(null);

  const hasW = boardLetters.includes('letter_w');
  const hasVhs = items.includes('lost_boys_vhs');
  const hasHarbor = clues.includes('harbor_sighting') || clues.includes('vhs_goose_note');
  const solved = clues.includes('play_title_solved');

  const letterWEntry = BOARD_LETTERS.letter_w;

  const pinDetails = useMemo<Record<string, BoardCardDetail>>(
    () => ({
      whale: {
        id: 'whale',
        title: 'Day’s Market Whale Head',
        subtitle: 'Seabright Ave · Case Photo',
        body: 'The sculpted whale head vanished off the mural overnight—clean bolts, zero damage, and a faint smudge of purple greasepaint.',
        eagleLine: 'First question on any case: who had a ladder, a handcart, and a flair for the dramatic?',
        opossumLine: 'And a whole lot of nerve touching a Santa Cruz landmark!',
        image: ASSETS.whalePhoto,
      },
      vhs: hasVhs
        ? {
            id: 'vhs',
            title: '“The Lost Boys” VHS Box',
            subtitle: 'Coastal Video · Rental Clamshell',
            body: hasW
              ? 'Popped open! Inside was a crimson note and a bold purple cutout letter “W.”'
              : 'Picked up at Coastal Video. Something is rattling inside behind the tape—open it from your Inventory to see what’s pinned inside!',
            eagleLine: hasW
              ? 'Case cracked open. Literally.'
              : 'Pop this blue clamshell open in Inventory and check what’s rattling around.',
            opossumLine: hasW
              ? 'Smart move checking behind the tape, Eagle!'
              : 'Go on, open it up! Maybe there’s a letter tucked inside.',
            action: hasW ? undefined : 'inventory',
            actionLabel: hasW ? undefined : 'Open Inventory',
          }
        : {
            id: 'vhs',
            title: 'Lead: Coastal Video',
            subtitle: 'Seabright · Unchecked Tape',
            body: 'The missing whale head makes a famous cameo in The Lost Boys. Swing by Coastal Video and check the blue VHS clamshell!',
            eagleLine: 'We need to inspect that copy of The Lost Boys down at Rooster’s shop.',
            opossumLine: 'Just remember to rewind before ye leave, Eagle.',
            action: 'map',
            actionLabel: 'Open Map',
          },
      goose: {
        id: 'goose',
        title: 'The Goose',
        subtitle: 'Dramatic Suspect · Zero Villains',
        body: 'Monocle, velvet cape, and a passion for community theater. Never hurts a soul—he just borrows town landmarks for opening night.',
        eagleLine: 'He’s leaving us letter cutouts like a theatrical scavenger hunt.',
        opossumLine: 'At least the rascal uses good stationery.',
        image: ASSETS.theGoose,
      },
      letterW: hasW
        ? {
            id: 'letterW',
            title: `Letter Cutout: “${letterWEntry.letter}”`,
            subtitle: `Found in ${letterWEntry.source}`,
            body: letterWEntry.note,
            eagleLine: letterWEntry.eagleLine,
            opossumLine: letterWEntry.opossumLine,
            letterBadge: letterWEntry.letter,
          }
        : {
            id: 'letterW',
            title: 'Missing Letter Slot',
            subtitle: 'Hidden Inside Coastal Video',
            body: 'There’s an empty brass pushpin waiting for a letter from The Lost Boys VHS case. Visit the Video Store and pop the case open!',
            eagleLine: 'Check the blue clamshell at Coastal Video—my gut says there’s a clue tucked inside.',
            opossumLine: 'And a bare corkboard just begs for a shiny new pin.',
            action: hasVhs ? 'inventory' : 'map',
            actionLabel: hasVhs ? 'Open Inventory' : 'Visit Video Store',
          },
      clueNote: {
        id: 'clueNote',
        title: hasHarbor ? 'Crimson Harbor Note' : 'Open Lead Slot',
        subtitle: hasHarbor ? 'From The Lost Boys VHS' : 'Awaiting Next Discovery',
        body: hasHarbor
          ? '“Meet the salt-air walrus at the Harbor before dusk. Tell him Act I needs its foghorn. — G.”'
          : 'Keep interviewing locals around Santa Cruz to uncover more notes and string them straight to The Goose.',
        eagleLine: hasHarbor
          ? 'Looks like our feathered impresario is staging Act I down by the docks.'
          : 'Good detective work takes patience and a strong pot of parish coffee.',
        opossumLine: hasHarbor
          ? 'Captain Salty’s going to squawk loud enough to wake the sea lions!'
          : 'Every loose thread leads somewhere eventually.',
        action: hasHarbor ? 'map' : undefined,
        actionLabel: hasHarbor ? 'Open Map' : undefined,
      },
    }),
    [hasHarbor, hasVhs, hasW, letterWEntry]
  );

  const activeDetail = selectedPin ? pinDetails[selectedPin] : null;

  const isLinkVisible = (when: 'always' | 'vhs' | 'letterW' | 'harbor') => {
    if (when === 'always') return true;
    if (when === 'vhs') return hasVhs;
    if (when === 'letterW') return hasW;
    if (when === 'harbor') return hasHarbor;
    return false;
  };

  /** Quadratic curve giving each piece of red yarn a gentle natural sag */
  const buildStringPath = (from: keyof typeof PIN_COORDS, to: keyof typeof PIN_COORDS) => {
    const a = PIN_COORDS[from];
    const b = PIN_COORDS[to];
    const mx = (a.x + b.x) / 2;
    const my = (a.y + b.y) / 2 + 26;
    return `M ${a.x} ${a.y} Q ${mx} ${my} ${b.x} ${b.y}`;
  };

  return (
    <div className="w-full h-full overflow-y-auto px-3 sm:px-6 py-4">
      <div className="max-w-5xl mx-auto flex flex-col gap-4 pb-8">
        {/* Clean top bar (clears floating mute button on right) */}
        <div className="flex flex-wrap items-center justify-between gap-3 pr-12">
          <div className="flex items-center gap-4">
            <button
              onClick={onBack}
              className="inline-flex items-center gap-1.5 text-sm text-[#e9d9b4] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Desk
            </button>
            <div>
              <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#f6efe0] leading-tight">
                Evidence Board
              </h1>
              <p className="text-xs text-[#d9b875] tabular-nums">
                {clues.length} of {Object.keys(CLUES).length} clues logged
                <span aria-hidden="true" className="mx-1.5">·</span>
                {boardLetters.length} {boardLetters.length === 1 ? 'letter' : 'letters'} collected
              </p>
            </div>
          </div>

          {activeTab === 'board' && (
            <button
              onClick={() => setShowStrings((s) => !s)}
              className={`px-3.5 py-2 rounded-lg border-2 border-[#18101c] text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                showStrings
                  ? 'bg-[#b91c1c] text-[#f6efe0] shadow-[3px_3px_0px_#18101c]'
                  : 'bg-[#f6efe0] text-[#18101c] shadow-[3px_3px_0px_#5b2c82]'
              }`}
            >
              {showStrings ? 'Red String: On' : 'Red String: Off'}
            </button>
          )}
        </div>

        {/* Clean 2-tab switcher combining Corkboard & Case Notes (Clues) */}
        <div
          role="tablist"
          aria-label="Evidence Board sections"
          className="inline-flex self-start rounded-xl bg-[#241914] p-1 border-2 border-[#18101c] shadow-[3px_3px_0px_rgba(0,0,0,0.45)] gap-1"
        >
          <button
            role="tab"
            aria-selected={activeTab === 'board'}
            onClick={() => setActiveTab('board')}
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-display font-bold transition-colors cursor-pointer whitespace-nowrap ${
              activeTab === 'board'
                ? 'bg-[#f6efe0] text-[#18101c] shadow-[2px_2px_0px_#5b2c82]'
                : 'text-[#e9d9b4]/80 hover:text-[#f6efe0]'
            }`}
          >
            Corkboard ({boardLetters.length} {boardLetters.length === 1 ? 'Letter' : 'Letters'})
          </button>
          <button
            role="tab"
            aria-selected={activeTab === 'clues'}
            onClick={() => setActiveTab('clues')}
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-display font-bold transition-colors cursor-pointer whitespace-nowrap ${
              activeTab === 'clues'
                ? 'bg-[#f6efe0] text-[#18101c] shadow-[2px_2px_0px_#5b2c82]'
                : 'text-[#e9d9b4]/80 hover:text-[#f6efe0]'
            }`}
          >
            Clues & Field Notes ({clues.length})
          </button>
        </div>

        {activeTab === 'board' ? (
        <>
        {/* Wooden-framed Corkboard Surface */}
        <div className="relative rounded-2xl p-3 sm:p-4 bg-[#4a2e19] border-[4px] border-[#18101c] shadow-[0_14px_34px_rgba(0,0,0,0.65)]">
          {/* Inner brass corner tacks */}
          <span aria-hidden="true" className="absolute top-2 left-2 w-2.5 h-2.5 rounded-full bg-[#d9b875] border border-[#18101c]" />
          <span aria-hidden="true" className="absolute top-2 right-2 w-2.5 h-2.5 rounded-full bg-[#d9b875] border border-[#18101c]" />
          <span aria-hidden="true" className="absolute bottom-2 left-2 w-2.5 h-2.5 rounded-full bg-[#d9b875] border border-[#18101c]" />
          <span aria-hidden="true" className="absolute bottom-2 right-2 w-2.5 h-2.5 rounded-full bg-[#d9b875] border border-[#18101c]" />

          {/* Tactile Cork Surface */}
          <div
            className="relative w-full min-h-[540px] sm:min-h-[600px] rounded-lg border-2 border-[#2a170a] overflow-hidden"
            style={{
              backgroundColor: '#b9834e',
              backgroundImage:
                'radial-gradient(rgba(78,42,14,0.28) 1px, transparent 0), radial-gradient(rgba(235,198,142,0.22) 1px, transparent 0), radial-gradient(ellipse at 50% 45%, #cb955d 0%, #ad7641 72%, #8e5d2f 100%)',
              backgroundSize: '18px 18px, 27px 27px, 100% 100%',
              backgroundPosition: '0 0, 9px 11px, 0 0',
            }}
          >
            {/* Dynamic SVG Red String Web connecting the pins (desktop & tablet proportions) */}
            {showStrings && (
              <svg
                viewBox="0 0 1000 640"
                preserveAspectRatio="none"
                className="pointer-events-none hidden sm:block absolute inset-0 w-full h-full z-10"
                aria-hidden="true"
              >
                {STRING_LINKS.filter((l) => isLinkVisible(l.activeWhen)).map((link) => {
                  const isHighlighted =
                    selectedPin === link.from || selectedPin === link.to;
                  const pathD = buildStringPath(link.from, link.to);
                  return (
                    <g key={link.id}>
                      {/* Soft cork shadow under yarn */}
                      <path
                        d={pathD}
                        fill="none"
                        stroke="rgba(42,14,8,0.42)"
                        strokeWidth={isHighlighted ? 6 : 4.5}
                        strokeLinecap="round"
                        transform="translate(2, 6)"
                      />
                      {/* Red yarn thread */}
                      <path
                        d={pathD}
                        fill="none"
                        stroke={isHighlighted ? '#ef4444' : '#c92a2a'}
                        strokeWidth={isHighlighted ? 5.5 : 4}
                        strokeLinecap="round"
                        strokeDasharray={link.activeWhen === 'always' ? undefined : '0'}
                      />
                    </g>
                  );
                })}
              </svg>
            )}

            {/* Pinned Items Layout */}
            <div className="relative z-20 p-5 sm:p-8 flex flex-col justify-between gap-8 min-h-[540px] sm:min-h-[600px]">
              {/* TOP ROW: Whale Photo · The Lost Boys VHS · The Goose */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 items-start justify-items-center">
                {/* 1. Missing Whale Polaroid */}
                <button
                  onClick={() => setSelectedPin('whale')}
                  className={`relative w-full max-w-[205px] bg-[#fcf8ef] p-2.5 pb-4 border-2 border-[#18101c] shadow-[4px_6px_12px_rgba(32,16,6,0.45)] -rotate-2 hover:rotate-0 hover:scale-[1.03] transition-transform cursor-pointer text-left ${
                    selectedPin === 'whale' ? 'ring-3 ring-[#5b2c82]' : ''
                  }`}
                >
                  <PushPin color="#c92a2a" />
                  <div className="w-full aspect-[4/3] bg-[#213340] overflow-hidden border border-[#18101c]/30 mb-2">
                    <img
                      src={ASSETS.whalePhoto}
                      alt="Day's Market whale head"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="font-display font-bold text-sm text-[#18101c] text-center leading-tight">
                    Missing Whale Head
                  </p>
                  <p className="text-[11px] text-[#5e5147] text-center">
                    Day’s Market
                  </p>
                </button>

                {/* 2. The Lost Boys VHS Case Lead */}
                <button
                  onClick={() => setSelectedPin('vhs')}
                  className={`relative w-full max-w-[215px] p-4 pt-5 border-2 border-[#18101c] shadow-[4px_6px_12px_rgba(32,16,6,0.45)] rotate-1 hover:rotate-0 hover:scale-[1.03] transition-transform cursor-pointer text-left ${
                    hasVhs
                      ? 'bg-[#e5d4f2] text-[#18101c]'
                      : 'bg-[#f6efe0]/95 text-[#18101c] border-dashed'
                  } ${selectedPin === 'vhs' ? 'ring-3 ring-[#5b2c82]' : ''}`}
                >
                  <PushPin color="#254a8a" />
                  <div className="flex items-center justify-center w-11 h-11 rounded-lg bg-[#254a8a] text-[#f6efe0] border-2 border-[#18101c] mx-auto mb-2.5">
                    <Film className="w-6 h-6" />
                  </div>
                  <p className="font-display font-extrabold text-sm text-center leading-tight">
                    The Lost Boys VHS
                  </p>
                  <p className="text-[11px] text-[#4e4238] text-center mt-1 leading-snug">
                    {hasW
                      ? 'Opened — Letter “W” found!'
                      : hasVhs
                        ? 'In satchel — tap to inspect'
                        : 'Check Coastal Video'}
                  </p>
                </button>

                {/* 3. The Goose Polaroid */}
                <button
                  onClick={() => setSelectedPin('goose')}
                  className={`relative w-full max-w-[205px] bg-[#fcf8ef] p-2.5 pb-4 border-2 border-[#18101c] shadow-[4px_6px_12px_rgba(32,16,6,0.45)] rotate-2 hover:rotate-0 hover:scale-[1.03] transition-transform cursor-pointer text-left ${
                    selectedPin === 'goose' ? 'ring-3 ring-[#5b2c82]' : ''
                  }`}
                >
                  <PushPin color="#5b2c82" />
                  <div className="w-full aspect-[4/3] bg-black overflow-hidden border border-[#18101c]/30 mb-2">
                    <img
                      src={ASSETS.theGoose}
                      alt="The Goose suspect"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <p className="font-display font-bold text-sm text-[#18101c] text-center leading-tight">
                    The Goose
                  </p>
                  <p className="text-[11px] text-[#5e5147] text-center">
                    Suspect (Theatrical)
                  </p>
                </button>
              </div>

              {/* BOTTOM ROW: Collected Letters ("W"!) + Crimson Harbor Note */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 items-start justify-items-center max-w-3xl w-full mx-auto">
                {/* 4. Collected Letters Card — Spotlight on the purple cutout "W"! */}
                <div className="relative w-full max-w-[300px] bg-[#fcf8ef] border-2 border-[#18101c] shadow-[5px_8px_16px_rgba(32,16,6,0.5)] p-5 pt-6 -rotate-1">
                  <PushPin color="#c92a2a" />
                  <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#5b2c82] text-center font-bold mb-3">
                    Collected Letters
                  </p>

                  <div className="flex items-center justify-center gap-3">
                    <button
                      onClick={() => setSelectedPin('letterW')}
                      aria-label={hasW ? 'Inspect collected letter W' : 'Empty letter slot'}
                      className={`w-20 h-24 rounded-md border-[3px] flex flex-col items-center justify-center transition-transform cursor-pointer ${
                        hasW
                          ? 'bg-[#5b2c82] text-[#f6efe0] border-[#18101c] shadow-[4px_5px_0px_#18101c] -rotate-3 hover:rotate-0 hover:scale-105'
                          : 'bg-[#e9dfc8]/70 text-[#7d6d5c] border-dashed border-[#7d6d5c] hover:bg-[#e9dfc8]'
                      }`}
                    >
                      <span className="font-display font-extrabold text-5xl leading-none">
                        {hasW ? 'W' : '?'}
                      </span>
                    </button>

                    {/* Future letter placeholders showing the growing mystery strip */}
                    {[1, 2].map((slot) => (
                      <div
                        key={slot}
                        aria-hidden="true"
                        className="w-12 h-16 rounded-md border-2 border-dashed border-[#9a8b78]/70 bg-[#efe6d2]/60 flex items-center justify-center text-[#9a8b78] font-display font-bold text-xl"
                      >
                        ?
                      </div>
                    ))}
                  </div>

                  <p className="text-xs text-[#4e4238] text-center mt-3 leading-snug">
                    {hasW
                      ? 'From The Lost Boys VHS case — click “W” for details.'
                      : 'Open The Lost Boys VHS case to pin your first letter.'}
                  </p>
                </div>

                {/* 5. Pinned Crimson Note / Open Lead Card */}
                <button
                  onClick={() => setSelectedPin('clueNote')}
                  className={`relative w-full max-w-[260px] p-5 pt-6 border-2 border-[#18101c] shadow-[4px_7px_14px_rgba(32,16,6,0.45)] rotate-2 hover:rotate-0 hover:scale-[1.03] transition-transform cursor-pointer text-left ${
                    hasHarbor
                      ? 'bg-[#f4dfe3] text-[#18101c]'
                      : 'bg-[#f7edd2]/92 text-[#3a3028] border-dashed'
                  } ${selectedPin === 'clueNote' ? 'ring-3 ring-[#5b2c82]' : ''}`}
                >
                  <PushPin color={hasHarbor ? '#8f222c' : '#b58838'} />
                  <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#8f222c] font-bold mb-1.5">
                    {hasHarbor ? 'Crimson Note' : 'Pinned Lead'}
                  </p>
                  <p className="font-display font-bold text-base leading-snug mb-1">
                    {hasHarbor ? 'Act I at the Harbor' : 'More Clues Ahead'}
                  </p>
                  <p className="text-xs leading-relaxed text-[#4e4238]">
                    {hasHarbor
                      ? '“Meet the salt-air walrus before dusk. Act I needs its foghorn.”'
                      : 'Talk to neighbors in Seabright and inspect scenes to pin more leads here.'}
                  </p>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-[#e9d9b4]/85">
          <span>
            Tap any pinned photo, tape, or letter on the corkboard to inspect it full screen.
          </span>
          <button
            onClick={() => setActiveTab('clues')}
            className="underline underline-offset-4 text-[#d9b875] hover:text-white font-semibold cursor-pointer"
          >
            Read all {clues.length} logged clues
          </button>
        </div>
        </>
        ) : (
          <section className="manila-surface text-[#2b2013] rounded-xl border-[3px] border-[#18101c] shadow-[0_20px_50px_rgba(0,0,0,0.6)] p-5 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#2b2013]/20 pb-5 mb-6">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#6e501f] mb-1">
                  St. Brendan’s Parish · Case File
                </p>
                <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#1e1916]">
                  Clues & Field Notes
                </h2>
              </div>
              <div className="font-mono text-xs text-[#6e501f] tabular-nums">
                {clues.length} of {Object.keys(CLUES).length} clues logged
              </div>
            </div>

            {/* Mystery thread anchor: The Goose's play title */}
            <div className="mb-7 rounded-lg bg-[#23192c] text-[#f6efe0] p-5 border border-[#5b2c82]">
              <div className="flex items-start gap-4">
                <img
                  src={ASSETS.theGoose}
                  alt="The Goose"
                  referrerPolicy="no-referrer"
                  className="w-14 h-14 rounded-lg object-cover object-top border border-[#9d7ec1]/60 shrink-0 bg-black"
                />
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#d2bde8] mb-1">
                    Open Question · Tonight’s Production
                  </p>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#f6efe0]">
                    {solved
                      ? '“The Phantom of Seabright: A Whale of a Tale”'
                      : 'What is The Goose calling his midnight play?'}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-[#e9d9b4]/80 leading-relaxed">
                    {solved
                      ? 'Case closed — with applause! The Day’s Market whale head will be washed, polished, and bolted right back above Seabright Ave Sunday morning.'
                      : 'Follow the trail from Day’s Market to Coastal Video, Santa Cruz Harbor, and the Rio Theatre to uncover opening night.'}
                  </p>
                </div>
              </div>
            </div>

            {/* Clue entries */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {clues.map((clueId, idx) => {
                const clue = CLUES[clueId];
                return (
                  <div
                    key={clueId}
                    className="paper-surface rounded-md border border-[#c8b691] p-4 shadow-xs"
                  >
                    <div className="flex items-center justify-between text-[11px] font-mono text-[#6e501f] mb-1.5">
                      <span>
                        {String(idx + 1).padStart(2, '0')}. {clue.tag}
                      </span>
                      <BookMarked className="w-3.5 h-3.5 text-[#5b2c82]" />
                    </div>
                    <h4 className="font-display font-bold text-lg text-[#1e1916] leading-snug mb-1">
                      {clue.title}
                    </h4>
                    <p className="text-xs leading-relaxed text-[#3a3028] mb-2.5">
                      {clue.summary}
                    </p>
                    <p className="font-mono text-[11px] text-[#5b2c82]">
                      Source: {clue.source}
                    </p>
                  </div>
                );
              })}
            </div>

            {clues.length < 3 && (
              <div className="mt-6 pt-5 border-t border-[#2b2013]/15 flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs sm:text-sm text-[#4e3b24] inline-flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#5b2c82]" />
                  Tip: Inspect the empty whale mural at Day’s Market for your first big lead.
                </p>
                <button
                  onClick={onGoToMap}
                  className="px-4 py-2 rounded-lg bg-[#5b2c82] hover:bg-[#6d389a] text-[#f6efe0] text-xs font-semibold transition-colors cursor-pointer"
                >
                  Open Santa Cruz Map
                </button>
              </div>
            )}
          </section>
        )}
      </div>

      {/* Full-screen mobile detail overlay (centered roomy modal on larger screens) */}
      {activeDetail && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="evidence-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#120b08]/85 backdrop-blur-xs sm:p-6"
          onClick={() => setSelectedPin(null)}
        >
          <div
            className="paper-surface text-[#18101c] w-full h-full sm:h-auto sm:max-h-[90vh] sm:max-w-xl sm:rounded-2xl sm:border-[3px] border-[#18101c] sm:shadow-[8px_8px_0px_#5b2c82] flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top sticky bar */}
            <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-3.5 bg-[#f2e8d2] border-b-2 border-[#18101c]/20 shrink-0">
              <button
                onClick={() => setSelectedPin(null)}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#5b2c82] hover:text-[#18101c] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                Evidence Board
              </button>
              <button
                onClick={() => setSelectedPin(null)}
                aria-label="Close evidence detail"
                className="p-2 rounded-lg bg-[#18101c]/10 hover:bg-[#18101c]/20 text-[#18101c] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable body */}
            <div className="flex-1 overflow-y-auto px-5 sm:px-7 py-6 flex flex-col gap-5">
              {/* Hero visual: Letter cutout, Photo, or VHS badge */}
              {activeDetail.letterBadge ? (
                <div className="flex justify-center py-2">
                  <div className="w-28 h-36 rounded-xl bg-[#5b2c82] text-[#f6efe0] border-[4px] border-[#18101c] shadow-[6px_7px_0px_#18101c] flex items-center justify-center font-display font-extrabold text-7xl -rotate-3">
                    {activeDetail.letterBadge}
                  </div>
                </div>
              ) : activeDetail.image ? (
                <div className="bg-[#fcf8ef] p-3 pb-4 rounded-md border-2 border-[#18101c] shadow-[4px_6px_14px_rgba(32,16,6,0.28)] max-w-sm w-full mx-auto -rotate-1">
                  <div className="w-full aspect-[4/3] bg-black overflow-hidden border border-[#18101c]/25 rounded-xs">
                    <img
                      src={activeDetail.image}
                      alt={activeDetail.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>
              ) : activeDetail.id === 'vhs' ? (
                <div className="flex justify-center py-2">
                  <div className="w-24 h-24 rounded-2xl bg-[#254a8a] text-[#f6efe0] border-[3px] border-[#18101c] shadow-[5px_6px_0px_#18101c] flex items-center justify-center">
                    <Film className="w-12 h-12" />
                  </div>
                </div>
              ) : null}

              {/* Title & Body */}
              <div className="space-y-2 text-center sm:text-left">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#5b2c82] font-bold">
                  {activeDetail.subtitle}
                </p>
                <h2
                  id="evidence-modal-title"
                  className="font-display font-extrabold text-2xl sm:text-3xl text-[#18101c] leading-tight"
                >
                  {activeDetail.title}
                </h2>
                <p className="text-base text-[#2d241e] leading-relaxed pt-1">
                  {activeDetail.body}
                </p>
              </div>

              {/* Father Eagle & Father O'Possum thoughts */}
              <div className="grid grid-cols-1 gap-3 pt-2">
                <div className="flex items-start gap-3 rounded-xl bg-[#fcf8ef]/90 border-2 border-[#18101c]/20 p-3.5">
                  <img
                    src={ASSETS.fatherEagle}
                    alt="Father Eagle"
                    referrerPolicy="no-referrer"
                    className="w-10 h-10 rounded-full object-cover object-top border-2 border-[#5b2c82] shrink-0 bg-black"
                  />
                  <div className="min-w-0">
                    <p className="font-display font-bold text-xs text-[#5b2c82]">
                      Father Eagle
                    </p>
                    <p className="text-sm text-[#241c17] leading-snug">
                      “{activeDetail.eagleLine}”
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 rounded-xl bg-[#fcf8ef]/90 border-2 border-[#18101c]/20 p-3.5">
                  <img
                    src={ASSETS.fatherOpossum}
                    alt="Father O'Possum"
                    referrerPolicy="no-referrer"
                    className="w-10 h-10 rounded-full object-cover object-top border-2 border-[#b58838] shrink-0 bg-black"
                  />
                  <div className="min-w-0">
                    <p className="font-display font-bold text-xs text-[#8a5d1c]">
                      Father O’Possum
                    </p>
                    <p className="text-sm text-[#241c17] leading-snug">
                      “{activeDetail.opossumLine}”
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom thumb-friendly action bar */}
            <div className="px-5 sm:px-7 py-4 bg-[#f2e8d2] border-t-2 border-[#18101c]/20 flex flex-col sm:flex-row gap-2.5 shrink-0">
              {activeDetail.action && activeDetail.actionLabel && (
                <button
                  onClick={() => {
                    const target = activeDetail.action;
                    setSelectedPin(null);
                    if (target === 'inventory') onGoToInventory();
                    else onGoToMap();
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#5b2c82] hover:bg-[#6d389a] text-[#f6efe0] border-2 border-[#18101c] shadow-[3px_3px_0px_#18101c] text-sm font-bold transition-colors cursor-pointer"
                >
                  {activeDetail.action === 'inventory' ? (
                    <PackageOpen className="w-4 h-4" />
                  ) : (
                    <Compass className="w-4 h-4" />
                  )}
                  {activeDetail.actionLabel}
                </button>
              )}
              <button
                onClick={() => setSelectedPin(null)}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#fcf8ef] hover:bg-[#e9dfc8] text-[#18101c] border-2 border-[#18101c] shadow-[3px_3px_0px_#18101c] text-sm font-bold transition-colors cursor-pointer"
              >
                Back to Board
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
