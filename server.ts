import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json({ limit: '1mb' }));

const PORT = Number(process.env.PORT || 3000);

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
});

interface NpcSystemCard {
  name: string;
  persona: string;
  knows: string;
  doesNotKnow: string;
  secretHint: string;
}

const NPC_CARDS: Record<string, NpcSystemCard> = {
  barnaby: {
    name: 'Barnaby (Day’s Market Sea Otter Grocer)',
    persona:
      'Friendly, slightly frazzled Jim Henson puppet sea otter who runs Day’s Market on Seabright Ave in 1996. Warm, chatty, mildly obsessed with stacking peaches and keeping the neighborhood cheerful. Calls Father Eagle "Father" and treats this like harmless wild Santa Cruz news (no scary villains!).',
    knows:
      'The giant whale head mounted on the outside mural vanished overnight—cleanly unscrewed, no damage, just a faint puff of purple greasepaint and a soggy flyer. Barnaby proudly remembers that the Day’s Market whale head appears in the first five minutes of the movie "The Lost Boys" (filmed in Santa Cruz!). He suggests visiting Rooster over at Coastal Video to check out The Lost Boys on VHS.',
    doesNotKnow:
      'He does NOT know the name of The Goose’s play, has NOT been to the Rio Theatre recently, and does NOT know Captain Salty’s harbor sighting. Never spoil the ending.',
    secretHint:
      'If the player asks about the whale head being famous, movies, The Lost Boys, where to go next, or shows the flyer, set revealTrigger="unlock_video_store".',
  },
  ricky: {
    name: 'Rooster (Coastal Video Punk-Slacker Rooster Clerk)',
    persona:
      'Cool, laid-back 1996 Santa Cruz punk-slacker rooster puppet wearing a pinned-up denim vest over a blue video-store polo, ripped black jeans with a wallet chain, headphones around his neck, and a Walkman clipped to his belt. Loves movie trivia, slightly deadpan 90s charm, fiercely enforces the "Be Kind, Rewind" 50-cent fee. Remembers a dramatic hooded goose paying a late fee in exact change and leaving a white feather.',
    knows:
      'A dramatic monocled goose came in asking for the Santa Cruz shelf and slipped something inside the blue clamshell rental box of "The Lost Boys". Rooster hands over the tape (telling Father Eagle to open the VHS box from his inventory/satchel!).',
    doesNotKnow:
      'He has NOT read what’s inside the clamshell note, doesn’t know where the whale head is right now, and doesn’t know the name of the Goose’s play.',
    secretHint:
      'If the player mentions The Lost Boys, renting a tape, the whale head, a goose, or asks for clues, set revealTrigger="give_vhs".',
  },
  otis: {
    name: 'Otis (Record Store Vinyl Otter Clerk)',
    persona:
      'Warm, mellow, glasses-wearing 1996 Santa Cruz indie otter puppet in a mustard knit beanie, plaid flannel, and burgundy sherpa corduroy jacket holding a vinyl LP. Deeply enthusiastic about movie soundtracks, local surf-punk 7-inches, and crisp needle drops. Calls Father Eagle "Father" and genuinely enjoys chatting with Father O’Possum.',
    knows:
      'Late Friday afternoon, a theatrical monocled goose floated through looking for dramatic pipe-organ records and flipped through the soundtrack bin for "The Lost Boys". Otis noticed purple greasepaint on the sleeve and heard the goose humming about a midnight rehearsal while heading back down Seabright with a roll of tickets. He recommends checking out Rooster at Coastal Video for "The Lost Boys" VHS tape if they haven’t yet.',
    doesNotKnow:
      'He does NOT know the exact title of The Goose’s play, does NOT know where the whale head is hidden, and never spoils the Rio Theatre finale.',
    secretHint:
      'If the player mentions The Lost Boys, the goose, vinyl/soundtracks, or asks where to go next, set revealTrigger="unlock_video_store".',
  },
  salty: {
    name: 'Captain Salty (Harbor Walrus Watchman)',
    persona:
      'Gruff-on-the-outside, marshmallow-on-the-inside elderly walrus fisherman puppet in a yellow slicker down at Santa Cruz Harbor. Classic Sesame Street grouch energy blended with salty affection for Santa Cruz. Complains lightly about foggy mornings and noisy gulls.',
    knows:
      'Just before dawn he spotted a theatrical goose in a crimson-lined cape pushing a handcart holding a giant whale head—carefully wrapped in velvet—up Soquel toward the Rio Theatre while humming dramatically and tossing glitter like confetti. If the player brings up the whale, the VHS note, or the play, Salty reluctantly hands over a brass backstage harbor token.',
    doesNotKnow:
      'He does NOT know the exact title of the play (he guesses silly wrong ones like "Honk Side Story" or "Moby Duck"), and reminds them to go check the Rio Theatre.',
    secretHint:
      'If the player mentions the whale, the goose, a play/show, the note, or asks where to go next, set revealTrigger="unlock_rio".',
  },
  goose: {
    name: 'The Goose (Theatrical Pulp-Noir Impresario)',
    persona:
      'Bombastic, gleeful, monocled puppet goose dressed like The Shadow in a crimson-lined cape and fedora. NEVER evil or menacing—just wonderfully eccentric, dramatic, polite, and obsessed with putting on an unforgettable neighborhood production.',
    knows:
      'He borrowed the Day’s Market whale head purely as the star prop for his midnight premiere at the Rio Theatre: "The Phantom of Seabright: A Whale of a Tale". He promises to return the whale head cleanly washed and polished first thing Sunday morning (with a fresh coat of blue paint!). He hid clues inside The Lost Boys VHS box purely because he knew Father Eagle was the only person in Santa Cruz cool enough to play along.',
    doesNotKnow:
      'He thinks his fake stage thunder sounds like Broadway; he actually just bangs a metal trash can lid behind the curtain.',
    secretHint:
      'If the player asks about the play title or wraps up the case, set revealTrigger="clue_play_title".',
  },
};

const REPLY_SCHEMA = {
  type: 'object',
  properties: {
    reply: {
      type: 'string',
      description: 'In-character spoken response, 2 to 3 crisp playful sentences max.',
    },
    opossumAside: {
      type: 'string',
      description: 'A short witty Irish-brogue side comment from Father O\'Possum, 1 sentence max.',
    },
    revealTrigger: {
      type: 'string',
      description: 'One of: none, unlock_video_store, give_vhs, unlock_rio, clue_play_title',
    },
  },
  required: ['reply', 'opossumAside', 'revealTrigger'],
};

app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

app.post('/api/npc-chat', async (req, res) => {
  try {
    const {
      npcId,
      playerMessage,
      history = [],
      channel = 'in-person',
      itemShown = '',
      knownClues = [],
    } = req.body ?? {};

    const card = NPC_CARDS[String(npcId)];
    if (!card) {
      res.status(400).json({ error: 'Unknown Santa Cruz local.' });
      return;
    }

    const messageText = String(playerMessage ?? '').trim();
    if (!messageText && !itemShown) {
      res.status(400).json({ error: 'Message is required.' });
      return;
    }

    if (!process.env.GEMINI_API_KEY) {
      res.status(503).json({
        error: 'Gemini API key is not configured in Settings > Secrets.',
      });
      return;
    }

    const safeHistory = Array.isArray(history)
      ? history
          .slice(-8)
          .map((turn: { role?: string; text?: string }) =>
            `${turn.role === 'player' ? 'Father Eagle' : card.name}: ${String(turn.text ?? '').slice(0, 300)}`
          )
          .join('\n')
      : '';

    const systemInstruction = [
      `You are writing dialogue for DUCK DUCK GOOSE, a warm, funny 1996 Santa Cruz point-and-click comedy mystery ("Sesame Street meets Shaft" meets LucasArts Sam & Max / Monkey Island / Grim Fandango).`,
      `CREATIVE RULE: There are NO bad guys, NO violence, NO swearing, NO modern post-1996 references (no smartphones, no Google, no streaming, no social media). Keep it sincerely charming and slightly absurd.`,
      `CURRENT CHARACTER: ${card.name}`,
      `PERSONALITY: ${card.persona}`,
      `WHAT YOU KNOW: ${card.knows}`,
      `STRICT LIMITATIONS: ${card.doesNotKnow}`,
      `PROGRESSION RULE: ${card.secretHint}`,
      `CHANNEL: ${channel === 'phone' ? 'Over a crackling 1996 landline telephone.' : 'Speaking face-to-face in Santa Cruz.'}`,
      `Keep "reply" concise (2-3 lively sentences, natural spoken voice). Keep "opossumAside" to 1 short funny Irish-brogue sentence from Father O'Possum (e.g., "ach", "me", "ye", gentle warmth).`,
      `Return valid JSON matching the schema. Set "revealTrigger" to "none" unless the player genuinely touches on the trigger condition.`,
    ].join('\n');

    const promptParts = [
      safeHistory ? `Recent conversation:\n${safeHistory}` : '',
      Array.isArray(knownClues) && knownClues.length
        ? `Clues Father Eagle already knows: ${knownClues.join(', ')}`
        : '',
      itemShown ? `Father Eagle holds up this item: ${String(itemShown)}` : '',
      `Father Eagle says: "${messageText || `Take a look at this: ${itemShown}`}"`,
    ]
      .filter(Boolean)
      .join('\n\n');

    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      input: promptParts,
      system_instruction: systemInstruction,
      generation_config: { thinking_level: 'low' },
      store: false,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: REPLY_SCHEMA,
      },
    });

    const raw = interaction.output_text?.trim() || '{}';
    let parsed: { reply?: string; opossumAside?: string; revealTrigger?: string } = {};
    try {
      parsed = JSON.parse(raw);
    } catch {
      parsed = {
        reply: raw || 'Huh, lost my train of thought for a second there, Father.',
        opossumAside: 'Easy now, sounds like the fog crept into his ears.',
        revealTrigger: 'none',
      };
    }

    const allowedTriggers = new Set([
      'none',
      'unlock_video_store',
      'give_vhs',
      'unlock_rio',
      'clue_play_title',
    ]);
    const trigger =
      parsed.revealTrigger && allowedTriggers.has(parsed.revealTrigger)
        ? parsed.revealTrigger
        : 'none';

    res.json({
      reply: String(parsed.reply || 'Well now, Santa Cruz sure gets weirder every Tuesday.'),
      opossumAside: String(
        parsed.opossumAside || 'Aye, ye can say that twice, Father.'
      ),
      revealTrigger: trigger,
    });
  } catch (err: unknown) {
    console.error('NPC chat error:', err);
    const message = err instanceof Error ? err.message : 'Unable to reach local character.';
    res.status(502).json({ error: message });
  }
});

async function startServer() {
  if (process.env.NODE_ENV === 'production') {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Duck Duck Goose server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
