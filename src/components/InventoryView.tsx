import { useState } from 'react';
import { ArrowLeft, BookOpen, Coins, Cross, Film, Mail, Ticket, X } from 'lucide-react';
import { ASSETS, ITEMS } from '../data/gameWorld';
import type { ItemId } from '../types/game';

interface InventoryViewProps {
  onBack: () => void;
  items: ItemId[];
  onOpenItem: (itemId: ItemId) => void;
}

function ItemIcon({ kind }: { kind: 'rosary' | 'coin' | 'flyer' | 'vhs' | 'note' | 'token' }) {
  switch (kind) {
    case 'rosary':
      return <Cross className="w-8 h-8" />;
    case 'coin':
      return <Coins className="w-8 h-8" />;
    case 'flyer':
      return <BookOpen className="w-8 h-8" />;
    case 'vhs':
      return <Film className="w-8 h-8" />;
    case 'note':
      return <Mail className="w-8 h-8" />;
    case 'token':
      return <Ticket className="w-8 h-8" />;
  }
}

export function InventoryView({ onBack, items, onOpenItem }: InventoryViewProps) {
  const [selectedId, setSelectedId] = useState<ItemId | null>(null);
  const selectedItem = selectedId ? ITEMS[selectedId] : null;

  const handleOpenSpecial = (itemId: ItemId) => {
    onOpenItem(itemId);
    setSelectedId(null);
  };

  return (
    <div className="w-full h-full overflow-y-auto px-4 sm:px-8 py-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between gap-4 mb-6 pr-12">
          <div className="flex items-center gap-4">
            <button
              onClick={onBack}
              className="inline-flex items-center gap-1.5 text-sm text-[#e9d9b4] hover:text-white transition-colors whitespace-nowrap"
            >
              <ArrowLeft className="w-4 h-4" />
              Desk
            </button>
            <div>
              <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#f6efe0] leading-tight">
                INVENTORY
              </h1>
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#d9b875]">
                {items.length} {items.length === 1 ? 'item' : 'items'} in your satchel
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
          {items.map((id) => {
            const item = ITEMS[id];
            const needsOpen = Boolean(item.canOpen);
            return (
              <button
                key={id}
                onClick={() => setSelectedId(id)}
                className={`text-left rounded-xl border-[3px] border-[#18101c] p-5 flex items-start gap-4 transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer ${
                  needsOpen
                    ? 'bg-[#e5d4f2] text-[#18101c] shadow-[5px_5px_0px_#5b2c82]'
                    : 'paper-surface text-[#18101c] shadow-[5px_5px_0px_#5b2c82]'
                }`}
              >
                <div
                  className={`w-16 h-16 rounded-xl border-[3px] border-[#18101c] shadow-[0_3px_0_#18101c] flex items-center justify-center shrink-0 ${
                    needsOpen ? 'bg-[#5b2c82] text-[#f6efe0]' : 'bg-[#d9b875] text-[#18101c]'
                  }`}
                >
                  <ItemIcon kind={item.icon} />
                </div>
                <div className="min-w-0 flex-1">
                  <h2 className="font-display font-extrabold text-lg leading-tight mb-1">
                    {item.name}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#4e4238] leading-snug line-clamp-2">
                    {item.description}
                  </p>
                  {needsOpen && (
                    <span className="inline-block mt-2.5 px-2.5 py-1 rounded-md bg-[#5b2c82] text-[#f6efe0] text-[11px] font-bold">
                      Tap to open
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Item Inspector Modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-xs p-4"
          onClick={() => setSelectedId(null)}
        >
          <div
            className="w-full max-w-lg paper-surface text-[#1e1916] rounded-xl border-[3px] border-[#18101c] shadow-[6px_6px_0px_#5b2c82] p-6 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedId(null)}
              aria-label="Close item inspector"
              className="absolute top-4 right-4 p-1.5 rounded-md hover:bg-[#1e1916]/10 text-[#4e4238]"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-start gap-4 mb-4 pr-8">
              <div className="w-14 h-14 rounded-xl bg-[#5b2c82] text-[#f6efe0] border-2 border-[#18101c] flex items-center justify-center shrink-0">
                <ItemIcon kind={selectedItem.icon} />
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#5b2c82]">
                  Inspecting Item
                </p>
                <h3 className="font-display font-bold text-xl leading-tight">
                  {selectedItem.name}
                </h3>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-[#322923] mb-4">
              {selectedItem.description}
            </p>

            <div className="space-y-2.5 border-t border-[#1e1916]/15 pt-4 mb-5">
              <div className="flex items-start gap-2.5">
                <img
                  src={ASSETS.fatherEagle}
                  alt="Father Eagle"
                  referrerPolicy="no-referrer"
                  className="w-8 h-8 rounded-full object-cover object-top bg-black shrink-0"
                />
                <p className="text-xs leading-relaxed text-[#2b241f]">
                  <strong>Father Eagle:</strong> “{selectedItem.eagleBanter}”
                </p>
              </div>
              <div className="flex items-start gap-2.5">
                <img
                  src={ASSETS.fatherOpossum}
                  alt="Father O'Possum"
                  referrerPolicy="no-referrer"
                  className="w-8 h-8 rounded-full object-cover object-top bg-black shrink-0"
                />
                <p className="text-xs leading-relaxed text-[#2b241f]">
                  <strong>Father O’Possum:</strong> “{selectedItem.opossumBanter}”
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 justify-end">
              {selectedItem.canOpen && (
                <button
                  onClick={() => handleOpenSpecial(selectedItem.id)}
                  className="px-4 py-2 rounded-lg bg-[#5b2c82] hover:bg-[#6d389a] text-[#f6efe0] border-2 border-[#18101c] text-sm font-semibold transition-colors"
                >
                  Open Case
                </button>
              )}
              <button
                onClick={() => setSelectedId(null)}
                className="px-4 py-2 rounded-lg border-2 border-[#18101c]/25 text-[#1e1916] text-sm font-medium hover:bg-[#1e1916]/5 transition-colors"
              >
                Put Back
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
