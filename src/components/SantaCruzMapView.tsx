import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Eye,
  EyeOff,
  Lock,
  X,
} from 'lucide-react';
import { LOCATIONS } from '../data/gameWorld';
import type { LocationId } from '../types/game';
import { LocationCartoonIcon } from './CartoonIcons';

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
  compact = false,
  forceDisabled = false,
  onClick,
}: {
  id: LocationId;
  label: string;
  tileBg: string;
  unlocked: boolean;
  showAll: boolean;
  badgeCount?: number;
  compact?: boolean;
  forceDisabled?: boolean;
  onClick: () => void;
}) {
  const isLockedVisual = forceDisabled || (!unlocked && showAll);

  return (
    <button
      onClick={onClick}
      aria-disabled={forceDisabled || undefined}
      className={`group relative flex flex-col items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#18101c] ${
        forceDisabled ? 'cursor-not-allowed' : 'cursor-pointer'
      }`}
    >
      <div className="relative">
        <div
          className={`${
            compact
              ? 'w-[74px] h-[74px] sm:w-[82px] sm:h-[82px] rounded-[18px] p-1.5 shadow-[0_5px_0_#18101c]'
              : 'w-[86px] h-[86px] sm:w-[96px] sm:h-[96px] rounded-[22px] p-2 shadow-[0_7px_0_#18101c]'
          } border-[3.5px] border-[#18101c] flex items-center justify-center transition-transform duration-150 ${
            forceDisabled
              ? 'grayscale opacity-55 border-dashed'
              : isLockedVisual
                ? 'opacity-70 saturate-50 border-dashed group-hover:-translate-y-1'
                : 'group-hover:-translate-y-1 group-active:translate-y-1 group-active:shadow-[0_3px_0_#18101c]'
          }`}
          style={{ backgroundColor: forceDisabled ? '#cfd4d8' : tileBg }}
        >
          <LocationCartoonIcon id={id} className="w-full h-full" />
        </div>

        {/* Red counter badge for available hotspots (only when unlocked & enabled) */}
        {!forceDisabled && unlocked && badgeCount && badgeCount > 0 ? (
          <span
            aria-label={`${badgeCount} clue spots`}
            className="absolute -top-2 -right-2 w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#c92a2a] text-[#f6efe0] border-[2.5px] border-[#18101c] font-display font-extrabold text-[11px] sm:text-xs flex items-center justify-center shadow-[0_2px_0_#18101c]"
          >
            {badgeCount}
          </span>
        ) : isLockedVisual ? (
          <span
            aria-label={forceDisabled ? 'Unavailable for now' : 'Locked location'}
            className="absolute -top-2 -right-2 w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#3a3f45] text-[#f1f3f5] border-2 border-[#f6efe0] flex items-center justify-center shadow-[0_2px_0_#18101c]"
          >
            <Lock className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
          </span>
        ) : null}
      </div>

      {/* Crisp rounded label plaque */}
      <span
        className={`mt-2 ${
          compact ? 'px-2 py-0.5 text-[11px]' : 'px-3 py-1 text-xs sm:text-[13px]'
        } rounded-lg border-[2.5px] border-[#18101c] shadow-[0_3px_0_#18101c] font-body font-bold whitespace-nowrap transition-colors ${
          forceDisabled
            ? 'bg-[#d9dce0] text-[#555b62]'
            : isLockedVisual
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
      {/* Golden sand shoreline curve raised to meet waterfront icons */}
      <svg
        viewBox="0 0 420 140"
        className="w-full h-[132px] sm:h-[146px] block"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M-10,20 Q105,-2 220,24 T430,10 L430,140 L-10,140 Z"
          fill="#ebd28b"
        />
        <path
          d="M-10,48 Q115,24 225,52 T430,32 L430,140 L-10,140 Z"
          fill="#6cb8c7"
          stroke="#18101c"
          strokeWidth="4"
        />
        {/* Crisp white ocean wave arcs */}
        <path
          d="M42,88 Q78,72 112,90"
          fill="none"
          stroke="#f6efe0"
          strokeWidth="5.5"
          strokeLinecap="round"
        />
        <path
          d="M170,100 Q216,82 260,100"
          fill="none"
          stroke="#f6efe0"
          strokeWidth="5.5"
          strokeLinecap="round"
        />
        <path
          d="M310,84 Q348,70 382,86"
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

export function SantaCruzMapView({
  onBack,
  unlockedLocations,
  onVisitLocation,
}: SantaCruzMapViewProps) {
  const [activePanel, setActivePanel] = useState<PanelId>('midtown');
  const [showAll, setShowAll] = useState(false);
  const [canScrollUp, setCanScrollUp] = useState(true);
  const [eastCanScrollUp, setEastCanScrollUp] = useState(true);
  const [notice, setNotice] = useState<{ title: string; body: string } | null>(null);

  const midtownScrollRef = useRef<HTMLDivElement | null>(null);
  const eastScrollRef = useRef<HTMLDivElement | null>(null);
  const pointerStartRef = useRef<{ x: number; y: number } | null>(null);
  const hasAutoScrolledRef = useRef(false);
  const hasEastAutoScrolledRef = useRef(false);

  const allLocationIds = Object.keys(LOCATIONS) as LocationId[];
  const panelIndex = PANEL_ORDER.indexOf(activePanel);

  // Start Midtown instantly scrolled at the bottom (Monterey Bay), ready to scroll north up Seabright Ave!
  useEffect(() => {
    if (activePanel !== 'midtown' || hasAutoScrolledRef.current) return;
    const el = midtownScrollRef.current;
    if (!el) return;
    el.scrollTop = el.scrollHeight;
    setCanScrollUp(el.scrollTop > 40);
    hasAutoScrolledRef.current = true;
  }, [activePanel]);

  // Start East Side instantly scrolled at the bottom (Harbor & Lighthouse), ready to scroll up to Order of the Gaggle!
  useEffect(() => {
    if (activePanel !== 'east' || hasEastAutoScrolledRef.current) return;
    const el = eastScrollRef.current;
    if (!el) return;
    el.scrollTop = el.scrollHeight;
    setEastCanScrollUp(el.scrollTop > 40);
    hasEastAutoScrolledRef.current = true;
  }, [activePanel]);

  const handleMidtownScroll = useCallback(() => {
    const el = midtownScrollRef.current;
    if (!el) return;
    setCanScrollUp(el.scrollTop > 40);
  }, []);

  const handleEastScroll = useCallback(() => {
    const el = eastScrollRef.current;
    if (!el) return;
    setEastCanScrollUp(el.scrollTop > 40);
  }, []);

  const scrollActivePanelUp = useCallback(() => {
    const el =
      activePanel === 'east' ? eastScrollRef.current : midtownScrollRef.current;
    if (!el) return;
    el.scrollTo({
      top: Math.max(0, el.scrollTop - 420),
      behavior: 'smooth',
    });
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
    // Lighthouse is intentionally greyed out and inaccessible for now
    if (id === 'west_cliff') {
      setNotice({
        title: `${loc.name} isn’t open yet`,
        body: loc.unlockHint,
      });
      return;
    }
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

            {/* Tappable indicator showing players they can scroll up Midtown or East Side for more stops */}
            {((activePanel === 'midtown' && canScrollUp) ||
              (activePanel === 'east' && eastCanScrollUp)) &&
              !notice && (
                <button
                  onClick={scrollActivePanelUp}
                  className="absolute top-3 right-3 z-20 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#5b2c82] hover:bg-[#6d389a] text-[#f6efe0] border-2 border-[#18101c] shadow-[0_3px_0_#18101c] font-body font-bold text-[11px] whitespace-nowrap cursor-pointer transition-transform active:translate-y-0.5"
                >
                  <ChevronUp className="w-3.5 h-3.5 animate-bounce" />
                  Scroll up for more spots
                </button>
              )}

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

                <div className="flex-1 flex flex-col items-center justify-end -mb-10 sm:-mb-12 px-4 relative z-10">
                  <div className="flex flex-col items-center gap-5 w-full">
                    <StreetSign label="West Side · Mission St" />
                    <div className="flex items-end justify-around w-full gap-4">
                      <div className="-translate-y-4">
                        <MapStopTile
                          id="surf_shop"
                          label="Surf Shop"
                          tileBg="#d9f0ef"
                          unlocked={isUnlocked('surf_shop')}
                          showAll={showAll}
                          badgeCount={LOCATIONS.surf_shop.hotspots.length}
                          onClick={() => handleStopClick('surf_shop')}
                        />
                      </div>
                      <div className="translate-y-2">
                        <MapStopTile
                          id="record_store"
                          label="Record Store"
                          tileBg="#e6ecef"
                          unlocked={isUnlocked('record_store')}
                          showAll={showAll}
                          badgeCount={LOCATIONS.record_store.hotspots.length}
                          onClick={() => handleStopClick('record_store')}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <MontereyBayFooter />
              </div>

              {/* PANEL 2: MIDTOWN (Vertical scroll: Monterey Bay → Seabright → Rio Theatre → DeLaveaga Disc Golf → The Mystery Spot!) */}
              <div
                ref={midtownScrollRef}
                onScroll={handleMidtownScroll}
                className="w-1/3 h-full overflow-y-auto overflow-x-hidden bg-[#d5e5be] relative"
              >
                <div className="relative w-full min-h-[1680px] flex flex-col justify-between">
                  {/* Layered Santa Cruz Mountains & rolling hills across upper Midtown */}
                  <svg
                    viewBox="0 0 400 760"
                    className="absolute top-0 inset-x-0 w-full h-[760px] pointer-events-none"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    {/* Deep mountain backdrop around The Mystery Spot */}
                    <path d="M0,0 H400 V340 Q315,240 215,305 T0,260 Z" fill="#92b67c" />
                    {/* High mountain peaks */}
                    <polygon points="-10,235 85,78 195,235" fill="#7da36b" />
                    <polygon points="210,245 315,92 415,245" fill="#7da36b" />
                    <polygon points="80,260 205,112 330,260" fill="#89ae74" />
                    {/* Mid rolling hills around DeLaveaga Disc Golf Course */}
                    <path d="M0,330 Q105,220 220,330 T400,295 V540 H0 Z" fill="#a8c98c" />
                    <path d="M0,470 Q130,360 250,485 T400,435 V760 H0 Z" fill="#b7d49c" />
                    {/* Soft fade back into Midtown meadow */}
                    <path d="M0,620 Q120,545 235,640 T400,600 V760 H0 Z" fill="#c7dca9" />
                  </svg>

                  {/* Continuous Seabright Ave / Branciforte Dr winding road all the way up into the mountains */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-[150px] bottom-[90px] w-7 bg-[#cbbda0] border-x-2 border-[#b4a688]/60 flex justify-center"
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

                  {/* Dense redwood forest surrounding The Mystery Spot */}
                  <RedwoodTree className="absolute top-[38px] left-5 w-10 h-10" />
                  <RedwoodTree className="absolute top-[60px] left-14 w-8 h-8" />
                  <RedwoodTree className="absolute top-[42px] right-6 w-10 h-10" />
                  <RedwoodTree className="absolute top-[78px] right-16 w-8 h-8" />
                  <RedwoodTree className="absolute top-[135px] left-4 w-9 h-9" />
                  <RedwoodTree className="absolute top-[168px] left-16 w-8 h-8" />
                  <RedwoodTree className="absolute top-[148px] right-4 w-9 h-9" />
                  <RedwoodTree className="absolute top-[186px] right-14 w-8 h-8" />
                  <RedwoodTree className="absolute top-[238px] left-8 w-8 h-8" />
                  <RedwoodTree className="absolute top-[248px] right-9 w-8 h-8" />

                  {/* Rich forested hills around DeLaveaga Disc Golf Course */}
                  <RedwoodTree className="absolute top-[330px] left-6 w-9 h-9" />
                  <RedwoodTree className="absolute top-[362px] left-16 w-7 h-7" />
                  <RedwoodTree className="absolute top-[345px] right-7 w-9 h-9" />
                  <RedwoodTree className="absolute top-[385px] right-14 w-8 h-8" />
                  <RedwoodTree className="absolute top-[450px] left-9 w-8 h-8" />
                  <RedwoodTree className="absolute top-[470px] left-20 w-7 h-7" />
                  <RedwoodTree className="absolute top-[465px] right-8 w-8 h-8" />
                  <RedwoodTree className="absolute top-[520px] right-16 w-7 h-7" />

                  {/* Scattered redwood trees along Midtown corridor */}
                  <RedwoodTree className="absolute top-[670px] left-8 w-8 h-8" />
                  <RedwoodTree className="absolute top-[690px] right-10 w-8 h-8" />
                  <RedwoodTree className="absolute top-[830px] left-12 w-7 h-7" />
                  <RedwoodTree className="absolute top-[870px] right-8 w-8 h-8" />
                  <RedwoodTree className="absolute top-[1040px] left-8 w-8 h-8" />
                  <RedwoodTree className="absolute top-[1090px] right-12 w-7 h-7" />
                  <RedwoodTree className="absolute top-[1280px] left-10 w-7 h-7" />

                  {/* TOP CREST: The Mystery Spot way up in the redwood mountains */}
                  <div className="relative z-10 pt-14 flex flex-col items-center">
                    <MapStopTile
                      id="mystery_spot"
                      label="The Mystery Spot"
                      tileBg="#b4cfb0"
                      unlocked={isUnlocked('mystery_spot')}
                      showAll={showAll}
                      badgeCount={LOCATIONS.mystery_spot.hotspots.length}
                      onClick={() => handleStopClick('mystery_spot')}
                    />
                    <p className="mt-2 font-mono text-[10px] font-bold uppercase tracking-wider text-[#203d22] bg-[#d5e5be]/80 px-2 py-0.5 rounded-md">
                      ↑ Redwood Mountains
                    </p>
                  </div>

                  {/* Mountain road sign */}
                  <div className="relative z-10 flex justify-center my-6">
                    <StreetSign label="Mystery Spot Rd" />
                  </div>

                  {/* HIGH HILLS: DeLaveaga Disc Golf Course */}
                  <div className="relative z-10 flex flex-col items-center my-4">
                    <div className="-translate-x-4">
                      <MapStopTile
                        id="disc_golf_course"
                        label="Disc Golf Course"
                        tileBg="#cbe0cc"
                        unlocked={isUnlocked('disc_golf_course')}
                        showAll={showAll}
                        badgeCount={LOCATIONS.disc_golf_course.hotspots.length}
                        onClick={() => handleStopClick('disc_golf_course')}
                      />
                    </div>
                    <p className="mt-2 font-mono text-[10px] font-bold uppercase tracking-wider text-[#284a2c]">
                      DeLaveaga Park Hills
                    </p>
                  </div>

                  {/* Upper Soquel / Seabright street plaque */}
                  <div className="relative z-10 flex justify-center my-6">
                    <StreetSign label="Soquel Ave" />
                  </div>

                  {/* UPPER-MID (where DeLaveaga used to sit!): Rio Theatre with classic theater icon */}
                  <div className="relative z-10 flex flex-col items-center my-3">
                    <MapStopTile
                      id="rio_theatre"
                      label="Rio Theatre"
                      tileBg="#dfe4f5"
                      unlocked={isUnlocked('rio_theatre')}
                      showAll={showAll}
                      badgeCount={LOCATIONS.rio_theatre.hotspots.length}
                      onClick={() => handleStopClick('rio_theatre')}
                    />
                  </div>

                  {/* Middle Seabright street plaque */}
                  <div className="relative z-10 flex justify-center my-4">
                    <StreetSign label="Seabright Ave" />
                  </div>

                  {/* MID: Video Store (Rooster) */}
                  <div className="relative z-10 flex items-start justify-end pr-8 sm:pr-12 my-3">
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
                  <div className="relative z-10 flex flex-col items-center gap-1 mt-5 mb-3">
                    <StreetSign label="Seabright Ave" />
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#335a4a]">
                      Scroll up ↑ toward DeLaveaga
                    </span>
                  </div>

                  {/* WATERFRONT: Staggered coastal curve right along the raised water line */}
                  <div className="relative z-10 grid grid-cols-3 items-end justify-items-center gap-2 px-2.5 sm:px-4 mt-2 -mb-14 sm:-mb-16">
                    {/* LEFT COLUMN: Surf Bowl above The Wharf (slightly dipping into the bay) */}
                    <div className="flex flex-col items-center gap-4">
                      <div className="-translate-x-1 -translate-y-2">
                        <MapStopTile
                          id="surf_bowl"
                          label="Surf Bowl"
                          tileBg="#f5e6d3"
                          unlocked={isUnlocked('surf_bowl')}
                          showAll={showAll}
                          badgeCount={LOCATIONS.surf_bowl.hotspots.length}
                          compact
                          onClick={() => handleStopClick('surf_bowl')}
                        />
                      </div>
                      <div className="translate-y-3">
                        <MapStopTile
                          id="the_wharf"
                          label="The Wharf"
                          tileBg="#d7ecf2"
                          unlocked={isUnlocked('the_wharf')}
                          showAll={showAll}
                          badgeCount={LOCATIONS.the_wharf.hotspots.length}
                          compact
                          onClick={() => handleStopClick('the_wharf')}
                        />
                      </div>
                    </div>

                    {/* CENTER COLUMN: The Boardwalk slightly staggered above The Wharf */}
                    <div className="flex flex-col items-center justify-end -translate-y-1.5">
                      <MapStopTile
                        id="boardwalk"
                        label="The Boardwalk"
                        tileBg="#faefd4"
                        unlocked={isUnlocked('boardwalk')}
                        showAll={showAll}
                        badgeCount={LOCATIONS.boardwalk.hotspots.length}
                        compact
                        onClick={() => handleStopClick('boardwalk')}
                      />
                    </div>

                    {/* RIGHT COLUMN: Train Trestles close to seashore, staggered slightly higher */}
                    <div className="flex flex-col items-center justify-end -translate-y-5">
                      <MapStopTile
                        id="train_trestles"
                        label="Train Trestles"
                        tileBg="#efe3c8"
                        unlocked={isUnlocked('train_trestles')}
                        showAll={showAll}
                        badgeCount={LOCATIONS.train_trestles.hotspots.length}
                        compact
                        onClick={() => handleStopClick('train_trestles')}
                      />
                    </div>
                  </div>

                  {/* BOTTOM: Monterey Bay ocean */}
                  <MontereyBayFooter />
                </div>
              </div>

              {/* PANEL 3: EAST SIDE (Vertical scroll matching Midtown: Harbor & Lighthouse → Redwood Mountains → Order of the Gaggle!) */}
              <div
                ref={eastScrollRef}
                onScroll={handleEastScroll}
                className="w-1/3 h-full overflow-y-auto overflow-x-hidden bg-[#d5e5be] relative"
              >
                <div className="relative w-full min-h-[1680px] flex flex-col justify-between">
                  {/* Layered mountain backdrop matching The Mystery Spot elevation */}
                  <svg
                    viewBox="0 0 400 760"
                    className="absolute top-0 inset-x-0 w-full h-[760px] pointer-events-none"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path d="M0,0 H400 V330 Q290,235 190,305 T0,250 Z" fill="#92b67c" />
                    <polygon points="-10,240 100,82 210,240" fill="#7da36b" />
                    <polygon points="200,250 315,96 415,250" fill="#7da36b" />
                    <polygon points="90,265 215,118 340,265" fill="#89ae74" />
                    <path d="M0,340 Q120,235 245,345 T400,295 V540 H0 Z" fill="#a8c98c" />
                    <path d="M0,480 Q135,375 260,490 T400,440 V760 H0 Z" fill="#b7d49c" />
                    <path d="M0,625 Q125,548 245,642 T400,605 V760 H0 Z" fill="#c7dca9" />
                  </svg>

                  {/* Continuous dashed East Side road leading from the Harbor up to Order of the Gaggle */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-[150px] bottom-[95px] w-7 bg-[#cbbda0] border-x-2 border-[#b4a688]/60 flex justify-center"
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

                  {/* Dense redwood grove surrounding Order of the Gaggle at the mountain crest */}
                  <RedwoodTree className="absolute top-[42px] left-5 w-10 h-10" />
                  <RedwoodTree className="absolute top-[70px] left-14 w-8 h-8" />
                  <RedwoodTree className="absolute top-[48px] right-6 w-10 h-10" />
                  <RedwoodTree className="absolute top-[86px] right-16 w-8 h-8" />
                  <RedwoodTree className="absolute top-[152px] left-4 w-9 h-9" />
                  <RedwoodTree className="absolute top-[188px] left-14 w-8 h-8" />
                  <RedwoodTree className="absolute top-[160px] right-5 w-9 h-9" />
                  <RedwoodTree className="absolute top-[200px] right-14 w-8 h-8" />
                  <RedwoodTree className="absolute top-[330px] left-7 w-9 h-9" />
                  <RedwoodTree className="absolute top-[360px] right-8 w-9 h-9" />
                  <RedwoodTree className="absolute top-[540px] left-10 w-8 h-8" />
                  <RedwoodTree className="absolute top-[580px] right-10 w-8 h-8" />
                  <RedwoodTree className="absolute top-[820px] left-8 w-8 h-8" />
                  <RedwoodTree className="absolute top-[900px] right-12 w-7 h-7" />
                  <RedwoodTree className="absolute top-[1160px] left-10 w-8 h-8" />
                  <RedwoodTree className="absolute top-[1220px] right-10 w-7 h-7" />

                  {/* TOP CREST (matching The Mystery Spot elevation!): Order of the Gaggle */}
                  <div className="relative z-10 pt-14 flex flex-col items-center">
                    <MapStopTile
                      id="gaggle_lodge"
                      label="Order of the Gaggle"
                      tileBg="#f0e2f7"
                      unlocked={isUnlocked('gaggle_lodge')}
                      showAll={showAll}
                      badgeCount={LOCATIONS.gaggle_lodge.hotspots.length}
                      onClick={() => handleStopClick('gaggle_lodge')}
                    />
                    <p className="mt-2 font-mono text-[10px] font-bold uppercase tracking-wider text-[#203d22] bg-[#d5e5be]/80 px-2 py-0.5 rounded-md">
                      ↑ Hidden Up in the Redwoods
                    </p>
                  </div>

                  {/* Mid-mountain East Cliff sign */}
                  <div className="relative z-10 flex justify-center my-8">
                    <StreetSign label="Gaggle Lodge Rd" />
                  </div>

                  <div className="relative z-10 flex justify-center my-8">
                    <StreetSign label="East Cliff Dr" />
                  </div>

                  {/* Bottom ocean anchor: Lighthouse (left) & Harbor (right) resting directly on Monterey Bay */}
                  <div className="relative w-full shrink-0 mt-auto">
                    <div className="absolute bottom-[60px] sm:bottom-[68px] inset-x-0 z-10 flex items-end justify-around gap-4 px-4">
                      <div className="translate-y-3">
                        <MapStopTile
                          id="west_cliff"
                          label="Lighthouse"
                          tileBg="#cfd4d8"
                          unlocked={false}
                          showAll={true}
                          compact
                          forceDisabled
                          onClick={() => handleStopClick('west_cliff')}
                        />
                      </div>
                      <div className="-translate-y-2">
                        <MapStopTile
                          id="harbor"
                          label="Harbor"
                          tileBg="#d7ecf2"
                          unlocked={isUnlocked('harbor')}
                          showAll={showAll}
                          badgeCount={LOCATIONS.harbor.hotspots.length}
                          compact
                          onClick={() => handleStopClick('harbor')}
                        />
                      </div>
                    </div>

                    <MontereyBayFooter />
                  </div>
                </div>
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
            ← West Side · Scroll Midtown &amp; East Side ↑↓ →
          </p>
      </div>
    </div>
  );
}
