export type ViewMode = 'TITLE' | 'DESK' | 'NEWSPAPER' | 'MAP' | 'CLUES' | 'BOARD' | 'PHONE' | 'INVENTORY' | 'LOCATION' | 'FINALE';

export type LocationId =
  | 'days_market'
  | 'video_store'
  | 'record_store'
  | 'harbor'
  | 'rio_theatre'
  | 'gaggle_lodge'
  | 'boardwalk'
  | 'train_trestles'
  | 'the_wharf'
  | 'surf_bowl'
  | 'surf_shop'
  | 'disc_golf_course'
  | 'mystery_spot'
  | 'west_cliff';

export type NpcId = 'barnaby' | 'ricky' | 'otis' | 'salty' | 'goose';

export type ClueId =
  | 'whale_vanished'
  | 'lost_boys_tip'
  | 'vhs_goose_note'
  | 'harbor_sighting'
  | 'rio_marquee_hint'
  | 'play_title_solved';

export type BoardLetterId = 'letter_w';

export interface BoardLetterEntry {
  id: BoardLetterId;
  letter: string;
  source: string;
  locationLabel: string;
  note: string;
  eagleLine: string;
  opossumLine: string;
  tiltDeg: number;
  slotIndex: number;
}

export type ItemId =
  | 'rosary_pass'
  | 'spare_quarter'
  | 'whale_flyer'
  | 'lost_boys_vhs'
  | 'goose_folded_note'
  | 'brass_harbor_token'
  | 'banana'
  | 'balloon'
  | 'newspapers'
  | 'swim_goggles'
  | 'flour_paste'
  | 'gold_spray_paint';

export interface GameLocation {
  id: LocationId;
  name: string;
  neighborhood: 'Seabright' | 'East Side' | 'Harbor' | 'West Side';
  /** Query used with Google Places API (New) Text Search so coordinates are never hardcoded */
  placesQuery: string;
  tagline: string;
  description: string;
  sceneImage?: string;
  sceneTint: string;
  npcId?: NpcId;
  phoneNumber?: string;
  hotspots: SceneHotspot[];
  startsUnlocked?: boolean;
  unlockHint: string;
}

export interface SceneHotspot {
  id: string;
  label: string;
  xPercent: number;
  yPercent: number;
  eagleLine: string;
  opossumLine: string;
  grantsItem?: ItemId;
  grantsClue?: ClueId;
  unlocksLocation?: LocationId;
  unlocksPhone?: string;
  requiresItem?: ItemId;
  blockedText?: string;
}

export interface InventoryItem {
  id: ItemId;
  name: string;
  shortLabel: string;
  description: string;
  eagleBanter: string;
  opossumBanter: string;
  icon:
    | 'rosary'
    | 'coin'
    | 'flyer'
    | 'vhs'
    | 'note'
    | 'token'
    | 'banana'
    | 'balloon'
    | 'newspapers'
    | 'goggles'
    | 'paste'
    | 'spray_paint';
  canOpen?: boolean;
  openGrantsItem?: ItemId;
  openGrantsClue?: ClueId;
  openGrantsLetter?: BoardLetterId;
  openUnlocksLocation?: LocationId;
  openMessage?: string;
  openSubMessage?: string;
}

export interface ClueEntry {
  id: ClueId;
  title: string;
  source: string;
  summary: string;
  tag: 'Lead' | 'Evidence' | 'Theatrical Note' | 'Play Title';
}

export interface NpcProfile {
  id: NpcId;
  name: string;
  role: string;
  locationId: LocationId | 'finale';
  portrait: string;
  phoneNumber?: string;
  greeting: string;
  opossumGreeting: string;
  suggestedQuestions: string[];
  accentColor: string;
}

export interface ChatTurn {
  role: 'player' | 'npc';
  text: string;
  opossumAside?: string;
  itemShown?: string;
}

export interface DirectoryEntry {
  number: string;
  name: string;
  subtitle: string;
  npcId?: NpcId;
  isMachine?: boolean;
  machineMessage?: string;
  machineOpossum?: string;
  grantsClue?: ClueId;
  unlocksLocation?: LocationId;
}

export interface ResolvedPlaceCoords {
  lat: number;
  lng: number;
  formattedAddress?: string;
  displayName?: string;
}
