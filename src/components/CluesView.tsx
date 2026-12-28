import { ArrowLeft, BookMarked, Sparkles } from 'lucide-react';
import { ASSETS, CLUES } from '../data/gameWorld';
import type { ClueId } from '../types/game';

interface CluesViewProps {
  onBack: () => void;
  clues: ClueId[];
  onGoToMap: () => void;
}

export function CluesView({ onBack, clues, onGoToMap }: CluesViewProps) {
  const solved = clues.includes('play_title_solved');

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

        <section className="manila-surface text-[#2b2013] rounded-md border border-[#b99b63] shadow-[0_24px_60px_rgba(0,0,0,0.65)] p-6 sm:p-9">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#2b2013]/20 pb-5 mb-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#6e501f] mb-1">
                St. Brendan’s Parish · Case File
              </p>
              <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#1e1916]">
                Clues & Field Notes
              </h1>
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
                <h2 className="font-display text-xl sm:text-2xl font-bold text-[#f6efe0]">
                  {solved
                    ? '“The Phantom of Seabright: A Whale of a Tale”'
                    : 'What is The Goose calling his midnight play?'}
                </h2>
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
                  <h3 className="font-display font-bold text-lg text-[#1e1916] leading-snug mb-1">
                    {clue.title}
                  </h3>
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
                className="px-4 py-2 rounded-lg bg-[#5b2c82] hover:bg-[#6d389a] text-[#f6efe0] text-xs font-semibold transition-colors"
              >
                Open Santa Cruz Map
              </button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
