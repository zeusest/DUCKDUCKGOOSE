import { useEffect, useState } from 'react';
import { ArrowLeft, Delete, Phone, PhoneOff, Send } from 'lucide-react';
import { ASSETS, DIRECTORY, NPCS } from '../data/gameWorld';
import type { ChatTurn, ClueId, NpcId } from '../types/game';
import { playDtmf, playPhoneRing } from '../utils/audio';

interface PhoneViewProps {
  onBack: () => void;
  initialDial?: string;
  savedNumbers: string[];
  knownClues: ClueId[];
  muted: boolean;
  onTrigger: (trigger: string) => void;
}

const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'];

export function PhoneView({
  onBack,
  initialDial = '',
  savedNumbers,
  knownClues,
  muted,
  onTrigger,
}: PhoneViewProps) {
  const [digits, setDigits] = useState(initialDial.replace(/\D/g, ''));
  const [activeNpcId, setActiveNpcId] = useState<NpcId | null>(null);
  const [machineText, setMachineText] = useState<{ msg: string; opossum: string } | null>(null);
  const [callStatus, setCallStatus] = useState<'idle' | 'ringing' | 'connected' | 'not_found'>('idle');
  const [history, setHistory] = useState<ChatTurn[]>([]);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const formatted =
    digits.length > 3 ? `${digits.slice(0, 3)}-${digits.slice(3, 7)}` : digits;

  const dialNumber = (rawNum: string) => {
    const clean = rawNum.replace(/\D/g, '');
    setDigits(clean);
    setError(null);
    setMachineText(null);
    setActiveNpcId(null);
    setHistory([]);
    setCallStatus('ringing');
    playPhoneRing(muted);

    const match = DIRECTORY.find((d) => d.number.replace(/\D/g, '') === clean);
    window.setTimeout(() => {
      if (!match) {
        setCallStatus('not_found');
        return;
      }
      if (match.isMachine) {
        setCallStatus('connected');
        setMachineText({
          msg: match.machineMessage || 'Beep!',
          opossum: match.machineOpossum || 'Nobody home, Father.',
        });
        return;
      }
      if (match.npcId) {
        const npc = NPCS[match.npcId];
        setActiveNpcId(match.npcId);
        setCallStatus('connected');
        setHistory([
          {
            role: 'npc',
            text: `(${npc.name} picks up the line) ${npc.greeting}`,
            opossumAside: npc.opossumGreeting,
          },
        ]);
      }
    }, 650);
  };

  useEffect(() => {
    if (initialDial) {
      dialNumber(initialDial);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialDial]);

  const handleKeyPress = (k: string) => {
    playDtmf(k, muted);
    if (digits.length < 7) {
      setDigits((prev) => prev + k);
    }
  };

  const handleHangUp = () => {
    setCallStatus('idle');
    setActiveNpcId(null);
    setMachineText(null);
    setHistory([]);
    setError(null);
  };

  const sendLine = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || !activeNpcId || sending) return;
    setError(null);
    setInput('');
    const nextHistory: ChatTurn[] = [...history, { role: 'player', text: trimmed }];
    setHistory(nextHistory);
    setSending(true);
    try {
      const res = await fetch('/api/npc-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          npcId: activeNpcId,
          playerMessage: trimmed,
          history: nextHistory,
          channel: 'phone',
          knownClues,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Could not reach the line.');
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
      setError(err instanceof Error ? err.message : 'Static on the line.');
    } finally {
      setSending(false);
    }
  };

  const activeNpc = activeNpcId ? NPCS[activeNpcId] : null;
  const visibleDirectory = DIRECTORY.filter(
    (entry) =>
      savedNumbers.includes(entry.number) || entry.number === '555-0100' || entry.number === '555-0142'
  );

  return (
    <div className="w-full h-full overflow-y-auto px-4 sm:px-8 py-6">
      <div className="max-w-5xl mx-auto">
        <button
          onClick={onBack}
          className="mb-4 inline-flex items-center gap-2 text-sm text-[#e9d9b4] hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Desk
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Physical 1996 Push-button Phone */}
          <div className="lg:col-span-5 rounded-xl bg-[#241d19] border border-[#4a3c33] shadow-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-widest text-[#d9b875]">
                  Area Code 408 / 831 · 1996
                </p>
                <h1 className="font-display font-bold text-2xl text-[#f6efe0]">
                  Parish Landline
                </h1>
              </div>
              <Phone className="w-5 h-5 text-[#d9b875]" />
            </div>

            {/* LCD/Paper readout */}
            <div className="rounded-lg bg-[#120e0c] border border-[#e9d9b4]/20 px-4 py-3 mb-5 flex items-center justify-between">
              <span className="font-mono text-2xl tracking-wider text-[#e9d9b4] tabular-nums min-h-[32px]">
                {formatted || '--- ----'}
              </span>
              <button
                onClick={() => setDigits((prev) => prev.slice(0, -1))}
                aria-label="Backspace digit"
                className="p-1.5 text-[#e9d9b4]/60 hover:text-[#e9d9b4]"
              >
                <Delete className="w-4 h-4" />
              </button>
            </div>

            {/* Keypad */}
            <div className="grid grid-cols-3 gap-2.5 mb-5">
              {KEYS.map((k) => (
                <button
                  key={k}
                  onClick={() => handleKeyPress(k)}
                  className="h-12 rounded-lg bg-[#382d27] hover:bg-[#493b33] active:translate-y-0.5 border border-[#e9d9b4]/15 text-[#f6efe0] font-mono text-lg font-semibold transition-all"
                >
                  {k}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3 mb-6">
              <button
                onClick={() => dialNumber(digits)}
                disabled={digits.length < 7}
                className="flex-1 inline-flex items-center justify-center gap-2 py-3 rounded-lg bg-[#3a6b4c] hover:bg-[#467f5b] disabled:opacity-40 text-[#f6efe0] font-semibold text-sm transition-colors"
              >
                <Phone className="w-4 h-4" />
                Dial Line
              </button>
              {callStatus !== 'idle' && (
                <button
                  onClick={handleHangUp}
                  className="px-4 py-3 rounded-lg bg-[#8f222c] hover:bg-[#a62a36] text-[#f6efe0] text-sm font-semibold transition-colors"
                  aria-label="Hang up"
                >
                  <PhoneOff className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Scribbled phonebook */}
            <div className="border-t border-[#e9d9b4]/15 pt-4">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#d9b875] mb-2.5">
                Scribbled Phonebook
              </p>
              <div className="space-y-2">
                {visibleDirectory.map((entry) => (
                  <button
                    key={entry.number}
                    onClick={() => dialNumber(entry.number)}
                    className="w-full text-left rounded-lg bg-[#1a1411] hover:bg-[#312620] border border-[#e9d9b4]/10 px-3 py-2.5 flex items-center justify-between gap-2 transition-colors"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#f6efe0] truncate">
                        {entry.name}
                      </p>
                      <p className="text-[11px] text-[#e9d9b4]/65 truncate">
                        {entry.subtitle}
                      </p>
                    </div>
                    <span className="font-mono text-xs text-[#d9b875] tabular-nums shrink-0">
                      {entry.number}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Live Call Transcript */}
          <div className="lg:col-span-7 paper-surface text-[#1e1916] rounded-xl border border-[#c8b691] shadow-2xl p-6 min-h-[460px] flex flex-col">
            {callStatus === 'idle' && (
              <div className="flex-1 flex flex-col items-center justify-center text-center py-12 px-4">
                <img
                  src={ASSETS.fatherEagle}
                  alt="Father Eagle"
                  referrerPolicy="no-referrer"
                  className="w-24 h-24 rounded-full object-cover object-top bg-black border-2 border-[#b58838] mb-4"
                />
                <h2 className="font-display font-bold text-2xl mb-2">
                  No Call on the Line
                </h2>
                <p className="text-sm text-[#4e4238] max-w-sm">
                  Tap a scribbled number in the phonebook—like Day’s Market or the Parish
                  answering machine—to chat with locals right from your desk.
                </p>
              </div>
            )}

            {callStatus === 'ringing' && (
              <div className="flex-1 flex flex-col items-center justify-center text-center py-12">
                <p className="font-mono text-xs uppercase tracking-widest text-[#5b2c82] mb-2">
                  Dialing {formatted}…
                </p>
                <p className="font-display text-2xl font-bold animate-pulse">
                  Rinnnnng… rinnnnng…
                </p>
              </div>
            )}

            {callStatus === 'not_found' && (
              <div className="flex-1 flex flex-col items-center justify-center text-center py-12 px-4">
                <p className="font-mono text-xs uppercase tracking-wider text-[#8f222c] mb-2">
                  We’re sorry…
                </p>
                <h2 className="font-display font-bold text-2xl mb-2">
                  Number Disconnected
                </h2>
                <p className="text-sm text-[#4e4238] max-w-sm">
                  Try one of the numbers from The Santa Cruz Beacon or your phonebook.
                </p>
              </div>
            )}

            {callStatus === 'connected' && machineText && (
              <div className="flex-1 flex flex-col justify-center gap-5 py-6">
                <p className="font-mono text-xs uppercase tracking-wider text-[#5b2c82]">
                  Answering Machine · 1 New Message
                </p>
                <blockquote className="font-display text-xl sm:text-2xl leading-snug text-[#1e1916]">
                  {machineText.msg}
                </blockquote>
                <div className="flex items-start gap-3 pt-4 border-t border-[#1e1916]/15">
                  <img
                    src={ASSETS.fatherOpossum}
                    alt="Father O'Possum"
                    referrerPolicy="no-referrer"
                    className="w-10 h-10 rounded-full object-cover object-top bg-black shrink-0"
                  />
                  <p className="text-sm text-[#3a3028]">
                    <strong>Father O’Possum:</strong> “{machineText.opossum}”
                  </p>
                </div>
              </div>
            )}

            {callStatus === 'connected' && activeNpc && (
              <div className="flex-1 flex flex-col min-h-0">
                <div className="flex items-center gap-3 pb-4 border-b border-[#1e1916]/15 mb-4">
                  <img
                    src={activeNpc.portrait}
                    alt={activeNpc.name}
                    referrerPolicy="no-referrer"
                    className="w-12 h-12 rounded-full object-cover object-top bg-black border border-[#5b2c82]/40 shrink-0"
                  />
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#3a6b4c]">
                      Connected · {activeNpc.phoneNumber}
                    </p>
                    <h2 className="font-display font-bold text-xl leading-tight">
                      {activeNpc.name}
                    </h2>
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto space-y-3 pr-1 mb-4 max-h-[290px]">
                  {history.map((turn, idx) => (
                    <div key={idx} className={turn.role === 'player' ? 'text-right' : 'text-left'}>
                      <div
                        className={`inline-block max-w-[90%] rounded-lg px-3.5 py-2.5 text-sm leading-relaxed ${
                          turn.role === 'player'
                            ? 'bg-[#5b2c82] text-[#f6efe0]'
                            : 'bg-white/80 border border-[#c8b691] text-[#1e1916]'
                        }`}
                      >
                        {turn.text}
                      </div>
                      {turn.opossumAside && (
                        <p className="mt-1 text-xs italic text-[#5b4938]">
                          O’Possum mutters: “{turn.opossumAside}”
                        </p>
                      )}
                    </div>
                  ))}
                  {sending && (
                    <p className="font-mono text-xs text-[#5b2c82]">
                      {activeNpc.name} is thinking on the line…
                    </p>
                  )}
                  {error && (
                    <p className="text-xs text-[#8f222c] bg-[#8f222c]/10 rounded-md px-3 py-2">
                      {error}
                    </p>
                  )}
                </div>

                {/* Quick prompts */}
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {activeNpc.suggestedQuestions.slice(0, 2).map((q) => (
                    <button
                      key={q}
                      onClick={() => void sendLine(q)}
                      disabled={sending}
                      className="text-[11px] px-2.5 py-1.5 rounded-md bg-[#1e1916]/8 hover:bg-[#5b2c82] hover:text-[#f6efe0] text-[#2b241f] transition-colors"
                    >
                      {q}
                    </button>
                  ))}
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    void sendLine(input);
                  }}
                  className="flex items-center gap-2"
                >
                  <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder={`Ask ${activeNpc.name} anything…`}
                    className="flex-1 rounded-lg border border-[#b99b63] bg-white/90 px-3.5 py-2.5 text-sm text-[#1e1916] focus:outline-2 focus:outline-[#5b2c82]"
                  />
                  <button
                    type="submit"
                    disabled={sending || !input.trim()}
                    className="p-2.5 rounded-lg bg-[#5b2c82] hover:bg-[#6d389a] disabled:opacity-40 text-[#f6efe0] transition-colors"
                    aria-label="Send message"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
