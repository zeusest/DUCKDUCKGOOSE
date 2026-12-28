import { ArrowLeft, RotateCcw } from 'lucide-react';
import { ASSETS } from '../data/gameWorld';
import type { ClueId } from '../types/game';
import { NpcChatPanel } from './NpcChatPanel';

interface FinaleViewProps {
  knownClues: ClueId[];
  onTrigger: (trigger: string) => void;
  onBackToDesk: () => void;
  onReplay: () => void;
}

export function FinaleView({
  knownClues,
  onTrigger,
  onBackToDesk,
  onReplay,
}: FinaleViewProps) {
  return (
    <div className="w-full h-full overflow-y-auto px-4 sm:px-8 py-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between gap-4 mb-5 pr-12">
          <button
            onClick={onBackToDesk}
            className="inline-flex items-center gap-1.5 text-sm text-[#e9d9b4] hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Return to Desk
          </button>
          <button
            onClick={onReplay}
            className="inline-flex items-center gap-1.5 text-sm text-[#e9d9b4] hover:text-white transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            Play Again
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Playbill Spotlight */}
          <div className="lg:col-span-6 rounded-xl overflow-hidden border-2 border-[#9d7ec1]/60 bg-[#1a1021] shadow-[0_24px_60px_rgba(91,44,130,0.45)] flex flex-col">
            <div className="relative h-72 sm:h-80 w-full bg-black overflow-hidden">
              <img
                src={ASSETS.theGoose}
                alt="The Goose taking his bow"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#1a1021] to-transparent" />
            </div>

            <div className="p-6 flex-1 flex flex-col justify-between gap-4 text-[#f6efe0]">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#d2bde8] mb-2">
                  The Rio Theatre · Midnight Premiere
                </p>
                <h1 className="font-display font-extrabold text-3xl sm:text-4xl leading-tight mb-2">
                  “The Phantom of Seabright: A Whale of a Tale”
                </h1>
                <p className="text-sm text-[#e9d9b4]/85 leading-relaxed">
                  Under velvet curtains and one wildly shaky spotlight, the Day’s Market
                  whale head sits polished like a movie star. No villains. No harm done.
                  Just one glorious wild goose chase across 1996 Santa Cruz.
                </p>
              </div>

              <div className="border-t border-[#e9d9b4]/15 pt-4 flex items-center gap-3">
                <img
                  src={ASSETS.whalePhoto}
                  alt="Day's Market whale head"
                  referrerPolicy="no-referrer"
                  className="w-16 h-12 rounded-sm object-cover object-top border border-[#e9d9b4]/30 shrink-0"
                />
                <p className="text-xs text-[#e9d9b4]/75 leading-snug">
                  Special Guest Star: The Day’s Market Whale Head (returning to Seabright
                  Ave bright and early Sunday morning).
                </p>
              </div>
            </div>
          </div>

          {/* Live AI Curtain-Call Conversation with The Goose */}
          <div className="lg:col-span-6">
            <NpcChatPanel
              npcId="goose"
              knownClues={knownClues}
              onTrigger={onTrigger}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
