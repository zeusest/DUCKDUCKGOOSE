import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Lock,
  X,
} from 'lucide-react';
import { LOCATIONS } from '../data/gameWorld';
import type { LocationId } from '../types/game';
import { DeLaveagaIcon, LocationCartoonIcon } from './CartoonIcons';

type PanelId = 'west' | 'midtown' | 'east';

const PANEL_ORDER: PanelId[] = ['west', 'midtown', 'east'];

const PANEL_LABELS: Record<PanelId, string> = {
  west: 'West Side',
  midtown: 'Midtown',
  east: 'East Side',
};

interface SantaCruzMapViewProps {
  onBack: () => void;
  unlockedLocations: LocationId[];
  onVisitLocation: (id: LocationId) => void;
}

/** Cute bold-outlined triangle redwood tree matching the user's screenshots */
function RedwoodTree({ className = 'w-7 h-7' }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
      <polygon
        points="18,4 5,30 31,30"
        fill="#448248"
        stroke="#18101c"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <polygon points="18,10 11,26 18,26" fill="#5da15f" />
    </svg>
  );
}

/** Green Santa Cruz street sign plaque */
function StreetSign({ label }: { label: string }) {
  return (
    <div className="inline-flex items-center px-3 py-1 rounded-md bg-[#134e2a] text-[#f6efe0] border-[2.5px] border-[#18101c] shadow-[0_3px_0_#18101c] font-body font-bold text-xs tracking-wide whitespace-nowrap">
      {label}
    </div>
  );
}

/** 3D-extruded cartoon location tile matching the user's prototype map aesthetic */
function MapStopTile({
  id,
  label,
  tileBg,
  unlocked,
  showAll,
  badgeCount,
  onClick,
}: {
  id: LocationId;
  label: string;
  tileBg: string;
  unlocked: boolean;
  showAll: boolean;
  badgeCount?: number;
  onClick: () => void;
}) {
  const isGhost = !unlocked && showAll;

  return (
    <button
      onClick={onClick}
      className="group relative flex flex-col items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#18101c] cursor-pointer"
    >
      <div className="relative">
        <div
          className={`w-[86px] h-[86px] sm:w-[96px] sm:h-[96px] rounded-[22px] border-[3.5px] border-[#18101c] shadow-[0_7px_0_#18101c] flex items-center justify-center p-2 transition-transform duration-150 group-hover:-translate-y-1 group-active:translate-y-1 group-active:shadow-[0_3px_0_#18101c] ${
            isGhost ? 'opacity-70 saturate-50 border-dashed' : ''
          }`}
          style={{ backgroundColor: tileBg }}
        >
          <LocationCartoonIcon id={id} className="w-full h-full" />
        </div>

        {/* Red counter badge for available hotspots (only when unlocked) */}
        {unlocked && badgeCount && badgeCount > 0 ? (
          <span
            aria-label={`${badgeCount} clue spots`}
            className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-[#c92a2a] text-[#f6efe0] border-[2.5px] border-[#18101c] font-display font-extrabold text-xs flex items-center justify-center shadow-[0_2px_0_#18101c]"
          >
            {badgeCount}
          </span>
        ) : isGhost ? (
          <span
            aria-label="Locked location"
            className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-[#18101c] text-[#e9d9b4] border-2 border-[#f6efe0] flex items-center justify-center"
          >
            <Lock className="w-3.5 h-3.5" />
          </span>
        ) : null}
      </div>

      {/* Crisp rounded label plaque */}
      <span
        className={`mt-2.5 px-3 py-1 rounded-lg border-[2.5px] border-[#18101c] shadow-[0_3px_0_#18101c] font-body font-bold text-xs sm:text-[13px] whitespace-nowrap transition-colors ${
          isGhost
            ? 'bg-[#e9e2d2] text-[#4e4238]'
            : 'bg-[#fcf8ef] text-[#18101c] group-hover:bg-[#e5d4f2]'
        }`}
      >
        {label}
      </span>
    </button>
  );
}

/** Shared coastal bay footer at bottom of every panel */
function MontereyBayFooter({ label = 'MONTEREY BAY' }: { label?: string }) {
  return (
    <div className="relative w-full shrink-0 select-none pointer-events-none">
      {/* Golden sand shoreline curve */}
      <svg
        viewBox="0 0 420 120"
        className="w-full h-[96px] sm:h-[112px] block"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M-10,28 Q100,2 215,34 T430,18 L430,120 L-10,120 Z"
          fill="#ebd28b"
        />
        <path
          d="M-10,58 Q115,34 220,66 T430,44 L430,120 L-10,120 Z"
          fill="#6cb8c7"
          stroke="#18101c"
          strokeWidth="4"
        />
        {/* Crisp white ocean wave arcs */}
        <path
          d="M42,84 Q78,68 112,86"
          fill="none"
          stroke="#f6efe0"
          strokeWidth="5.5"
          strokeLinecap="round"
        />
        <path
          d="M170,96 Q216,78 260,96"
          fill="none"
          stroke="#f6efe0"
          strokeWidth="5.5"
          strokeLinecap="round"
        />
        <path
          d="M310,80 Q348,66 382,82"
          fill="none"
          stroke="#f6efe0"
          strokeWidth="5.5"
          strokeLinecap="round"
        />
      </svg>
      <div className="absolute inset-x-0 bottom-3 flex justify-center">
        <span className="font-body font-bold text-xs tracking-[0.26em] text-[#184c59] uppercase">
          {label}
        </span>
      </div>
    </div>
  );
}

/** Empty state card matching the user's West Side / East Side screenshots */
function EmptyRegionCard({ regionName }: { regionName: string }) {
  return (
    <div className="mx-auto w-full max-w-[300px] rounded-2xl bg-[#fcf8ef] border-[3px] border-[#18101c] shadow-[0_6px_0_#18101c] px-6 py-7 text-center text-[#18101c]">
      <h3 className="font-display font-extrabold text-xl leading-snug mb-2">
        Nothing on your {regionName} map yet
      </h3>
      <p className="text-sm text-[#5e5147] leading-relaxed">
        Talk to locals in Midtown to uncover spots over here.
      </p>
    </div>
  );
}

export function SantaCruzMapView({
  onBack,
  unlockedLocations,
  onVisitLocation,
}: SantaCruzMapViewProps) {
  const [activePanel, setActivePanel] = useState<PanelId>('midtown');
  const [showAll, setShowAll] = useState(false);
  const [notice, setNotice] = useState<{ title: string; body: string } | null>(null);

  const midtownScrollRef = useRef<HTMLDivElement | null>(null);
  const pointerStartRef = useRef<{ x: number; y: number } | null>(null);
  const hasAutoScrolledRef = useRef(false);

  const allLocationIds = Object.keys(LOCATIONS) as LocationId[];
  const panelIndex = PANEL_ORDER.indexOf(activePanel);

  // Start Midtown instantly scrolled at the bottom (Monterey Bay), ready to scroll north up Seabright Ave!
  useEffect(() => {
    if (activePanel !== 'midtown' || hasAutoScrolledRef.current) return;
    const el = midtownScrollRef.current;
    if (!el) return;
    el.scrollTop = el.scrollHeight;
    hasAutoScrolledRef.current = true;
  }, [activePanel]);

  const goPanel = useCallback((next: PanelId) => {
    setActivePanel(next);
    setNotice(null);
  }, []);

  const stepPanel = useCallback(
    (delta: number) => {
      const nextIdx = panelIndex + delta;
      if (nextIdx >= 0 && nextIdx < PANEL_ORDER.length) {
        goPanel(PANEL_ORDER[nextIdx]);
      }
    },
    [goPanel, panelIndex]
  );

  // Keyboard arrow support when exploring the cartoon map
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') stepPanel(-1);
      if (e.key === 'ArrowRight') stepPanel(1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [stepPanel]);

  const handleTouchStart = (e: React.TouchEvent) => {
    const t = e.touches[0];
    pointerStartRef.current = { x: t.clientX, y: t.clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!pointerStartRef.current) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - pointerStartRef.current.x;
    const dy = t.clientY - pointerStartRef.current.y;
    pointerStartRef.current = null;

    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.35) {
      // Swipe right (dx > 0) -> West Side; swipe left (dx < 0) -> East Side
      if (dx > 0) stepPanel(-1);
      else stepPanel(1);
    }
  };

  const handleStopClick = (id: LocationId) => {
    const loc = LOCATIONS[id];
    if (unlockedLocations.includes(id)) {
      onVisitLocation(id);
    } else {
      setNotice({
        title: `${loc.name} is still unvisited`,
        body: loc.unlockHint,
      });
    }
  };

  const isUnlocked = (id: LocationId) => unlockedLocations.includes(id);

  // Region membership matching how Santa Cruz feels from memory
  const eastUnlocked = isUnlocked('harbor') || isUnlocked('gaggle_lodge');
  const showEastSpots = eastUnlocked || showAll;

  return (
    <div className="w-full h-full flex flex-col px-3 sm:px-6 py-4 overflow-hidden">
      {/* Compact top bar with Desk return and Santa Cruz Map title */}
      <div className="max-w-md w-full mx-auto flex items-center gap-3 mb-3 pr-12 shrink-0">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-sm text-[#e9d9b4] hover:text-white transition-colors whitespace-nowrap"
        >
          <ArrowLeft className="w-4 h-4" />
          Desk
        </button>

        <h1 className="font-display font-extrabold text-xl sm:text-2xl text-[#f6efe0] tracking-tight truncate">
          Santa Cruz Map
        </h1>
      </div>

      {/* 3-Panel Swipeable Santa Cruz Memory Map (West Side ← Midtown → East Side) */}
      <div className="max-w-md w-full mx-auto flex-1 min-h-0 flex flex-col">
          {/* Top strip: X/Y found + Show all + region dots (matching screenshots!) */}
          <div className="flex items-center justify-between gap-2 px-1 pb-2.5 shrink-0">
            <span className="font-mono text-xs font-bold text-[#e9d9b4]">
              {unlockedLocations.length}/{allLocationIds.length} found
            </span>

            <button
              onClick={() => setShowAll((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border-2 border-[#18101c] text-xs font-bold transition-colors whitespace-nowrap ${
                showAll
                  ? 'bg-[#5b2c82] text-[#f6efe0]'
                  : 'bg-[#fcf8ef] text-[#18101c] hover:bg-[#e5d4f2]'
              }`}
            >
              {showAll ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              {showAll ? 'Hide locked' : 'Show all'}
            </button>

            <div className="flex items-center gap-1.5" role="tablist" aria-label="Map side">
              {PANEL_ORDER.map((id) => {
                const isActive = activePanel === id;
                return (
                  <button
                    key={id}
                    role="tab"
                    aria-selected={isActive}
                    aria-label={PANEL_LABELS[id]}
                    title={PANEL_LABELS[id]}
                    onClick={() => goPanel(id)}
                    className={`h-3 rounded-full border-2 border-[#18101c] transition-all ${
                      isActive
                        ? 'w-7 bg-[#5b2c82]'
                        : 'w-3 bg-[#fcf8ef] hover:bg-[#e5d4f2]'
                    }`}
                  />
                );
              })}
            </div>
          </div>

          {/* Framed Cartoon Map Window */}
          <div
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="relative flex-1 min-h-0 rounded-[24px] overflow-hidden border-[3.5px] border-[#18101c] shadow-[0_8px_0_#18101c] bg-[#d5e5be] flex flex-col"
          >
            {/* Subtle current side label badge */}
            <div className="pointer-events-none absolute top-3 left-3 z-20">
              <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-[#fcf8ef]/95 border-2 border-[#18101c] shadow-[0_2px_0_#18101c] font-mono text-[10px] font-bold uppercase tracking-wider text-[#18101c]">
                {PANEL_LABELS[activePanel]}
              </span>
            </div>

            {/* Locked-spot / landmark info popover */}
            {notice && (
              <div className="absolute top-12 inset-x-4 z-30 rounded-xl bg-[#fcf8ef] border-[3px] border-[#18101c] shadow-[0_5px_0_#18101c] px-4 py-3 text-[#18101c]">
                <button
                  onClick={() => setNotice(null)}
                  aria-label="Close note"
                  className="absolute top-2.5 right-2.5 p-1 text-[#5e5147] hover:text-[#18101c]"
                >
                  <X className="w-4 h-4" />
                </button>
                <p className="font-display font-extrabold text-sm pr-6 mb-0.5">
                  {notice.title}
                </p>
                <p className="text-xs text-[#4e4238] leading-snug">{notice.body}</p>
              </div>
            )}

            {/* Sliding 3-panel track */}
            <div
              className="flex-1 min-h-0 w-[300%] flex transition-transform duration-300 ease-out"
              style={{
                transform: `translateX(-${panelIndex * (100 / 3)}%)`,
              }}
            >
              {/* PANEL 1: WEST SIDE */}
              <div className="w-1/3 h-full flex flex-col justify-between bg-[#d5e5be] relative overflow-hidden">
                {/* Scattered redwoods */}
                <RedwoodTree className="absolute top-14 left-8 w-8 h-8" />
                <RedwoodTree className="absolute top-20 right-9 w-8 h-8" />
                <RedwoodTree className="absolute top-36 left-28 w-7 h-7" />
                <RedwoodTree className="absolute top-44 right-24 w-7 h-7" />

                {/* Subtle West Cliff Drive curved coastal road */}
                <svg
                  viewBox="0 0 400 220"
                  className="absolute inset-x-0 bottom-[70px] w-full h-44 pointer-events-none opacity-80"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M-20,160 Q140,80 420,150"
                    fill="none"
                    stroke="#cbbda0"
                    strokeWidth="28"
                  />
                  <path
                    d="M-20,160 Q140,80 420,150"
                    fill="none"
                    stroke="#f6efe0"
                    strokeWidth="20"
                  />
                  <path
                    d="M-20,160 Q140,80 420,150"
                    fill="none"
                    stroke="#d9b25f"
                    strokeWidth="3.5"
                    strokeDasharray="10 10"
                  />
                </svg>

                <div className="flex-1 flex flex-col items-center justify-end pb-8 px-4 relative z-10">
                  {isUnlocked('west_cliff') || showAll ? (
                    <div className="flex flex-col items-center gap-5 w-full">
                      <StreetSign label="West Cliff Dr" />
                      <div className="flex items-end justify-center w-full gap-4">
                        <MapStopTile
                          id="west_cliff"
                          label="Lighthouse"
                          tileBg="#d7ecf2"
                          unlocked={isUnlocked('west_cliff')}
                          showAll={showAll}
                          badgeCount={LOCATIONS.west_cliff.hotspots.length}
                          onClick={() => handleStopClick('west_cliff')}
                        />
                      </div>
                    </div>
                  ) : (
                    <EmptyRegionCard regionName="West Side" />
                  )}
                </div>

                <MontereyBayFooter />
              </div>

              {/* PANEL 2: MIDTOWN (Vertical scroll: Monterey Bay bottom → Seabright Ave → DeLaveaga top!) */}
              <div
                ref={midtownScrollRef}
                className="w-1/3 h-full overflow-y-auto overflow-x-hidden bg-[#d5e5be] relative"
              >
                <div className="relative w-full min-h-[1160px] flex flex-col justify-between">
                  {/* Soft rolling hills near DeLaveaga at top */}
                  <svg
                    viewBox="0 0 400 320"
                    className="absolute top-0 inset-x-0 w-full h-80 pointer-events-none"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path d="M0,0 H400 V240 Q280,170 170,220 T0,190 Z" fill="#b7d099" />
                    <path d="M0,180 Q95,90 190,190 T400,150 V320 H0 Z" fill="#c7dca9" />
                  </svg>

                  {/* Continuous Seabright Ave dashed highway running Monterey Bay → DeLaveaga */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-[130px] bottom-[90px] w-7 bg-[#cbbda0] border-x-2 border-[#b4a688]/60 flex justify-center"
                  >
                    <div className="w-4 h-full bg-[#fcf4df] flex justify-center">
                      <div
                        className="w-1 h-full"
                        style={{
                          backgroundImage:
                            'repeating-linear-gradient(to bottom, #dfaa44 0px, #dfaa44 10px, transparent 10px, transparent 20px)',
                        }}
                      />
                    </div>
                  </div>

                  {/* Subtle diagonal side street near Day's Market */}
                  <svg
                    viewBox="0 0 400 260"
                    className="absolute bottom-[130px] inset-x-0 w-full h-64 pointer-events-none opacity-80"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path d="M210,260 L295,0" stroke="#f0e8d2" strokeWidth="14" />
                    <path d="M190,260 L100,40" stroke="#f0e8d2" strokeWidth="12" />
                  </svg>

                  {/* Cute scattered redwood trees along the corridor */}
                  <RedwoodTree className="absolute top-[250px] left-8 w-8 h-8" />
                  <RedwoodTree className="absolute top-[270px] right-10 w-8 h-8" />
                  <RedwoodTree className="absolute top-[390px] left-12 w-7 h-7" />
                  <RedwoodTree className="absolute top-[430px] right-8 w-8 h-8" />
                  <RedwoodTree className="absolute top-[590px] left-8 w-8 h-8" />
                  <RedwoodTree className="absolute top-[630px] right-12 w-7 h-7" />
                  <RedwoodTree className="absolute top-[810px] left-10 w-7 h-7" />

                  {/* TOP: DeLaveaga Golf Course crest */}
                  <div className="relative z-10 pt-10 flex flex-col items-center">
                    <button
                      onClick={() =>
                        setNotice({
                          title: 'DeLaveaga Golf Course & Pines',
                          body: 'Top of your Midtown road! Quiet oaks, deer, and views straight back down Seabright Ave to Monterey Bay.',
                        })
                      }
                      className="group flex flex-col items-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#18101c]"
                    >
                      <div className="w-[88px] h-[88px] sm:w-[96px] sm:h-[96px] rounded-[22px] bg-[#cbe0cc] border-[3.5px] border-[#18101c] shadow-[0_7px_0_#18101c] flex items-center justify-center p-2 transition-transform duration-150 group-hover:-translate-y-1">
                        <DeLaveagaIcon className="w-full h-full" />
                      </div>
                      <span className="mt-2.5 px-3 py-1 rounded-lg bg-[#fcf8ef] border-[2.5px] border-[#18101c] shadow-[0_3px_0_#18101c] font-body font-bold text-xs text-[#18101c] whitespace-nowrap">
                        DeLaveaga
                      </span>
                    </button>
                    <p className="mt-2 font-mono text-[10px] font-bold uppercase tracking-wider text-[#2f5232]">
                      ↑ North End · Redwoods
                    </p>
                  </div>

                  {/* Upper Seabright street plaque */}
                  <div className="relative z-10 flex justify-center my-4">
                    <StreetSign label="Seabright Ave" />
                  </div>

                  {/* UPPER-MID: Rio Theatre */}
                  <div className="relative z-10 flex flex-col items-center my-2">
                    {isUnlocked('rio_theatre') || showAll ? (
                      <MapStopTile
                        id="rio_theatre"
                        label="Rio Theatre"
                        tileBg="#dfe4f5"
                        unlocked={isUnlocked('rio_theatre')}
                        showAll={showAll}
                        badgeCount={LOCATIONS.rio_theatre.hotspots.length}
                        onClick={() => handleStopClick('rio_theatre')}
                      />
                    ) : (
                      <div className="px-3.5 py-1.5 rounded-lg border-2 border-dashed border-[#18101c]/40 bg-[#fcf8ef]/60 text-[11px] font-mono text-[#4e4238]">
                        Locked stop up Soquel
                      </div>
                    )}
                  </div>

                  {/* Middle Seabright street plaque */}
                  <div className="relative z-10 flex justify-center my-4">
                    <StreetSign label="Seabright Ave" />
                  </div>

                  {/* MID: Record Store (Otis) & Video Store (Rooster) side-by-side */}
                  <div className="relative z-10 flex items-start justify-between px-5 sm:px-8 my-3 gap-4">
                    <MapStopTile
                      id="record_store"
                      label="Record Store"
                      tileBg="#e6ecef"
                      unlocked={isUnlocked('record_store')}
                      showAll={showAll}
                      badgeCount={LOCATIONS.record_store.hotspots.length}
                      onClick={() => handleStopClick('record_store')}
                    />
                    <MapStopTile
                      id="video_store"
                      label="Video Store"
                      tileBg="#d7e2f7"
                      unlocked={isUnlocked('video_store')}
                      showAll={showAll}
                      badgeCount={LOCATIONS.video_store.hotspots.length}
                      onClick={() => handleStopClick('video_store')}
                    />
                  </div>

                  {/* LOWER: Day's Market (starts unlocked!) */}
                  <div className="relative z-10 flex justify-end pr-8 sm:pr-12 mt-4 mb-2">
                    <MapStopTile
                      id="days_market"
                      label="Day’s Market"
                      tileBg="#f7dad9"
                      unlocked={isUnlocked('days_market')}
                      showAll={showAll}
                      badgeCount={LOCATIONS.days_market.hotspots.length}
                      onClick={() => handleStopClick('days_market')}
                    />
                  </div>

                  {/* Lower Seabright sign near the ocean */}
                  <div className="relative z-10 flex flex-col items-center gap-1 mt-5 mb-2">
                    <StreetSign label="Seabright Ave" />
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#335a4a]">
                      Scroll up ↑ toward DeLaveaga
                    </span>
                  </div>

                  {/* BEACHFRONT: The Boardwalk (bottom left next to beach) + Train Trestles (slightly above on right!) */}
                  <div className="relative z-10 flex items-end justify-between px-4 sm:px-7 mt-2 mb-2 gap-3">
                    <div className="translate-y-2">
                      <MapStopTile
                        id="boardwalk"
                        label="The Boardwalk"
                        tileBg="#faefd4"
                        unlocked={isUnlocked('boardwalk')}
                        showAll={showAll}
                        badgeCount={LOCATIONS.boardwalk.hotspots.length}
                        onClick={() => handleStopClick('boardwalk')}
                      />
                    </div>
                    <div className="-translate-y-8">
                      <MapStopTile
                        id="train_trestles"
                        label="Train Trestles"
                        tileBg="#efe3c8"
                        unlocked={isUnlocked('train_trestles')}
                        showAll={showAll}
                        badgeCount={LOCATIONS.train_trestles.hotspots.length}
                        onClick={() => handleStopClick('train_trestles')}
                      />
                    </div>
                  </div>

                  {/* BOTTOM: Monterey Bay ocean */}
                  <MontereyBayFooter />
                </div>
              </div>

              {/* PANEL 3: EAST SIDE */}
              <div className="w-1/3 h-full flex flex-col justify-between bg-[#d5e5be] relative overflow-hidden">
                {/* Scattered redwoods */}
                <RedwoodTree className="absolute top-14 left-8 w-8 h-8" />
                <RedwoodTree className="absolute top-20 right-9 w-8 h-8" />
                <RedwoodTree className="absolute top-36 left-28 w-7 h-7" />
                <RedwoodTree className="absolute top-44 right-24 w-7 h-7" />

                <div className="flex-1 flex flex-col items-center justify-end pb-8 px-4 relative z-10">
                  {showEastSpots ? (
                    <div className="flex flex-col items-center gap-5 w-full">
                      <StreetSign label="East Cliff Dr" />
                      <div className="flex items-end justify-around w-full gap-4">
                        <MapStopTile
                          id="gaggle_lodge"
                          label="Order of the Gaggle"
                          tileBg="#f0e2f7"
                          unlocked={isUnlocked('gaggle_lodge')}
                          showAll={showAll}
                          badgeCount={LOCATIONS.gaggle_lodge.hotspots.length}
                          onClick={() => handleStopClick('gaggle_lodge')}
                        />
                        {(isUnlocked('harbor') || showAll) && (
                          <MapStopTile
                            id="harbor"
                            label="Harbor"
                            tileBg="#d7ecf2"
                            unlocked={isUnlocked('harbor')}
                            showAll={showAll}
                            badgeCount={LOCATIONS.harbor.hotspots.length}
                            onClick={() => handleStopClick('harbor')}
                          />
                        )}
                      </div>
                    </div>
                  ) : (
                    <EmptyRegionCard regionName="East Side" />
                  )}
                </div>

                <MontereyBayFooter />
              </div>
            </div>

            {/* Circular bottom-corner < / > arrows matching screenshots */}
            {panelIndex > 0 && (
              <button
                onClick={() => stepPanel(-1)}
                aria-label={`Swipe to ${PANEL_LABELS[PANEL_ORDER[panelIndex - 1]]}`}
                title={PANEL_LABELS[PANEL_ORDER[panelIndex - 1]]}
                className="absolute bottom-3 left-3 z-20 w-10 h-10 rounded-full bg-[#fcf8ef] hover:bg-[#e5d4f2] text-[#18101c] border-[2.5px] border-[#18101c] shadow-[0_3px_0_#18101c] flex items-center justify-center transition-transform active:translate-y-0.5 cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            )}
            {panelIndex < PANEL_ORDER.length - 1 && (
              <button
                onClick={() => stepPanel(1)}
                aria-label={`Swipe to ${PANEL_LABELS[PANEL_ORDER[panelIndex + 1]]}`}
                title={PANEL_LABELS[PANEL_ORDER[panelIndex + 1]]}
                className="absolute bottom-3 right-3 z-20 w-10 h-10 rounded-full bg-[#fcf8ef] hover:bg-[#e5d4f2] text-[#18101c] border-[2.5px] border-[#18101c] shadow-[0_3px_0_#18101c] flex items-center justify-center transition-transform active:translate-y-0.5 cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Quiet directional hint under frame */}
          <p className="text-center text-[11px] font-mono text-[#e9d9b4]/75 mt-2 shrink-0">
            ← West Side · Scroll Midtown ↑↓ · East Side →
          </p>
      </div>
    </div>
  );
}
