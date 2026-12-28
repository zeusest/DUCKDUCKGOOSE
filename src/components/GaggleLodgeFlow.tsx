import { useState } from 'react';
import {
  ArrowLeft,
  Check,
  KeyRound,
  Newspaper,
  RotateCcw,
  Search,
  Sparkles,
  Wheat,
} from 'lucide-react';
import { ASSETS } from '../data/gameWorld';
import { GaggleDoorGate } from './GaggleDoorGate';

type GaggleStage = 'peephole' | 'doorway' | 'phrase' | 'sanctum';

const GAGGLE_STAGE_KEY = 'ddg_gaggle_stage_v2';

function loadStage(): GaggleStage {
  try {
    const val = localStorage.getItem(GAGGLE_STAGE_KEY);
    if (val === 'doorway' || val === 'phrase' || val === 'sanctum') return val;
    return 'peephole';
  } catch {
    return 'peephole';
  }
}

function saveStage(stage: GaggleStage) {
  try {
    localStorage.setItem(GAGGLE_STAGE_KEY, stage);
  } catch {
    // ignore storage errors
  }
}

interface SanctumHotspot {
  id: string;
  label: string;
  xPercent: number;
  yPercent: number;
  eagleLine: string;
  opossumLine: string;
}

const SANCTUM_HOTSPOTS: SanctumHotspot[] = [
  {
    id: 'whale_head',
    label: 'Day’s Market Whale Head',
    xPercent: 50,
    yPercent: 48,
    eagleLine:
      'There she is—washed, polished, and completely unharmed under those cardboard clouds. Not a single stucco chip missing.',
    opossumLine:
      'Well bless their goofy webbed feet! They even dusted her blowhole for opening night.',
  },
  {
    id: 'cloud_props',
    label: 'Cardboard Clouds & Lights',
    xPercent: 32,
    yPercent: 30,
    eagleLine:
      'Poster board, gold foil stars, and thrift-store string lights. Hardly a secret cabal—more like a high-school drama club with a bigger feather budget.',
    opossumLine:
      'Reminds me of the St. Brendan’s Christmas pageant back in ’84!',
  },
  {
    id: 'prop_chair',
    label: 'Playbill & Return Clipboard',
    xPercent: 84,
    yPercent: 60,
    eagleLine:
      'Signed in purple ink: “Borrowed from Day’s Market. Return washed and polished Sunday before noon.”',
    opossumLine:
      'Now that’s the kind of mystery I can sleep through without leaving the hallway light on.',
  },
];

interface GaggleLodgeFlowProps {
  onBackToMap: () => void;
  onBackToDesk: () => void;
  onTrigger?: (trigger: string) => void;
}

function StepBreadcrumb({ current }: { current: 1 | 2 | 3 }) {
  const steps = [
    { n: 1, label: 'Hand Signal' },
    { n: 2, label: 'Papier-Mâché Mask' },
    { n: 3, label: 'Secret Phrase' },
  ] as const;

  return (
    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#e9d9b4]/75">
      {steps.map((step, i) => (
        <span key={step.n} className="inline-flex items-center gap-2 whitespace-nowrap">
          {i > 0 && <span aria-hidden="true">·</span>}
          <span
            className={
              step.n === current
                ? 'font-bold text-[#f6efe0]'
                : step.n < current
                  ? 'text-[#4ade80]'
                  : 'text-[#e9d9b4]/55'
            }
          >
            {step.n}. {step.label}
          </span>
        </span>
      ))}
    </div>
  );
}

export function GaggleLodgeFlow({
  onBackToMap,
  onBackToDesk,
  onTrigger,
}: GaggleLodgeFlowProps) {
  const [stage, setStage] = useState<GaggleStage>(() => loadStage());

  // Step 2 crafting state (classic 90s LucasArts adventure puzzle!)
  const [hasPaper, setHasPaper] = useState(false);
  const [hasFlour, setHasFlour] = useState(false);
  const [maskCrafted, setMaskCrafted] = useState(false);

  // Step 3 secret phrase state
  const [phraseInput, setPhraseInput] = useState('');
  const [phraseError, setPhraseError] = useState('');
  const [showPhraseHint, setShowPhraseHint] = useState(false);

  // Sanctum room hotspot observation
  const [activeNote, setActiveNote] = useState<SanctumHotspot | null>(null);

  const goStage = (next: GaggleStage) => {
    setStage(next);
    saveStage(next);
    setActiveNote(null);
    setPhraseError('');
  };

  const resetAllSteps = () => {
    setHasPaper(false);
    setHasFlour(false);
    setMaskCrafted(false);
    setPhraseInput('');
    setPhraseError('');
    setShowPhraseHint(false);
    goStage('peephole');
  };

  const handleCraftMask = () => {
    if (!hasPaper || !hasFlour) return;
    setMaskCrafted(true);
  };

  const handlePhraseSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = phraseInput.trim().toLowerCase();
    if (!cleaned) {
      setPhraseError('Whisper a phrase through the curtain first!');
      return;
    }
    const isMatch =
      cleaned.includes('phantom') ||
      cleaned.includes('seabright') ||
      cleaned.includes('whale') ||
      cleaned.includes('gaggle');

    if (isMatch) {
      onTrigger?.('clue_play_title');
      goStage('sanctum');
    } else {
      setPhraseError(
        'The curtain rustles… “Not quite! Think of tonight’s play about the missing Seabright landmark.”'
      );
    }
  };

  // STEP 1 — Hand signal through the peephole (only checks your hand!)
  if (stage === 'peephole') {
    return (
      <GaggleDoorGate
        onUnlock={() => goStage('doorway')}
        onBackToMap={onBackToMap}
      />
    );
  }

  // STEP 2 — Doorway reveal (no mask!) + glimpse masked goose + craft papier-mâché mask
  if (stage === 'doorway') {
    return (
      <div className="w-full h-full overflow-y-auto px-4 sm:px-6 py-5">
        <div className="max-w-4xl mx-auto space-y-5 pb-8">
          <div className="flex flex-wrap items-center justify-between gap-3 pr-12">
            <div className="flex items-center gap-4">
              <button
                onClick={onBackToMap}
                className="inline-flex items-center gap-1.5 text-sm text-[#e9d9b4] hover:text-white transition-colors whitespace-nowrap cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                Map
              </button>
              <StepBreadcrumb current={2} />
            </div>

            <button
              onClick={resetAllSteps}
              className="inline-flex items-center gap-1.5 text-xs text-[#e9d9b4]/75 hover:text-white transition-colors whitespace-nowrap cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Replay Door
            </button>
          </div>

          {/* Doorway reveal scene with the Venetian-masked goose down the hallway */}
          <div className="relative w-full aspect-video rounded-2xl overflow-hidden border-[3.5px] border-[#18101c] shadow-[0_12px_32px_rgba(0,0,0,0.6)] bg-[#140e16]">
            <img
              src={ASSETS.gaggleDoorwayHall}
              alt="Down the Grand Order of the Gaggle hallway, a robed goose wears a Venetian carnival plague-doctor beak mask"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-black/90 via-black/55 to-transparent" />
            <div className="absolute bottom-4 inset-x-5 text-[#f6efe0]">
              <p className="text-xs font-semibold text-[#e9c873] mb-1">
                The Doorman Goose blinks through the crack…
              </p>
              <h1 className="font-display font-extrabold text-xl sm:text-3xl leading-tight">
                “Whoa—nice hand signal, but you’re not a goose and you’re not wearing a mask!”
              </h1>
              <p className="text-xs sm:text-sm text-[#e9d9b4]/90 mt-1 max-w-2xl">
                Before the heavy door shuts, you spot someone down the hallway in a purple velvet robe and a painted carnival beak mask…
              </p>
            </div>
          </div>

          {/* Classic 90s adventure papier-mâché crafting card */}
          <div className="paper-surface text-[#18101c] rounded-2xl border-[3px] border-[#18101c] shadow-[6px_6px_0px_#5b2c82] p-5 sm:p-6">
            {!maskCrafted ? (
              <div className="flex flex-col gap-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h2 className="font-display font-extrabold text-2xl leading-tight">
                      Make a Disguise Out of Papier-Mâché
                    </h2>
                    <p className="text-sm text-[#4e4238] mt-1">
                      Pure ’90s adventure logic: grab ripped newspapers and flour paste, then slap together your own crooked beak mask.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <button
                    onClick={() => setHasPaper(true)}
                    className={`p-4 rounded-xl border-[2.5px] border-[#18101c] text-left flex items-start gap-3.5 transition-transform active:translate-y-0.5 cursor-pointer ${
                      hasPaper
                        ? 'bg-[#dcfce7] shadow-[3px_3px_0px_#166534]'
                        : 'bg-[#fcf8ef] hover:bg-[#e5d4f2] shadow-[3px_3px_0px_#5b2c82]'
                    }`}
                  >
                    <div className="w-11 h-11 rounded-lg bg-[#5b2c82] text-[#f6efe0] border-2 border-[#18101c] flex items-center justify-center shrink-0">
                      {hasPaper ? <Check className="w-6 h-6" /> : <Newspaper className="w-5 h-5" />}
                    </div>
                    <div>
                      <p className="font-display font-bold text-base">
                        Ripped Newspapers
                      </p>
                      <p className="text-xs text-[#4e4238] leading-snug mt-0.5">
                        {hasPaper
                          ? 'Shredded yesterday’s Santa Cruz Beacon into tidy strips!'
                          : 'Tap to shred a spare copy of The Santa Cruz Beacon.'}
                      </p>
                    </div>
                  </button>

                  <button
                    onClick={() => setHasFlour(true)}
                    className={`p-4 rounded-xl border-[2.5px] border-[#18101c] text-left flex items-start gap-3.5 transition-transform active:translate-y-0.5 cursor-pointer ${
                      hasFlour
                        ? 'bg-[#dcfce7] shadow-[3px_3px_0px_#166534]'
                        : 'bg-[#fcf8ef] hover:bg-[#e5d4f2] shadow-[3px_3px_0px_#5b2c82]'
                    }`}
                  >
                    <div className="w-11 h-11 rounded-lg bg-[#d9b875] text-[#18101c] border-2 border-[#18101c] flex items-center justify-center shrink-0">
                      {hasFlour ? <Check className="w-6 h-6" /> : <Wheat className="w-5 h-5" />}
                    </div>
                    <div>
                      <p className="font-display font-bold text-base">
                        Flour & Water Paste
                      </p>
                      <p className="text-xs text-[#4e4238] leading-snug mt-0.5">
                        {hasFlour
                          ? 'Mixed a gooey bowl of Day’s Market flour paste!'
                          : 'Tap to mix a sack of Day’s Market flour with warm water.'}
                      </p>
                    </div>
                  </button>
                </div>

                <div className="flex items-center justify-between gap-4 pt-2 border-t border-[#18101c]/15">
                  <div className="flex items-center gap-2.5 text-xs text-[#4e4238]">
                    <img
                      src={ASSETS.fatherOpossum}
                      alt="Father O'Possum"
                      referrerPolicy="no-referrer"
                      className="w-8 h-8 rounded-full object-cover object-top bg-black shrink-0"
                    />
                    <span>
                      “Stick enough headlines on yer beak, Eagle, and even the Goose’s mum wouldn’t know.”
                    </span>
                  </div>

                  <button
                    onClick={handleCraftMask}
                    disabled={!hasPaper || !hasFlour}
                    className={`px-5 py-2.5 rounded-xl border-2 border-[#18101c] font-bold text-sm whitespace-nowrap shrink-0 transition-all ${
                      hasPaper && hasFlour
                        ? 'bg-[#5b2c82] hover:bg-[#6d389a] text-[#f6efe0] shadow-[3px_3px_0px_#18101c] cursor-pointer'
                        : 'bg-[#e3dac7] text-[#7c6f63] opacity-70 cursor-not-allowed'
                    }`}
                  >
                    Build Mask
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col sm:flex-row items-center gap-6">
                <img
                  src={ASSETS.papermacheMask}
                  alt="Handmade papier-mache beak mask made from torn newspaper strips"
                  referrerPolicy="no-referrer"
                  className="w-36 h-36 sm:w-44 sm:h-44 rounded-xl object-cover border-[3px] border-[#18101c] shadow-[4px_5px_0px_#5b2c82] shrink-0 bg-[#18101c]"
                />
                <div className="flex-1 text-center sm:text-left space-y-2.5">
                  <p className="text-xs font-semibold text-[#5b2c82]">
                    Disguise Ready!
                  </p>
                  <h2 className="font-display font-extrabold text-2xl leading-tight">
                    One Slightly Crooked Papier-Mâché Mask
                  </h2>
                  <p className="text-sm text-[#322923] leading-relaxed">
                    It still smells faintly of damp obituaries and pancake batter—and the purple dots around the eyeholes are pure Santa Cruz craftsmanship.
                  </p>
                  <div className="pt-2">
                    <button
                      onClick={() => goStage('phrase')}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#5b2c82] hover:bg-[#6d389a] text-[#f6efe0] border-2 border-[#18101c] shadow-[3px_3px_0px_#18101c] font-bold text-sm transition-colors cursor-pointer"
                    >
                      Put On Mask & Knock Again
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // STEP 3 — Secret Phrase behind the velvet curtain (wearing the papier-mâché mask!)
  if (stage === 'phrase') {
    return (
      <div className="w-full h-full overflow-y-auto px-4 sm:px-6 py-5">
        <div className="max-w-3xl mx-auto space-y-5 pb-8">
          <div className="flex flex-wrap items-center justify-between gap-3 pr-12">
            <div className="flex items-center gap-4">
              <button
                onClick={onBackToMap}
                className="inline-flex items-center gap-1.5 text-sm text-[#e9d9b4] hover:text-white transition-colors whitespace-nowrap cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                Map
              </button>
              <StepBreadcrumb current={3} />
            </div>

            <button
              onClick={resetAllSteps}
              className="inline-flex items-center gap-1.5 text-xs text-[#e9d9b4]/75 hover:text-white transition-colors whitespace-nowrap cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Replay Door
            </button>
          </div>

          <div className="rounded-2xl border-[3.5px] border-[#18101c] shadow-[8px_8px_0px_#5b2c82] bg-[#2a1730] text-[#f6efe0] overflow-hidden">
            <div className="px-6 py-6 bg-[#1f1024] border-b-2 border-[#e9d9b4]/15 flex flex-col sm:flex-row items-center gap-5">
              <img
                src={ASSETS.papermacheMask}
                alt="Your papier-mache beak mask"
                referrerPolicy="no-referrer"
                className="w-24 h-24 rounded-xl object-cover border-[3px] border-[#e9c873] shrink-0 bg-black"
              />
              <div className="text-center sm:text-left">
                <p className="text-xs font-semibold text-[#e9c873] mb-1">
                  Disguise Accepted · Final Door
                </p>
                <h1 className="font-display font-extrabold text-2xl sm:text-3xl leading-tight">
                  “Ah! Lovely beak, brother. Now—what is the Secret Phrase?”
                </h1>
                <p className="text-xs sm:text-sm text-[#e9d9b4]/85 mt-1.5">
                  Speak the name of tonight’s play to step into the room holding the Day’s Market Whale Head.
                </p>
              </div>
            </div>

            <form onSubmit={handlePhraseSubmit} className="p-6 space-y-4">
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  value={phraseInput}
                  onChange={(e) => {
                    setPhraseInput(e.target.value);
                    setPhraseError('');
                  }}
                  placeholder="Type the secret phrase…"
                  className="flex-1 rounded-xl bg-[#140c18] border-2 border-[#e9d9b4]/35 focus:border-[#e9c873] focus:outline-none px-4 py-3 text-sm text-[#f6efe0] placeholder:text-[#e9d9b4]/45"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#5b2c82] hover:bg-[#6d389a] text-[#f6efe0] border-2 border-[#18101c] shadow-[0_4px_0_#18101c] font-bold text-sm whitespace-nowrap transition-colors cursor-pointer"
                >
                  <KeyRound className="w-4 h-4" />
                  Speak Phrase
                </button>
              </div>

              {phraseError && (
                <p className="text-xs sm:text-sm text-[#fca5a5] leading-relaxed">
                  {phraseError}
                </p>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#e9d9b4]/15">
                <button
                  type="button"
                  onClick={() => setShowPhraseHint((v) => !v)}
                  className="text-xs text-[#e9c873] hover:text-white underline underline-offset-4 cursor-pointer"
                >
                  {showPhraseHint ? 'Hide Hint' : 'Need a hint?'}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setPhraseInput('The Phantom of Seabright: A Whale of a Tale');
                    setPhraseError('');
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#f6efe0] hover:bg-[#e5d4f2] text-[#18101c] border-2 border-[#18101c] text-xs font-bold transition-colors cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  Use Play Title
                </button>
              </div>

              {showPhraseHint && (
                <p className="text-xs text-[#e9d9b4]/90 leading-relaxed bg-[#140c18]/75 rounded-lg px-4 py-3 border border-[#e9d9b4]/20">
                  Hint: Tonight’s ridiculous community-theater premiere is called{' '}
                  <strong>“The Phantom of Seabright: A Whale of a Tale”</strong> (typing “whale”, “Seabright”, or “phantom” works too!).
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    );
  }

  // SANCTUM — The room where they keep the Day's Market Whale Head!
  return (
    <div className="w-full h-full overflow-y-auto px-4 sm:px-6 py-4">
      <div className="max-w-5xl mx-auto space-y-4 pb-8">
        <div className="flex flex-wrap items-center justify-between gap-3 pr-12">
          <div className="flex items-center gap-4">
            <button
              onClick={onBackToMap}
              className="inline-flex items-center gap-1.5 text-sm text-[#e9d9b4] hover:text-white transition-colors whitespace-nowrap cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Map
            </button>
            <button
              onClick={onBackToDesk}
              className="text-sm text-[#e9d9b4]/70 hover:text-white transition-colors whitespace-nowrap cursor-pointer"
            >
              Desk
            </button>
            <button
              onClick={resetAllSteps}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#5b2c82] hover:bg-[#6d389a] text-[#f6efe0] border border-[#e9d9b4]/35 text-xs font-bold whitespace-nowrap transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Replay 3-Step Entry
            </button>
          </div>
          <span className="text-xs text-[#d9b875]">
            Inner Room · Grand Order of the Gaggle
          </span>
        </div>

        {/* The Whale Head Room Scene */}
        <div className="relative w-full aspect-video rounded-2xl overflow-hidden border-[3.5px] border-[#18101c] shadow-[0_14px_34px_rgba(0,0,0,0.65)] bg-[#140e16]">
          <img
            src={ASSETS.gaggleWhaleRoom}
            alt="The Grand Order of the Gaggle secret room holding the polished Day's Market Whale Head on a velvet pedestal"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />

          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
          <div className="pointer-events-none absolute bottom-4 left-5 right-5">
            <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#f6efe0]">
              The Whale Head Room
            </h1>
            <p className="text-xs sm:text-sm text-[#e9d9b4]/90">
              You cracked the hand signal, wore the papier-mâché beak, and spoke the phrase!
            </p>
          </div>

          {SANCTUM_HOTSPOTS.map((spot) => (
            <button
              key={spot.id}
              onClick={() => setActiveNote(spot)}
              style={{ left: `${spot.xPercent}%`, top: `${spot.yPercent}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#18120e]/92 hover:bg-[#5b2c82] text-[#f6efe0] border-2 border-[#e9d9b4] shadow-xl text-xs font-semibold transition-all hover:scale-105 whitespace-nowrap cursor-pointer"
            >
              <Search className="w-3.5 h-3.5 text-[#d9b875]" />
              <span>{spot.label}</span>
            </button>
          ))}
        </div>

        {/* Father Eagle & Father O'Possum reaction card */}
        {activeNote ? (
          <div className="paper-surface text-[#18101c] rounded-xl border-[3px] border-[#18101c] shadow-[5px_5px_0px_#5b2c82] p-5 space-y-2.5">
            <p className="text-xs font-semibold text-[#5b2c82]">
              Examined: {activeNote.label}
            </p>
            <div className="flex items-start gap-2.5">
              <img
                src={ASSETS.fatherEagle}
                alt="Father Eagle"
                referrerPolicy="no-referrer"
                className="w-9 h-9 rounded-full object-cover object-top bg-black shrink-0"
              />
              <p className="text-sm leading-snug">
                <strong>Father Eagle:</strong> “{activeNote.eagleLine}”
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
                <strong>Father O’Possum:</strong> “{activeNote.opossumLine}”
              </p>
            </div>
          </div>
        ) : (
          <div className="rounded-xl border border-[#e9d9b4]/20 bg-[#1a1411]/88 px-5 py-3.5 flex items-center gap-3 text-xs sm:text-sm text-[#e9d9b4]/90">
            <img
              src={ASSETS.papermacheMask}
              alt="Papier-mache mask"
              referrerPolicy="no-referrer"
              className="w-10 h-10 rounded-lg object-cover border border-[#e9c873] shrink-0 bg-black"
            />
            <p>
              Tap the <strong>Day’s Market Whale Head</strong> or any prop in the room to inspect what the geese have been up to.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
