import { useState } from 'react';
import { ArrowLeft, X } from 'lucide-react';
import { ASSETS, ITEMS } from '../data/gameWorld';
import type { ItemId } from '../types/game';
import { InventoryObjectIcon } from './InventoryIcons';

interface InventoryViewProps {
  onBack: () => void;
  items: ItemId[];
  onOpenItem: (itemId: ItemId) => void;
}

export function InventoryView({ onBack, items, onOpenItem }: InventoryViewProps) {
  const [selectedId, setSelectedId] = useState<ItemId | null>(null);
  const selectedItem = selectedId ? ITEMS[selectedId] : null;

  const handleOpenSpecial = (itemId: ItemId) => {
    onOpenItem(itemId);
    setSelectedId(null);
  };

  return (
    <div className="w-full h-full overflow-y-auto px-4 sm:px-8 py-5">
      <div className="max-w-5xl mx-auto pb-8">
        <div className="flex items-center justify-between gap-4 mb-5 pr-12">
          <div className="flex items-center gap-4">
            <button
              onClick={onBack}
              className="inline-flex items-center gap-1.5 text-sm text-[#e9d9b4] hover:text-white transition-colors whitespace-nowrap cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Desk
            </button>
            <div>
              <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#f6efe0] leading-tight">
                INVENTORY
              </h1>
              <p className="text-xs text-[#d9b875] tabular-nums">
                {items.length} {items.length === 1 ? 'object' : 'objects'} in your satchel
              </p>
            </div>
          </div>
        </div>

        {/* Classic Monkey Island–style illustrated object grid inside a warm wooden satchel chest */}
        <div className="rounded-2xl border-[4px] border-[#18101c] bg-[#2a1912] shadow-[0_14px_34px_rgba(0,0,0,0.6)] p-4 sm:p-6">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 sm:gap-5">
            {items.map((id) => {
              const item = ITEMS[id];
              const needsOpen = Boolean(item.canOpen);
              return (
                <button
                  key={id}
                  onClick={() => setSelectedId(id)}
                  className={`group relative rounded-xl border-[3px] border-[#18101c] p-3.5 sm:p-4 flex flex-col items-center text-center transition-transform duration-150 hover:-translate-y-1 active:translate-y-0 cursor-pointer ${
                    needsOpen
                      ? 'bg-[#e5d4f2] text-[#18101c] shadow-[0_6px_0_#18101c]'
                      : 'bg-[#f6efe0] text-[#18101c] shadow-[0_6px_0_#18101c] hover:bg-[#fcf8ef]'
                  }`}
                >
                  {/* Big illustrated object icon */}
                  <div className="w-20 h-20 sm:w-24 sm:h-24 mb-2 drop-shadow-[0_6px_8px_rgba(24,16,28,0.22)] transition-transform duration-150 group-hover:scale-110">
                    <InventoryObjectIcon kind={item.icon} />
                  </div>

                  {/* Crisp Monkey Island–style item label */}
                  <span className="font-display font-extrabold text-sm sm:text-base leading-tight text-[#18101c]">
                    {item.shortLabel}
                  </span>

                  {needsOpen && (
                    <span className="mt-1.5 text-[11px] font-bold text-[#5b2c82]">
                      Tap to open
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <p className="text-center text-xs text-[#e9d9b4]/75 mt-4">
          Tap any object to inspect it. (Combining items together to build your papier-mâché mask is coming next!)
        </p>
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
              className="absolute top-4 right-4 p-1.5 rounded-md hover:bg-[#1e1916]/10 text-[#4e4238] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-4 mb-4 pr-8">
              <div className="w-20 h-20 rounded-xl bg-[#fcf8ef] border-[3px] border-[#18101c] shadow-[0_3px_0_#18101c] p-2 shrink-0">
                <InventoryObjectIcon kind={selectedItem.icon} />
              </div>
              <div>
                <p className="text-xs font-semibold text-[#5b2c82]">
                  Inspecting Object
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
                  className="px-4 py-2 rounded-lg bg-[#5b2c82] hover:bg-[#6d389a] text-[#f6efe0] border-2 border-[#18101c] text-sm font-semibold transition-colors cursor-pointer"
                >
                  Open Case
                </button>
              )}
              <button
                onClick={() => setSelectedId(null)}
                className="px-4 py-2 rounded-lg border-2 border-[#18101c]/25 text-[#1e1916] text-sm font-medium hover:bg-[#1e1916]/5 transition-colors cursor-pointer"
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
