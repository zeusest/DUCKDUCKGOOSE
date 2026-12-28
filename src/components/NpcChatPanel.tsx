import { useEffect, useState } from 'react';
import { Send } from 'lucide-react';
import { ITEMS, NPCS } from '../data/gameWorld';
import type { ChatTurn, ClueId, ItemId, NpcId } from '../types/game';

interface NpcChatPanelProps {
  npcId: NpcId;
  knownClues: ClueId[];
  pendingShownItem?: ItemId | null;
  onClearPendingItem?: () => void;
  onTrigger: (trigger: string) => void;
  compact?: boolean;
}

export function NpcChatPanel({
  npcId,
  knownClues,
  pendingShownItem,
  onClearPendingItem,
  onTrigger,
  compact = false,
}: NpcChatPanelProps) {
  const npc = NPCS[npcId];
  const [history, setHistory] = useState<ChatTurn[]>([
    {
      role: 'npc',
      text: npc.greeting,
      opossumAside: npc.opossumGreeting,
    },
  ]);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setHistory([
      {
        role: 'npc',
        text: NPCS[npcId].greeting,
        opossumAside: NPCS[npcId].opossumGreeting,
      },
    ]);
    setError(null);
  }, [npcId]);

  const sendMessage = async (textToSend: string, itemLabel?: string) => {
    const clean = textToSend.trim();
    if ((!clean && !itemLabel) || sending) return;
    setError(null);
    setInput('');

    const playerTurn: ChatTurn = {
      role: 'player',
      text: itemLabel ? `[Shows ${itemLabel}] ${clean || 'What do you make of this?'}` : clean,
      itemShown: itemLabel,
    };
    const nextHistory = [...history, playerTurn];
    setHistory(nextHistory);
    setSending(true);

    try {
      const res = await fetch('/api/npc-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          npcId,
          playerMessage: clean,
          history: nextHistory,
          channel: 'in-person',
          itemShown: itemLabel || '',
          knownClues,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Could not reach local character.');
      }
      setHistory((prev) => [
        ...prev,
        {
          role: 'npc',
          text: data.reply,
          opossumAside: data.opossumAside,
        },
      ]);
      if (data.revealTrigger && data.revealTrigger !== 'none') {
        onTrigger(data.revealTrigger);
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Something got garbled in the fog.');
    } finally {
      setSending(false);
    }
  };

  useEffect(() => {
    if (pendingShownItem) {
      const item = ITEMS[pendingShownItem];
      if (item) {
        void sendMessage(`Have you seen anything about this ${item.name}?`, item.name);
      }
      onClearPendingItem?.();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pendingShownItem]);

  return (
    <div className="paper-surface text-[#1e1916] rounded-xl border border-[#c8b691] shadow-2xl flex flex-col h-full overflow-hidden">
      {/* Character header */}
      <div className="flex items-center gap-3.5 p-4 border-b border-[#1e1916]/15 bg-[#efe3c8]">
        <img
          src={npc.portrait}
          alt={npc.name}
          referrerPolicy="no-referrer"
          className="w-16 h-16 rounded-xl object-cover object-top bg-black border-2 shadow-md shrink-0"
          style={{ borderColor: npc.accentColor }}
        />
        <div className="min-w-0">
          <p className="font-mono text-[10px] uppercase tracking-wider text-[#5b2c82] truncate">
            {npc.role}
          </p>
          <h2 className="font-display font-extrabold text-xl leading-tight text-[#1e1916]">
            {npc.name}
          </h2>
          {npc.phoneNumber && (
            <p className="font-mono text-[11px] text-[#52463d] tabular-nums">
              Line: {npc.phoneNumber}
            </p>
          )}
        </div>
      </div>

      {/* Transcript */}
      <div
        className={`flex-1 overflow-y-auto p-4 space-y-3 ${
          compact ? 'max-h-[260px]' : 'min-h-[220px] max-h-[360px]'
        }`}
      >
        {history.map((turn, idx) => (
          <div key={idx} className={turn.role === 'player' ? 'text-right' : 'text-left'}>
            <div
              className={`inline-block max-w-[92%] rounded-lg px-3.5 py-2.5 text-sm leading-relaxed ${
                turn.role === 'player'
                  ? 'bg-[#5b2c82] text-[#f6efe0]'
                  : 'bg-white/85 border border-[#c8b691] text-[#1e1916]'
              }`}
            >
              {turn.text}
            </div>
            {turn.opossumAside && (
              <p className="mt-1 text-xs italic text-[#5b4938] px-1">
                Father O’Possum: “{turn.opossumAside}”
              </p>
            )}
          </div>
        ))}
        {sending && (
          <p className="font-mono text-xs text-[#5b2c82] px-1">
            {npc.name} is thinking…
          </p>
        )}
        {error && (
          <p className="text-xs text-[#8f222c] bg-[#8f222c]/10 rounded-md px-3 py-2">
            {error}
          </p>
        )}
      </div>

      {/* Suggested prompts */}
      <div className="px-4 pt-2 pb-1 flex flex-wrap gap-1.5 border-t border-[#1e1916]/10 bg-[#efe3c8]/60">
        {npc.suggestedQuestions.map((q) => (
          <button
            key={q}
            onClick={() => void sendMessage(q)}
            disabled={sending}
            className="text-[11px] font-medium px-2.5 py-1.5 rounded-md bg-white/80 hover:bg-[#5b2c82] hover:text-[#f6efe0] text-[#2b241f] border border-[#c8b691] transition-colors text-left"
          >
            {q}
          </button>
        ))}
      </div>

      {/* Input */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void sendMessage(input);
        }}
        className="p-3.5 pt-2 flex items-center gap-2 bg-[#efe3c8]/60"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={`Talk to ${npc.name}…`}
          className="flex-1 rounded-lg border border-[#b99b63] bg-white px-3.5 py-2.5 text-sm text-[#1e1916] focus:outline-2 focus:outline-[#5b2c82]"
        />
        <button
          type="submit"
          disabled={sending || !input.trim()}
          className="p-2.5 rounded-lg bg-[#5b2c82] hover:bg-[#6d389a] disabled:opacity-40 text-[#f6efe0] transition-colors shrink-0"
          aria-label="Ask question"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}
