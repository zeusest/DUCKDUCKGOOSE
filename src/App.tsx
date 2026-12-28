import { useCallback, useEffect, useMemo, useState } from 'react';
import { Volume2, VolumeX, X } from 'lucide-react';
import { DeskHub, type DeskBadgeKey } from './components/DeskHub';
import { EvidenceBoardView } from './components/EvidenceBoardView';
import { FinaleView } from './components/FinaleView';
import { InventoryView } from './components/InventoryView';
import { LocationView } from './components/LocationView';
import { NewspaperView } from './components/NewspaperView';
import { PhoneView } from './components/PhoneView';
import { SantaCruzMapView } from './components/SantaCruzMapView';
import {
  BOARD_LETTERS,
  INITIAL_CLUES,
  INITIAL_ITEMS,
  INITIAL_LOCATIONS,
  ITEMS,
  LOCATIONS,
} from './data/gameWorld';
import type { BoardLetterId, ClueId, ItemId, LocationId, SceneHotspot, ViewMode } from './types/game';
import { playClueChime, playPaperFlip, playSnapOpen } from './utils/audio';

const STORAGE_KEY = 'ddg_santa_cruz_1996_save_v1';

interface SaveState {
  items: ItemId[];
  clues: ClueId[];
  boardLetters?: BoardLetterId[];
  unlockedLocations: LocationId[];
  savedNumbers: string[];
  unreadBadges?: Partial<Record<DeskBadgeKey, number>>;
}

function loadSave(): SaveState | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<SaveState>;
    if (!Array.isArray(parsed.items) || !Array.isArray(parsed.clues)) return null;
    const savedLetters = Array.isArray(parsed.boardLetters)
      ? ([...parsed.boardLetters] as BoardLetterId[])
      : [];
    // Backfill letter W for players who already opened The Lost Boys VHS box
    if (
      !savedLetters.includes('letter_w') &&
      (parsed.items.includes('goose_folded_note') || parsed.clues.includes('vhs_goose_note'))
    ) {
      savedLetters.push('letter_w');
    }
    return {
      items: Array.from(new Set([...INITIAL_ITEMS, ...(parsed.items as ItemId[])])),
      clues: parsed.clues as ClueId[],
      boardLetters: savedLetters,
      unlockedLocations: Array.isArray(parsed.unlockedLocations)
        ? Array.from(new Set([...INITIAL_LOCATIONS, ...(parsed.unlockedLocations as LocationId[])]))
        : INITIAL_LOCATIONS,
      savedNumbers: Array.isArray(parsed.savedNumbers)
        ? Array.from(new Set(['555-0100', '555-0142', '555-0196', '555-0188', ...parsed.savedNumbers]))
        : ['555-0100', '555-0142', '555-0196', '555-0188'],
      unreadBadges: (() => {
        if (!parsed.unreadBadges || typeof parsed.unreadBadges !== 'object') return {};
        const rawBadges = parsed.unreadBadges as Record<string, number>;
        const merged: Partial<Record<DeskBadgeKey, number>> = {
          ...(rawBadges.NEWSPAPER ? { NEWSPAPER: rawBadges.NEWSPAPER } : {}),
          ...(rawBadges.MAP ? { MAP: rawBadges.MAP } : {}),
          ...(rawBadges.PHONE ? { PHONE: rawBadges.PHONE } : {}),
          ...(rawBadges.INVENTORY ? { INVENTORY: rawBadges.INVENTORY } : {}),
        };
        const boardTotal = (rawBadges.BOARD ?? 0) + (rawBadges.CLUES ?? 0);
        if (boardTotal > 0) merged.BOARD = boardTotal;
        return merged;
      })(),
    };
  } catch {
    return null;
  }
}

export default function App() {
  const existingSave = useMemo(() => loadSave(), []);

  const [view, setView] = useState<ViewMode>('DESK');
  const [items, setItems] = useState<ItemId[]>(existingSave?.items ?? INITIAL_ITEMS);
  const [clues, setClues] = useState<ClueId[]>(existingSave?.clues ?? INITIAL_CLUES);
  const [boardLetters, setBoardLetters] = useState<BoardLetterId[]>(
    existingSave?.boardLetters ?? []
  );
  const [unlockedLocations, setUnlockedLocations] = useState<LocationId[]>(
    existingSave?.unlockedLocations ?? INITIAL_LOCATIONS
  );
  const [savedNumbers, setSavedNumbers] = useState<string[]>(
    existingSave?.savedNumbers ?? ['555-0100', '555-0142', '555-0196', '555-0188']
  );
  const [unreadBadges, setUnreadBadges] = useState<Partial<Record<DeskBadgeKey, number>>>(
    existingSave?.unreadBadges ?? {}
  );
  const [activeLocationId, setActiveLocationId] = useState<LocationId>('days_market');
  const [initialDial, setInitialDial] = useState<string>('');
  const [pendingShownItem, setPendingShownItem] = useState<ItemId | null>(null);
  const [muted, setMuted] = useState<boolean>(false);
  const [toast, setToast] = useState<string | null>(null);
  const [openReveal, setOpenReveal] = useState<{
    title: string;
    body: string;
    letter?: string;
  } | null>(null);

  // Save game progress once started
  useEffect(() => {
    if (view === 'TITLE') return;
    try {
      const payload: SaveState = {
        items,
        clues,
        boardLetters,
        unlockedLocations,
        savedNumbers,
        unreadBadges,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota issues
    }
  }, [view, items, clues, boardLetters, unlockedLocations, savedNumbers, unreadBadges]);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((curr) => (curr === msg ? null : curr));
    }, 3800);
  }, []);

  const bumpBadge = useCallback((key: DeskBadgeKey) => {
    setUnreadBadges((prev) => ({
      ...prev,
      [key]: (prev[key] ?? 0) + 1,
    }));
  }, []);

  const clearBadge = useCallback((key: DeskBadgeKey) => {
    setUnreadBadges((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  }, []);

  const addItem = useCallback(
    (id: ItemId) => {
      setItems((prev) => {
        if (prev.includes(id)) return prev;
        playClueChime(muted);
        showToast(`Added to Satchel: ${ITEMS[id].shortLabel}`);
        bumpBadge('INVENTORY');
        return [...prev, id];
      });
    },
    [bumpBadge, muted, showToast]
  );

  const addClue = useCallback(
    (id: ClueId) => {
      setClues((prev) => {
        if (prev.includes(id)) return prev;
        playClueChime(muted);
        showToast(`New Clue Added to Evidence Board!`);
        bumpBadge('BOARD');
        return [...prev, id];
      });
    },
    [bumpBadge, muted, showToast]
  );

  const addBoardLetter = useCallback(
    (id: BoardLetterId) => {
      setBoardLetters((prev) => {
        if (prev.includes(id)) return prev;
        playClueChime(muted);
        showToast(`Pinned to Evidence Board: Letter “${BOARD_LETTERS[id].letter}”`);
        bumpBadge('BOARD');
        return [...prev, id];
      });
    },
    [bumpBadge, muted, showToast]
  );

  const unlockLocation = useCallback(
    (id: LocationId) => {
      setUnlockedLocations((prev) => {
        if (prev.includes(id)) return prev;
        playClueChime(muted);
        showToast(`Map Pin Unlocked: ${LOCATIONS[id].name}`);
        bumpBadge('MAP');
        return [...prev, id];
      });
    },
    [bumpBadge, muted, showToast]
  );

  const saveNumber = useCallback(
    (num: string) => {
      setSavedNumbers((prev) => {
        if (prev.includes(num)) return prev;
        bumpBadge('PHONE');
        return [...prev, num];
      });
    },
    [bumpBadge]
  );

  const handleNpcTrigger = useCallback(
    (trigger: string) => {
      switch (trigger) {
        case 'unlock_video_store':
          addClue('lost_boys_tip');
          unlockLocation('video_store');
          saveNumber('555-0196');
          break;
        case 'give_vhs':
          addItem('lost_boys_vhs');
          unlockLocation('video_store');
          break;
        case 'unlock_rio':
          addClue('harbor_sighting');
          addItem('brass_harbor_token');
          unlockLocation('rio_theatre');
          break;
        case 'clue_play_title':
          addClue('play_title_solved');
          break;
        default:
          break;
      }
    },
    [addClue, addItem, saveNumber, unlockLocation]
  );

  const handleHotspotInspect = useCallback(
    (spot: SceneHotspot) => {
      playPaperFlip(muted);
      if (spot.grantsItem) addItem(spot.grantsItem);
      if (spot.grantsClue) addClue(spot.grantsClue);
      if (spot.unlocksLocation) unlockLocation(spot.unlocksLocation);
      if (spot.unlocksPhone) saveNumber(spot.unlocksPhone);
    },
    [addClue, addItem, muted, saveNumber, unlockLocation]
  );

  const handleOpenItem = useCallback(
    (itemId: ItemId) => {
      const item = ITEMS[itemId];
      if (!item.canOpen) return;
      playSnapOpen(muted);
      addItem(itemId);
      if (item.openGrantsItem) addItem(item.openGrantsItem);
      if (item.openGrantsClue) addClue(item.openGrantsClue);
      if (item.openGrantsLetter) addBoardLetter(item.openGrantsLetter);
      if (item.openUnlocksLocation) unlockLocation(item.openUnlocksLocation);
      saveNumber('555-0173');
      setOpenReveal({
        title: item.openMessage || `Opened ${item.name}`,
        body: item.openSubMessage || item.description,
        letter: item.openGrantsLetter ? BOARD_LETTERS[item.openGrantsLetter].letter : undefined,
      });
    },
    [addBoardLetter, addClue, addItem, muted, saveNumber, unlockLocation]
  );

  const handleResetGame = useCallback(() => {
    setItems(INITIAL_ITEMS);
    setClues(INITIAL_CLUES);
    setBoardLetters([]);
    setUnlockedLocations(INITIAL_LOCATIONS);
    setSavedNumbers(['555-0100', '555-0142', '555-0196', '555-0188']);
    setUnreadBadges({});
    setActiveLocationId('days_market');
    setInitialDial('');
    setPendingShownItem(null);
    setOpenReveal(null);
    setView('DESK');
    try {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem('ddg_gaggle_stage_v2');
      localStorage.removeItem('ddg_gaggle_unlocked_v1');
    } catch {
      // ignore
    }
    showToast('Fresh Saturday morning in Santa Cruz!');
  }, [showToast]);

  const navigate = (next: ViewMode) => {
    playPaperFlip(muted);
    if (next !== 'PHONE') setInitialDial('');
    if (next === 'CLUES') {
      clearBadge('BOARD');
    } else if (
      next === 'NEWSPAPER' ||
      next === 'MAP' ||
      next === 'BOARD' ||
      next === 'PHONE' ||
      next === 'INVENTORY'
    ) {
      clearBadge(next);
    }
    setView(next);
  };

  const visitLocation = (id: LocationId) => {
    playPaperFlip(muted);
    unlockLocation(id);
    setActiveLocationId(id);
    setView('LOCATION');
  };

  // Gentle Father O'Possum guidance message on the desk
  const deskHint = useMemo(() => {
    if (clues.includes('play_title_solved')) {
      return 'Well now, we cracked the Goose’s midnight premiere! Drop by the desk, check the map, or ring the locals anytime.';
    }
    if (unlockedLocations.includes('rio_theatre')) {
      return 'The trail leads straight under the marquee at The Rio Theatre! Open the Map and step inside for opening night.';
    }
    if (unlockedLocations.includes('harbor')) {
      return 'That purple note inside The Lost Boys box points right down to Santa Cruz Harbor. Let’s have a word with Captain Salty!';
    }
    if (items.includes('lost_boys_vhs')) {
      return 'Open INVENTORY on your desk and click Open Case on “Lost Boys VHS”—something’s rattling inside!';
    }
    if (unlockedLocations.includes('video_store')) {
      return 'Drop by the Video Store to ask Rooster about The Lost Boys, or swing by the Record Store to chat with Otis!';
    }
    return 'Check the front page of The Santa Cruz Beacon or head straight over to Day’s Market to see that empty whale mural!';
  }, [clues, items, unlockedLocations]);

  return (
    <div className="h-screen w-full flex flex-col bg-[#16110e] text-[#f6efe0] overflow-hidden">
      <div className="absolute top-3 right-3 z-40 flex items-center gap-1.5">
        <button
          onClick={() => setMuted((m) => !m)}
          aria-label={muted ? 'Unmute sounds' : 'Mute sounds'}
          title={muted ? 'Unmute sounds' : 'Mute sounds'}
          className="p-2 rounded-lg bg-[#18120e]/75 hover:bg-[#5b2c82] text-[#e9d9b4] hover:text-white border border-[#e9d9b4]/25 transition-colors"
        >
          {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
        </button>
      </div>

      {/* Main Active View */}
      <main className="flex-1 min-h-0 relative overflow-hidden">
        {view === 'DESK' && (
          <DeskHub
            onOpen={navigate}
            onRestart={handleResetGame}
            unreadBadges={unreadBadges}
            clueCount={clues.length}
            boardLetterCount={boardLetters.length}
            unlockedLocationCount={unlockedLocations.length}
            totalLocations={Object.keys(LOCATIONS).length}
            savedNumberCount={savedNumbers.length}
            inventoryCount={items.length}
            hintMessage={deskHint}
          />
        )}

            {view === 'NEWSPAPER' && (
              <NewspaperView
                onBack={() => navigate('DESK')}
                onVisitDaysMarket={() => visitLocation('days_market')}
                savedNumbers={savedNumbers}
                onSaveNumber={saveNumber}
                onDialNumber={(num) => {
                  setInitialDial(num);
                  setView('PHONE');
                }}
              />
            )}

            {view === 'MAP' && (
              <SantaCruzMapView
                onBack={() => navigate('DESK')}
                unlockedLocations={unlockedLocations}
                onVisitLocation={visitLocation}
              />
            )}

            {(view === 'BOARD' || view === 'CLUES') && (
              <EvidenceBoardView
                key={view}
                onBack={() => navigate('DESK')}
                boardLetters={boardLetters}
                clues={clues}
                items={items}
                initialTab={view === 'CLUES' ? 'clues' : 'board'}
                onGoToInventory={() => navigate('INVENTORY')}
                onGoToMap={() => navigate('MAP')}
              />
            )}

            {view === 'PHONE' && (
              <PhoneView
                onBack={() => navigate('DESK')}
                initialDial={initialDial}
                savedNumbers={savedNumbers}
                knownClues={clues}
                muted={muted}
                onTrigger={handleNpcTrigger}
              />
            )}

            {view === 'INVENTORY' && (
              <InventoryView
                onBack={() => navigate('DESK')}
                items={items}
                onOpenItem={handleOpenItem}
              />
            )}

            {view === 'LOCATION' && (
              <LocationView
                locationId={activeLocationId}
                onBackToMap={() => navigate('MAP')}
                onBackToDesk={() => navigate('DESK')}
                knownClues={clues}
                pendingShownItem={pendingShownItem}
                onClearPendingItem={() => setPendingShownItem(null)}
                onHotspotInspect={handleHotspotInspect}
                onTrigger={handleNpcTrigger}
                onOpenItem={handleOpenItem}
                onOpenFinale={() => {
                  addClue('rio_marquee_hint');
                  addClue('play_title_solved');
                  playClueChime(muted);
                  setView('FINALE');
                }}
              />
            )}

            {view === 'FINALE' && (
              <FinaleView
                knownClues={clues}
                onTrigger={handleNpcTrigger}
                onBackToDesk={() => navigate('DESK')}
                onReplay={handleResetGame}
              />
            )}

            {/* Subtle toast notification */}
            {toast && (
              <div className="pointer-events-none absolute top-4 right-4 z-40 rounded-lg bg-[#5b2c82] text-[#f6efe0] border border-[#e9d9b4]/50 shadow-2xl px-4 py-2.5 text-xs sm:text-sm font-semibold">
                {toast}
              </div>
            )}
          </main>

      {/* Special reveal card when popping open The Lost Boys VHS box */}
      {openReveal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-xs p-4"
          onClick={() => setOpenReveal(null)}
        >
          <div
            className="w-full max-w-md rounded-xl border-2 border-[#9d7ec1] bg-[#21152c] text-[#f6efe0] shadow-2xl p-6 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setOpenReveal(null)}
              aria-label="Close note reveal"
              className="absolute top-4 right-4 p-1.5 text-[#e9d9b4]/70 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#d2bde8] mb-2">
              Aha! Hidden Inside
            </p>
            <div className="flex items-start gap-4 mb-4">
              {openReveal.letter && (
                <div className="w-16 h-20 rounded-lg bg-[#5b2c82] text-[#f6efe0] border-[3px] border-[#e9d9b4] shadow-[3px_4px_0px_#120a18] flex items-center justify-center font-display font-extrabold text-5xl shrink-0 -rotate-3">
                  {openReveal.letter}
                </div>
              )}
              <div>
                <h3 className="font-display font-bold text-2xl mb-2 leading-tight">
                  {openReveal.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#e9d9b4]/90">
                  {openReveal.body}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-end gap-3">
              {openReveal.letter && (
                <button
                  onClick={() => {
                    setOpenReveal(null);
                    navigate('BOARD');
                  }}
                  className="px-4 py-2 rounded-lg bg-[#b91c1c] hover:bg-[#dc2626] text-[#f6efe0] text-sm font-semibold transition-colors cursor-pointer"
                >
                  Open Evidence Board
                </button>
              )}
              <button
                onClick={() => {
                  setOpenReveal(null);
                  navigate('MAP');
                }}
                className="px-4 py-2 rounded-lg bg-[#5b2c82] hover:bg-[#6d389a] text-[#f6efe0] text-sm font-semibold transition-colors cursor-pointer"
              >
                Open Map
              </button>
              <button
                onClick={() => setOpenReveal(null)}
                className="px-4 py-2 rounded-lg border border-[#e9d9b4]/30 text-[#e9d9b4] text-sm font-medium hover:bg-white/5 transition-colors cursor-pointer"
              >
                Got It
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
