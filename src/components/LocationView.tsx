import { useEffect, useState } from 'react';
import { ArrowLeft, Compass, MapPin, Search, Sparkles } from 'lucide-react';
import { ASSETS, LOCATIONS } from '../data/gameWorld';
import type { ClueId, ItemId, LocationId, SceneHotspot } from '../types/game';
import { GaggleLodgeFlow } from './GaggleLodgeFlow';
import { NpcChatPanel } from './NpcChatPanel';
import { VideoStorePanorama } from './VideoStorePanorama';

interface LocationViewProps {
  locationId: LocationId;
  onBackToMap: () => void;
  onBackToDesk: () => void;
  knownClues: ClueId[];
  pendingShownItem: ItemId | null;
  onClearPendingItem: () => void;
  onHotspotInspect: (spot: SceneHotspot) => void;
  onTrigger: (trigger: string) => void;
  onOpenItem: (itemId: ItemId) => void;
  onOpenFinale: () => void;
}

export function LocationView({
  locationId,
  onBackToMap,
  onBackToDesk,
  knownClues,
  pendingShownItem,
  onClearPendingItem,
  onHotspotInspect,
  onTrigger,
  onOpenItem,
  onOpenFinale,
}: LocationViewProps) {
  const location = LOCATIONS[locationId];
  const [showPano, setShowPano] = useState<boolean>(locationId === 'video_store');
  const [activeBanter, setActiveBanter] = useState<{
    title: string;
    eagle: string;
    opossum: string;
  } | null>(null);

  useEffect(() => {
    setShowPano(locationId === 'video_store');
    setActiveBanter(null);
  }, [locationId]);

  const handleHotspot = (spot: SceneHotspot) => {
    setActiveBanter({
      title: spot.label,
      eagle: spot.eagleLine,
      opossum: spot.opossumLine,
    });
    onHotspotInspect(spot);
  };

  // Full-screen interactive 360° Three.js Video Store panorama
  if (locationId === 'video_store' && showPano) {
    return (
      <VideoStorePanorama
        onBackToMap={onBackToMap}
        onOpenChat={() => setShowPano(false)}
        onCollectVhs={() => onTrigger('give_vhs')}
        onOpenVhsCase={() => onOpenItem('lost_boys_vhs')}
      />
    );
  }

  // 3-step Grand Order of the Gaggle flow:
  // 1) Peephole hand check -> 2) Doorway masked goose + papier-mâché mask -> 3) Secret phrase -> Whale Head room
  if (locationId === 'gaggle_lodge') {
    return (
      <GaggleLodgeFlow
        onBackToMap={onBackToMap}
        onBackToDesk={onBackToDesk}
        onTrigger={onTrigger}
      />
    );
  }

  return (
    <div className="w-full h-full overflow-y-auto px-4 sm:px-6 py-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pr-12">
          <div className="flex items-center gap-4">
            <button
              onClick={onBackToMap}
              className="inline-flex items-center gap-1.5 text-sm text-[#e9d9b4] hover:text-white transition-colors whitespace-nowrap"
            >
              <ArrowLeft className="w-4 h-4" />
              Map
            </button>
            <button
              onClick={onBackToDesk}
              className="text-sm text-[#e9d9b4]/70 hover:text-white transition-colors whitespace-nowrap"
            >
              Desk
            </button>
            {locationId === 'video_store' && (
              <button
                onClick={() => setShowPano(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#5b2c82] hover:bg-[#6d389a] text-[#f6efe0] border border-[#e9d9b4]/35 text-xs font-bold whitespace-nowrap transition-colors"
              >
                <Compass className="w-3.5 h-3.5" />
                360° Store View
              </button>
            )}
          </div>
          <span className="font-mono text-xs text-[#d9b875] inline-flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5" />
            {location.neighborhood} · Santa Cruz, 1996
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Interactive point-and-click scene */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            <div className="relative w-full aspect-video rounded-xl overflow-hidden border-2 border-[#b58838]/45 shadow-2xl bg-[#181412]">
              {location.sceneImage ? (
                <img
                  src={location.sceneImage}
                  alt={location.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div
                  className="w-full h-full flex flex-col items-center justify-center p-8 text-center"
                  style={{
                    background: `radial-gradient(circle at 50% 35%, ${location.sceneTint}, #141010 85%)`,
                  }}
                >
                  <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#e9d9b4]/75 mb-2">
                    Santa Cruz Postcard · 1996
                  </p>
                  <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-[#f6efe0] mb-3">
                    {location.name}
                  </h2>
                  <p className="text-sm text-[#e9d9b4]/85 max-w-md leading-relaxed">
                    {location.description}
                  </p>
                </div>
              )}

              {/* Subtle gradient scrim for location title */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/80 via-black/35 to-transparent" />
              <div className="pointer-events-none absolute bottom-4 left-5 right-5">
                <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#f6efe0]">
                  {location.name}
                </h1>
                <p className="text-xs sm:text-sm text-[#e9d9b4]/90">
                  {location.tagline}
                </p>
              </div>

              {/* Clickable adventure hotspots */}
              {location.hotspots.map((spot) => (
                <button
                  key={spot.id}
                  onClick={() => handleHotspot(spot)}
                  style={{ left: `${spot.xPercent}%`, top: `${spot.yPercent}%` }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#18120e]/90 hover:bg-[#5b2c82] text-[#f6efe0] border-2 border-[#e9d9b4] shadow-xl text-xs font-semibold transition-all hover:scale-105 whitespace-nowrap"
                >
                  <Search className="w-3.5 h-3.5 text-[#d9b875]" />
                  <span>{spot.label}</span>
                </button>
              ))}
            </div>

            {/* Dual Father Eagle & Father O'Possum observation strip */}
            {activeBanter ? (
              <div className="paper-surface text-[#1e1916] rounded-xl border border-[#c8b691] p-4 space-y-2.5 shadow-lg">
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#5b2c82]">
                  Examined: {activeBanter.title}
                </p>
                <div className="flex items-start gap-2.5">
                  <img
                    src={ASSETS.fatherEagle}
                    alt="Father Eagle"
                    referrerPolicy="no-referrer"
                    className="w-9 h-9 rounded-full object-cover object-top bg-black shrink-0"
                  />
                  <p className="text-sm leading-snug">
                    <strong>Father Eagle:</strong> “{activeBanter.eagle}”
                  </p>
                </div>
                <div className="flex items-start gap-2.5">
                  <img
                    src={ASSETS.fatherOpossum}
                    alt="Father O'Possum"
                    referrerPolicy="no-referrer"
                    className="w-9 h-9 rounded-full object-cover object-top bg-black shrink-0"
                  />
                  <p className="text-sm leading-snug">
                    <strong>Father O’Possum:</strong> “{activeBanter.opossum}”
                  </p>
                </div>
              </div>
            ) : (
              <div className="rounded-xl border border-[#e9d9b4]/20 bg-[#1a1411]/85 px-4 py-3 text-xs sm:text-sm text-[#e9d9b4]/85 leading-relaxed">
                {location.description}
              </div>
            )}

            {/* Grand curtain call CTA at Rio Theatre */}
            {locationId === 'rio_theatre' && (
              <button
                onClick={onOpenFinale}
                className="inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-[#5b2c82] hover:bg-[#6d389a] text-[#f6efe0] font-display font-bold text-lg shadow-[0_12px_30px_rgba(91,44,130,0.45)] transition-colors"
              >
                <Sparkles className="w-5 h-5 text-[#e9d9b4]" />
                Step Inside & Meet The Goose
              </button>
            )}
          </div>

          {/* Right: Meet the local muppet OR atmospheric postcard note */}
          <div className="lg:col-span-5 h-full">
            {location.npcId ? (
              <NpcChatPanel
                npcId={location.npcId}
                knownClues={knownClues}
                pendingShownItem={pendingShownItem}
                onClearPendingItem={onClearPendingItem}
                onTrigger={onTrigger}
              />
            ) : (
              <div className="paper-surface text-[#1e1916] rounded-xl border border-[#c8b691] p-6 shadow-xl flex flex-col gap-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#5b2c82]">
                  Field Notes
                </p>
                <h2 className="font-display font-bold text-2xl">
                  {location.name}
                </h2>
                <p className="text-sm leading-relaxed text-[#3a3028]">
                  {location.description}
                </p>
                <div className="flex items-start gap-3 pt-3 border-t border-[#1e1916]/15">
                  <img
                    src={ASSETS.fatherOpossum}
                    alt="Father O'Possum"
                    referrerPolicy="no-referrer"
                    className="w-11 h-11 rounded-full object-cover object-top bg-black shrink-0"
                  />
                  <p className="text-sm text-[#3a3028] leading-snug">
                    “Click any magnifying spot on the scene, Eagle. Ye never know what
                    that rascal goose left behind for us!”
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
