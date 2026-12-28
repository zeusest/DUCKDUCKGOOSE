import { ArrowLeft, MapPin, Phone } from 'lucide-react';
import { ASSETS } from '../data/gameWorld';

interface NewspaperViewProps {
  onBack: () => void;
  onVisitDaysMarket: () => void;
  onDialNumber: (num: string) => void;
  savedNumbers: string[];
  onSaveNumber: (num: string) => void;
}

export function NewspaperView({
  onBack,
  onVisitDaysMarket,
  onDialNumber,
  savedNumbers,
  onSaveNumber,
}: NewspaperViewProps) {
  const handleNumberClick = (num: string) => {
    onSaveNumber(num);
    onDialNumber(num);
  };

  return (
    <div className="w-full h-full overflow-y-auto px-4 sm:px-8 py-6">
      <div className="max-w-4xl mx-auto">
        <button
          onClick={onBack}
          className="mb-4 inline-flex items-center gap-2 text-sm text-[#e9d9b4] hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Desk
        </button>

        <article className="paper-surface text-[#1e1916] rounded-md shadow-[0_24px_60px_rgba(0,0,0,0.65)] border border-[#c8b691] p-6 sm:p-10">
          {/* Masthead */}
          <header className="border-b-2 border-[#1e1916] pb-4 mb-6 text-center">
            <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-[#52463d] mb-2">
              <span>Vol. 42 · No. 118</span>
              <span>Santa Cruz, California</span>
              <span>Saturday, Oct 1996 · 35¢</span>
            </div>
            <h1 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-[#1e1916]">
              The Santa Cruz Beacon
            </h1>
            <p className="mt-1 font-mono text-xs uppercase tracking-[0.22em] text-[#5b2c82]">
              “All the fog, gossip, and surf reports fit to print”
            </p>
          </header>

          {/* Main story */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            <div className="md:col-span-7">
              <h2 className="font-display font-extrabold text-2xl sm:text-4xl leading-[1.08] text-[#1e1916] mb-3">
                Whale Head Vanishes From Day’s Market Mural
              </h2>
              <p className="text-xs font-mono uppercase tracking-wider text-[#8f222c] mb-4">
                Seabright Ave stunned · No damage reported · Monocled bird sighted
              </p>

              <p className="text-sm sm:text-[15px] leading-relaxed text-[#2b241f] mb-3">
                <strong>SEABRIGHT</strong> — Neighbors strolling down Seabright Avenue
                Friday morning paused mid-step to stare at an unmistakable blank patch of
                ocean-blue plaster: the beloved sculpted whale head jutting from the side
                of Day’s Market is gone.
              </p>
              <p className="text-sm sm:text-[15px] leading-relaxed text-[#2b241f] mb-3">
                Grocer Barnaby reports the bolts were unscrewed neatly, leaving zero
                cracked stucco and a single crumpled purple feather resting on the curb.
                “Whoever took her clearly appreciates local landmarks—and classic
                theatrics,” Barnaby told the Beacon.
              </p>
              <p className="text-sm sm:text-[15px] leading-relaxed text-[#2b241f] mb-5">
                Anyone with tips may ring Day’s Market directly at{' '}
                <button
                  onClick={() => handleNumberClick('555-0142')}
                  className="inline-flex items-center gap-1 font-mono font-semibold text-[#5b2c82] underline decoration-[#5b2c82]/50 hover:text-[#8f222c]"
                >
                  <Phone className="w-3 h-3" />
                  555-0142
                </button>{' '}
                {savedNumbers.includes('555-0142') ? '(saved to phone)' : '(click to dial)'}.
              </p>

              <button
                onClick={onVisitDaysMarket}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#5b2c82] hover:bg-[#6d389a] text-[#f6efe0] text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <MapPin className="w-4 h-4" />
                Head to Day’s Market
              </button>
            </div>

            <div className="md:col-span-5 flex flex-col gap-4">
              <figure className="border border-[#1e1916]/30 p-2 bg-white/70">
                <img
                  src={ASSETS.whalePhoto}
                  alt="Day's Market whale head before and after it disappeared"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto block"
                />
                <figcaption className="mt-2 text-xs leading-snug text-[#4e4238] italic">
                  Top: Seabright’s iconic whale head in happier times. Bottom: All that
                  remains this morning.
                </figcaption>
              </figure>

              <div className="border-t border-b border-[#1e1916]/25 py-3 space-y-2">
                <h3 className="font-display font-bold text-base text-[#1e1916]">
                  Around Town · Briefs
                </h3>
                <p className="text-xs leading-relaxed text-[#3a3028]">
                  <strong>Midtown Video Desk:</strong> Coastal Video reminds folks to
                  check the “Filmed in Santa Cruz” shelf before weekend rush—call{' '}
                  <button
                    onClick={() => handleNumberClick('555-0196')}
                    className="font-mono font-semibold text-[#5b2c82] underline hover:text-[#8f222c]"
                  >
                    555-0196
                  </button>{' '}
                  to hold a VHS tape.
                </p>
                <p className="text-xs leading-relaxed text-[#3a3028]">
                  <strong>Rectory Notice:</strong> Mrs. Callahan left a message on the
                  parish machine ({' '}
                  <button
                    onClick={() => handleNumberClick('555-0100')}
                    className="font-mono font-semibold text-[#5b2c82] underline hover:text-[#8f222c]"
                  >
                    555-0100
                  </button>
                  ) asking Father Eagle to bring cinnamon rolls.
                </p>
              </div>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
