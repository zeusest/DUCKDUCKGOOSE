import type {
  BoardLetterEntry,
  BoardLetterId,
  ClueEntry,
  ClueId,
  DirectoryEntry,
  GameLocation,
  InventoryItem,
  ItemId,
  LocationId,
  NpcId,
  NpcProfile,
} from '../types/game';

export const ASSETS = {
  logo: '/assets/aistudio/20261227_093639_db4490e2.png',
  fatherEagle: '/assets/aistudio/1798477658296_40270350.jpg',
  fatherOpossum: '/assets/aistudio/1798480165507_349127fb.jpg',
  theGoose: '/assets/aistudio/1798405987716_b0981245.jpg',
  whalePhoto: '/assets/aistudio/348s_62ba7582.jpg',
  deskBg: '/src/assets/images/parish_desk_bg_1798417317048.jpg',
  barnaby: '/src/assets/images/muppet_days_clerk_1798417321257.jpg',
  rooster: '/assets/aistudio/1798422008543_097aaf03.jpg',
  otter: '/assets/aistudio/1798482761447_7baf7cee.jpg',
  salty: '/src/assets/images/muppet_harbor_captain_1798417320567.jpg',
  sceneDaysMarket: '/src/assets/images/scene_days_market_1798417321954.jpg',
  sceneVideoStore: '/src/assets/images/scene_video_store_1798417322526.jpg',
  gaggleDoorwayHall: '/src/assets/images/gaggle_doorway_hall_1798495411663.jpg',
  papermacheMask: '/src/assets/images/papermache_mask_item_1798495412353.jpg',
  gaggleWhaleRoom: '/src/assets/images/gaggle_whale_room_1798495412908.jpg',
} as const;

export const INITIAL_ITEMS: ItemId[] = [
  'rosary_pass',
  'spare_quarter',
  'banana',
  'balloon',
  'newspapers',
  'swim_goggles',
  'flour_paste',
];
export const INITIAL_CLUES: ClueId[] = ['whale_vanished'];
export const INITIAL_LOCATIONS: LocationId[] = [
  'days_market',
  'video_store',
  'record_store',
  'rio_theatre',
  'harbor',
  'gaggle_lodge',
  'boardwalk',
  'train_trestles',
  'the_wharf',
  'surf_bowl',
  'surf_shop',
  'disc_golf_course',
  'mystery_spot',
];

export const NPCS: Record<NpcId, NpcProfile> = {
  barnaby: {
    id: 'barnaby',
    name: 'Barnaby',
    role: 'Day’s Market Grocer',
    locationId: 'days_market',
    portrait: ASSETS.barnaby,
    phoneNumber: '555-0142',
    greeting:
      'Morning, Fathers! You’re here about the whale head, aren’t you? One minute she’s watching Seabright go by, next minute it’s just blue plaster and a faint smell of greasepaint.',
    opossumGreeting:
      'Bless us, Barnaby—even the avocados look rattled today.',
    suggestedQuestions: [
      'Did you see anyone near the whale wall last night?',
      'What’s special about that whale head?',
      'Have you heard of a monocled goose around town?',
    ],
    accentColor: '#3a6b4c',
  },
  ricky: {
    id: 'ricky',
    name: 'Rooster',
    role: 'Coastal Video Clerk (1996)',
    locationId: 'video_store',
    portrait: ASSETS.rooster,
    phoneNumber: '555-0196',
    greeting:
      'Yo, Father Eagle. Welcome to Coastal Video. If you’re returning something un-rewound, that’s fifty cents—no exceptions, man. What tape are we digging for?',
    opossumGreeting:
      'Look at the chain on that lad’s jeans! Ye got anything with Bing Crosby between the vampire flicks?',
    suggestedQuestions: [
      'Can I rent The Lost Boys on VHS?',
      'Did a strange goose come in here?',
      'Where did that guy head after leaving?',
    ],
    accentColor: '#254a8a',
  },
  otis: {
    id: 'otis',
    name: 'Otis',
    role: 'Record Store Clerk (1996)',
    locationId: 'record_store',
    portrait: ASSETS.otter,
    phoneNumber: '555-0188',
    greeting:
      'Hey hey, Fathers! Come on in out of the fog. Just flipping through some ’96 imports—looking for The Lost Boys soundtrack or chasing down that dramatic goose?',
    opossumGreeting:
      'Now there’s a cozy beanie, son! Got any old Irish reels tucked behind the punk crates?',
    suggestedQuestions: [
      'Did The Goose buy any records here?',
      'Tell me about The Lost Boys soundtrack.',
      'Have you seen a giant whale head anywhere?',
    ],
    accentColor: '#8f222c',
  },
  salty: {
    id: 'salty',
    name: 'Captain Salty',
    role: 'Harbor Watchman',
    locationId: 'harbor',
    portrait: ASSETS.salty,
    phoneNumber: '555-0173',
    greeting:
      'Hmph. Two men of the cloth on the dock before noon. Either the fish quit biting or that lunatic goose is back at it again.',
    opossumGreeting:
      'Ach, Captain, we bring nothing but curiosity and two slightly soggy socks.',
    suggestedQuestions: [
      'Did you spot a whale head down by the harbor?',
      'Where does The Goose usually stage his shows?',
      'What’s this business about a play tonight?',
    ],
    accentColor: '#b58838',
  },
  goose: {
    id: 'goose',
    name: 'The Goose',
    role: 'Self-Proclaimed Impresario of Santa Cruz',
    locationId: 'finale',
    portrait: ASSETS.theGoose,
    greeting:
      'BRAVO! Bravo, Father Eagle! You traced the whale, cracked the clamshell, and braved the foghorn! Welcome to opening night!',
    opossumGreeting:
      'Merciful heavens, he’s got a cape *and* a cane. What did ye do with the poor whale, ye feathered ham?',
    suggestedQuestions: [
      'What is the name of your play?',
      'Why steal the Day’s Market whale head?',
      'Are you going to return it after the show?',
    ],
    accentColor: '#5b2c82',
  },
};

export const ITEMS: Record<ItemId, InventoryItem> = {
  rosary_pass: {
    id: 'rosary_pass',
    name: 'Parish Press Pass & Rosary',
    shortLabel: 'Parish Pass',
    description:
      'Gets Father Eagle into bake sales, bingo nights, and suspiciously polite conversations.',
    eagleBanter:
      'Never leave the rectory without faith, leather, and laminated proof you belong in the parish.',
    opossumBanter:
      'And I laminated it meself after spilling clam chowder on the last one.',
    icon: 'rosary',
  },
  spare_quarter: {
    id: 'spare_quarter',
    name: '1996 Shiny Quarter',
    shortLabel: 'Quarter',
    description:
      'Good for one payphone call, one arcade token, or one extremely mild bribe.',
    eagleBanter:
      'Twenty-five cents of honest coastal currency. Smooth enough for any payphone slot in Santa Cruz.',
    opossumBanter:
      'Hold on to it tight, Eagle—that’s me whole coffee fund ye’re waving about.',
    icon: 'coin',
  },
  whale_flyer: {
    id: 'whale_flyer',
    name: 'Soggy Seabright Flyer',
    shortLabel: 'Seabright Flyer',
    description:
      'Peeling flyer found beneath the empty whale mural. On the back, a purple stamp reads: “CHECK THE OPENING FIVE MINUTES.”',
    eagleBanter:
      'Someone wants us watching classic Santa Cruz cinema. That’s either cinema appreciation or a calling card.',
    opossumBanter:
      'Purple ink! The same color as that flashy fella’s hatband, I swear on me grandmother’s kettle.',
    icon: 'flyer',
  },
  lost_boys_vhs: {
    id: 'lost_boys_vhs',
    name: '“The Lost Boys” VHS Box',
    shortLabel: 'Lost Boys VHS',
    description:
      'A classic blue plastic rental clamshell from Coastal Video. Wait… something folded is rattling inside behind the tape!',
    eagleBanter:
      'Be kind, rewind. And maybe shake the box—that doesn’t sound like magnetic tape.',
    opossumBanter:
      'Open it up, Eagle! Maybe there’s a coupon for garlic bread tucked inside.',
    icon: 'vhs',
    canOpen: true,
    openGrantsItem: 'goose_folded_note',
    openGrantsClue: 'vhs_goose_note',
    openGrantsLetter: 'letter_w',
    openUnlocksLocation: 'harbor',
    openMessage: 'You found the letter “W”!',
    openSubMessage:
      'Tucked behind the rewound tape inside The Lost Boys VHS case is a bold purple cutout letter “W”—pinned straight to your Evidence Board—along with a crimson note pointing down to Santa Cruz Harbor.',
  },
  goose_folded_note: {
    id: 'goose_folded_note',
    name: 'The Goose’s Crimson Note',
    shortLabel: 'Goose Note',
    description:
      'Dramatic purple fountain-pen script: “You know your cinema, Father! Meet the salt-air walrus at the Harbor before dusk. Tell him Act I needs its foghorn. — G.”',
    eagleBanter:
      'He left a review of my detective work inside a vampire movie. I almost respect the craft.',
    opossumBanter:
      'Oh, he’s enjoying himself entirely too much. Best get down to the Harbor before he steals the lighthouse next!',
    icon: 'note',
  },
  brass_harbor_token: {
    id: 'brass_harbor_token',
    name: 'Backstage Harbor Token',
    shortLabel: 'Stage Token',
    description:
      'Engraved with a whale tail and the initials “G.” Captain Salty pressed it into your talon after checking the boardwalk tide.',
    eagleBanter:
      'One brass ticket to whatever mad curtain call is happening down at the Rio Theatre tonight.',
    opossumBanter:
      'Well now, let’s hope there’s a seat cushion. Me tail goes numb on velvet fold-outs.',
    icon: 'token',
  },
  banana: {
    id: 'banana',
    name: 'Curved Yellow Banana',
    shortLabel: 'Banana',
    description:
      'One ripe, suspiciously curved banana—about the exact shape of a Venetian plague-doctor beak.',
    eagleBanter:
      'High in potassium, and surprisingly high in theatrical beak potential.',
    opossumBanter:
      'Hands off me lunch, Eagle! Wait… ye’re *not* gonna eat it, are ye?',
    icon: 'banana',
  },
  balloon: {
    id: 'balloon',
    name: 'Unpopped Party Balloon',
    shortLabel: 'Balloon',
    description:
      'A bright rubber balloon found tucked by the boardwalk breeze. Blow it up for a classic papier-mâché mold!',
    eagleBanter:
      'Sturdy base for a round head shape. Let’s try not to let O’Possum’s whiskers pop it.',
    opossumBanter:
      'I promise nothing! One sneeze and we’re back to square one.',
    icon: 'balloon',
  },
  newspapers: {
    id: 'newspapers',
    name: 'Torn Newspaper Strips',
    shortLabel: 'Newspapers',
    description:
      'Yesterday’s Santa Cruz Beacon ripped into neat soggy-ready ribbons—headlines, crosswords, and local tide charts included.',
    eagleBanter:
      'Nothing disguises a detective quite like the Seabright classifieds.',
    opossumBanter:
      'Look, me pancake recipe’s still readable right on the forehead strip!',
    icon: 'newspapers',
  },
  swim_goggles: {
    id: 'swim_goggles',
    name: 'Beach Swimming Goggles',
    shortLabel: 'Swim Goggles',
    description:
      'Slightly sandy teal goggles rescued from the Santa Cruz shoreline. Just the right shape for dramatic Venetian mask eyeholes.',
    eagleBanter:
      'Keeps out saltwater, fog, and overly suspicious doorman geese.',
    opossumBanter:
      'Oh, ye’ll look *dead* mysterious peeking through those tinted lenses!',
    icon: 'goggles',
  },
  flour_paste: {
    id: 'flour_paste',
    name: 'Gooey Flour Paste',
    shortLabel: 'Paste',
    description:
      'A mason jar of sticky flour-and-water glue mixed fresh for papier-mâché crafting. Smells like elementary school art class.',
    eagleBanter:
      'Equal parts flour, warm water, and classic ’90s adventure game logic.',
    opossumBanter:
      'Don’t lick the spoon, Eagle—last time me tongue stuck to the hymnal.',
    icon: 'paste',
  },
  gold_spray_paint: {
    id: 'gold_spray_paint',
    name: 'Can of Gold Spray Paint',
    shortLabel: 'Gold Spray Paint',
    description:
      'Found tucked under the Santa Cruz train trestles! One rattle of this metallic gold can gives a papier-mâché beak mask true Venetian flair.',
    eagleBanter:
      'Shake well. Nothing says “totally legitimate member of the G.O.G.” like metallic gold.',
    opossumBanter:
      'Mind yer collar, Eagle! Last time I held a rattle can I accidentally gilded me left sneaker.',
    icon: 'spray_paint',
  },
};

export const CLUES: Record<ClueId, ClueEntry> = {
  whale_vanished: {
    id: 'whale_vanished',
    title: 'Day’s Market Whale Head Missing',
    source: 'Santa Cruz Beacon — Front Page',
    summary:
      'The beloved sculpted whale head disappeared off the Seabright mural overnight. A witness spotted a dramatic cape and monocle near dawn.',
    tag: 'Evidence',
  },
  lost_boys_tip: {
    id: 'lost_boys_tip',
    title: 'The Five-Minute Film Tip',
    source: 'Seabright Ave / Day’s Market',
    summary:
      'The whale head makes a famous cameo in the first five minutes of The Lost Boys. Someone left a purple clue pointing to the local video shop.',
    tag: 'Lead',
  },
  vhs_goose_note: {
    id: 'vhs_goose_note',
    title: 'The Letter “W” & Clamshell Note',
    source: '“The Lost Boys” VHS Case',
    summary:
      'Popping open the VHS box uncovered a bold purple cutout letter “W” (pinned to your Evidence Board!) and a note pointing down to Santa Cruz Harbor.',
    tag: 'Theatrical Note',
  },
  harbor_sighting: {
    id: 'harbor_sighting',
    title: 'Whale Silhouette at Dawn',
    source: 'Captain Salty — Santa Cruz Harbor',
    summary:
      'Salty saw a whale head lashed to a handcart rolling uphill toward the Rio Theatre with two bags of glitter and a foghorn.',
    tag: 'Lead',
  },
  rio_marquee_hint: {
    id: 'rio_marquee_hint',
    title: 'Missing Letters on the Rio Marquee',
    source: 'Rio Theatre & Boardwalk Tip',
    summary:
      'The Goose borrowed half the neon marquee letters for tonight’s midnight curtain. All roads lead to the grand opening!',
    tag: 'Theatrical Note',
  },
  play_title_solved: {
    id: 'play_title_solved',
    title: '“The Phantom of Seabright: A Whale of a Tale”',
    source: 'The Goose — Midnight Curtain Call',
    summary:
      'Mystery solved! The Goose never meant any harm—he only borrowed Santa Cruz’s favorite whale head to star in his absurd community theater premiere.',
    tag: 'Play Title',
  },
};

export const LOCATIONS: Record<LocationId, GameLocation> = {
  days_market: {
    id: 'days_market',
    name: 'Day’s Market',
    neighborhood: 'Seabright',
    placesQuery: 'Day\'s Market Seabright Ave Santa Cruz CA',
    tagline: 'Corner grocery & site of the empty whale mural',
    description:
      'Right along Seabright Ave. The ocean-blue mural is still drying in the coastal sun—minus one legendary protruding whale head.',
    sceneImage: ASSETS.sceneDaysMarket,
    sceneTint: '#2b4a5e',
    npcId: 'barnaby',
    phoneNumber: '555-0142',
    startsUnlocked: true,
    unlockHint: 'Already open on your map!',
    hotspots: [
      {
        id: 'whale_wall',
        label: 'Inspect the Empty Whale Wall',
        xPercent: 64,
        yPercent: 40,
        eagleLine:
          'Clean bolts. Whoever took her didn’t break a single stucco tile. They left this purple-stamped flyer jammed behind the pipe.',
        opossumLine:
          'Gentleman banditry! And look at the back: “Check the opening five minutes.” What on earth does that mean?',
        grantsItem: 'whale_flyer',
        grantsClue: 'lost_boys_tip',
        unlocksLocation: 'video_store',
        unlocksPhone: '555-0196',
      },
      {
        id: 'surf_wagon',
        label: 'Check the Surf Station Wagon',
        xPercent: 78,
        yPercent: 74,
        eagleLine:
          'Two wax-crusted longboards, a faded Boardwalk bumper sticker, and zero whales in the back seat.',
        opossumLine:
          'Shame. Would’ve been a grand catch for the parish fish fry.',
      },
    ],
  },
  video_store: {
    id: 'video_store',
    name: 'Coastal Video (Blockbuster Era)',
    neighborhood: 'Seabright',
    placesQuery: 'Soquel Ave Seabright Santa Cruz CA',
    tagline: 'Be kind, rewind — 1996 horror & local classics',
    description:
      'Buzzing fluorescent hum, carpet patterned like blue ocean static, and rows of blue clamshells stretching down the aisle.',
    sceneImage: ASSETS.sceneVideoStore,
    sceneTint: '#23345e',
    npcId: 'ricky',
    phoneNumber: '555-0196',
    startsUnlocked: true,
    unlockHint: 'Already open on your map!',
    hotspots: [
      {
        id: 'local_vhs_rack',
        label: 'Check “Filmed in Santa Cruz” Shelf',
        xPercent: 25,
        yPercent: 42,
        eagleLine:
          'There it is—tucked between two surfing documentaries. The classic blue clamshell for The Lost Boys. And it’s suspiciously rattle-y.',
        opossumLine:
          'Take it to the bench and pop it open from yer satchel, Eagle!',
        grantsItem: 'lost_boys_vhs',
      },
      {
        id: 'crt_counter',
        label: 'Peek at the Return Log',
        xPercent: 52,
        yPercent: 62,
        eagleLine:
          'Last check-in name reads “A. G. Shadow.” Late fee paid in exact change and one stray white feather.',
        opossumLine:
          'The nerve of some birds! At least he rewound it.',
      },
    ],
  },
  record_store: {
    id: 'record_store',
    name: 'Record Store',
    neighborhood: 'West Side',
    placesQuery: 'Streetlight Records Santa Cruz CA',
    tagline: 'Crates of vinyl, cassettes & 1996 Santa Cruz sound',
    description:
      'Warm cardboard sleeves, hand-lettered genre dividers, and Otis spinning crackling local pressings behind the counter.',
    sceneTint: '#5c2431',
    npcId: 'otis',
    phoneNumber: '555-0188',
    startsUnlocked: true,
    unlockHint: 'Already open on your map!',
    hotspots: [
      {
        id: 'soundtrack_bin',
        label: 'Flip Through the Soundtrack Bin',
        xPercent: 34,
        yPercent: 46,
        eagleLine:
          'Found a dog-eared sleeve for The Lost Boys LP. Someone tucked a receipt for purple stage paint right inside the plastic wrap.',
        opossumLine:
          'Ooh, saxophones and spooky organ music! Better ask Otis who snatched the matching spooky soundtrack.',
        grantsClue: 'lost_boys_tip',
      },
      {
        id: 'listening_station',
        label: 'Check the Listening Station',
        xPercent: 72,
        yPercent: 60,
        eagleLine:
          'Headphones are still warm, and a dusty sticker on the turntable reads: “ALL PROPS RETURNED BY SUNDAY — G.”',
        opossumLine:
          'At least the lad has decent taste in vinyl and manners.',
      },
    ],
  },
  harbor: {
    id: 'harbor',
    name: 'Santa Cruz Harbor',
    neighborhood: 'Harbor',
    placesQuery: 'Santa Cruz Harbor CA',
    tagline: 'Foghorns, sailboats, and one very grumpy walrus',
    description:
      'Salt air drifts across the docks where gulls bicker over fries and Captain Salty keeps a sharp eye on the jetty.',
    sceneTint: '#224957',
    npcId: 'salty',
    phoneNumber: '555-0173',
    startsUnlocked: true,
    unlockHint: 'Already open on your East Side map near the water!',
    hotspots: [
      {
        id: 'harbor_dock_post',
        label: 'Check the Damp Mooring Post',
        xPercent: 32,
        yPercent: 62,
        eagleLine:
          'Someone scratched a tiny playbill doodle into the wet paint: a monocle, a whale fin, and an arrow pointing up Soquel to the Rio Theatre.',
        opossumLine:
          'Wait till you show Captain Salty—he’ll groan loud enough to wake Monterey!',
        grantsClue: 'harbor_sighting',
        grantsItem: 'brass_harbor_token',
        unlocksLocation: 'rio_theatre',
      },
      {
        id: 'walton_beacon',
        label: 'Look Out Toward the Lighthouse',
        xPercent: 72,
        yPercent: 36,
        eagleLine:
          'Quiet afternoon across the bay. Whatever theatrical madness is brewing tonight, the whole town is invited.',
        opossumLine:
          'I love this little town, Eagle. Strange as a three-legged seagull, bless it.',
      },
    ],
  },
  rio_theatre: {
    id: 'rio_theatre',
    name: 'The Rio Theatre',
    neighborhood: 'East Side',
    placesQuery: 'Rio Theatre Santa Cruz CA',
    tagline: 'Historic marquee, velvet seats, and midnight mysteries',
    description:
      'Under the glowing neon marquee on Soquel Avenue, the velvet curtain is rustling—and you can hear someone rehearsing dramatic whale noises inside.',
    sceneTint: '#48245e',
    startsUnlocked: true,
    unlockHint: 'Already open on your Midtown map!',
    hotspots: [
      {
        id: 'rio_stage_door',
        label: 'Enter for the Curtain Call',
        xPercent: 50,
        yPercent: 48,
        eagleLine:
          'Time to step into the spotlight, Father O’Possum. Straighten your stole.',
        opossumLine:
          'And hide the butterscotch—the Goose hates crinkling wrappers during Act I!',
        grantsClue: 'rio_marquee_hint',
        unlocksLocation: 'boardwalk',
      },
    ],
  },
  gaggle_lodge: {
    id: 'gaggle_lodge',
    name: 'The Grand Order of the Gaggle',
    neighborhood: 'East Side',
    placesQuery: 'Santa Cruz Masonic Lodge CA',
    tagline: 'Hand signal · Papier-mâché mask · Secret phrase',
    description:
      'Behind the heavy velvet-trimmed door sits the cozy backstage vault where the drama-nerd geese keep the freshly polished Day’s Market Whale Head before opening night.',
    sceneImage: ASSETS.gaggleWhaleRoom,
    sceneTint: '#4b234d',
    startsUnlocked: true,
    unlockHint: 'Already open on your East Side map!',
    hotspots: [
      {
        id: 'whale_head_pedestal',
        label: 'Inspect the Day’s Market Whale Head',
        xPercent: 50,
        yPercent: 50,
        eagleLine:
          'There she is—washed, polished, and dusted with theater glitter. Not a single scratch on her.',
        opossumLine:
          'Bless their silly feathered hearts! Look at her smiling away under those cardboard clouds.',
      },
      {
        id: 'prop_clipboard',
        label: 'Check the Prop Return Clipboard',
        xPercent: 84,
        yPercent: 62,
        eagleLine:
          '“Borrower: Grand Order of the Gaggle. Item: One (1) Seabright Whale Head. Return Date: Sunday before noon—freshly waxed.”',
        opossumLine:
          'Ha! The most polite landmark borrowers in Santa Cruz County.',
      },
    ],
  },
  boardwalk: {
    id: 'boardwalk',
    name: 'The Boardwalk',
    neighborhood: 'West Side',
    placesQuery: 'Santa Cruz Beach Boardwalk CA',
    tagline: 'Roller coaster lights, cotton candy, and salt spray',
    description:
      'The Giant Dipper clatters above the arcade bells right beside the beach. Rumor says the Goose borrowed a roll of prize tickets for his intermission raffle.',
    sceneTint: '#633329',
    startsUnlocked: true,
    unlockHint: 'Already open at the bottom of Midtown!',
    hotspots: [
      {
        id: 'boardwalk_flyer',
        label: 'Inspect the Arcade Corkboard',
        xPercent: 56,
        yPercent: 46,
        eagleLine:
          'Pinned right beside a faded Lost Boys postcard: “TONIGHT AT MIDNIGHT — ALL WHALES RETURNED UNHARMED.”',
        opossumLine:
          'Well thank goodness! The folks at Day’s Market can rest easy.',
      },
    ],
  },
  train_trestles: {
    id: 'train_trestles',
    name: 'Train Trestles',
    neighborhood: 'Harbor',
    placesQuery: 'San Lorenzo River Railroad Trestle Santa Cruz CA',
    tagline: 'Wooden railroad bridge above the sandy beach & river mouth',
    description:
      'Sunlight slashes through the heavy trestle beams above the San Lorenzo river mouth. A few theatrical feathers—and something shiny—glint right underneath the arches.',
    sceneTint: '#3d3326',
    startsUnlocked: true,
    unlockHint: 'Already open at the bottom of Midtown!',
    hotspots: [
      {
        id: 'trestles_spray_can',
        label: 'Look Under the Train Trestles',
        xPercent: 48,
        yPercent: 60,
        eagleLine:
          'Score—a nearly full can of metallic Gold Spray Paint tucked behind a piling! Just what our papier-mâché beak mask needs.',
        opossumLine:
          'Oh, we’ll be the shiniest faux-geese in all of Santa Cruz, Eagle! Into the satchel it goes!',
        grantsItem: 'gold_spray_paint',
      },
      {
        id: 'trestles_river_view',
        label: 'Check the River Mouth',
        xPercent: 74,
        yPercent: 38,
        eagleLine:
          'Quiet view straight across to the Giant Dipper. The whole town feels like a postcard from ’96.',
        opossumLine:
          'Nothing beats sea breeze and creaky old bridge timbers.',
      },
    ],
  },
  the_wharf: {
    id: 'the_wharf',
    name: 'The Wharf',
    neighborhood: 'Seabright',
    placesQuery: 'Santa Cruz Wharf CA',
    tagline: 'Wooden planks, barking sea lions, and chowder steam',
    description:
      'Old timber pilings creak over Monterey Bay while sea lions sunbathe below the railings and salt wind sweeps past the bait shops.',
    sceneTint: '#2b4a5e',
    startsUnlocked: true,
    unlockHint: 'Already open at the bottom-left of Midtown!',
    hotspots: [
      {
        id: 'wharf_railings',
        label: 'Peek Over the Sea Lion Railings',
        xPercent: 48,
        yPercent: 56,
        eagleLine:
          'Half a dozen fat sea lions barking like grumpy stage directors—none of them wearing a monocle, though.',
        opossumLine:
          'Bless ’em! They sound just like the parish choir before coffee.',
      },
    ],
  },
  surf_bowl: {
    id: 'surf_bowl',
    name: 'Surf Bowl',
    neighborhood: 'Seabright',
    placesQuery: 'Surf Bowl Santa Cruz CA',
    tagline: 'Retro lanes, neon waves, and rented two-tone shoes',
    description:
      'Classic Santa Cruz bowling lanes humming with clattering pins, warm pretzel butter, and 1996 arcade chimes right up from the wharf.',
    sceneTint: '#3e2d5c',
    startsUnlocked: true,
    unlockHint: 'Already open above The Wharf in Midtown!',
    hotspots: [
      {
        id: 'surf_bowl_scoreboard',
        label: 'Check the Lane 4 Scoresheet',
        xPercent: 52,
        yPercent: 48,
        eagleLine:
          'Someone bowled under the initials “G.O.G.” — three strikes, two gutters, and a doodle of a top hat.',
        opossumLine:
          'Bet those webbed feet give him mighty fine follow-through!',
      },
    ],
  },
  surf_shop: {
    id: 'surf_shop',
    name: 'Surf Shop',
    neighborhood: 'West Side',
    placesQuery: 'Steamer Lane Supply Santa Cruz CA',
    tagline: 'Fresh wax, neoprene wetsuits, and West Side swell charts',
    description:
      'Pine rafters lined with bright twin-fin boards, coconut surf wax, and sun-faded stickers from every break along the coast.',
    sceneTint: '#235963',
    startsUnlocked: true,
    unlockHint: 'Already open on your West Side map!',
    hotspots: [
      {
        id: 'surf_shop_rack',
        label: 'Inspect the Swimwear & Goggles Bin',
        xPercent: 50,
        yPercent: 52,
        eagleLine:
          'Coconut wax, bright yellow fins, and a chalk sign reading: “Swell up at dusk — watch for theatrical geese near the cliff.”',
        opossumLine:
          'Smells like summer vacation in here, Eagle!',
      },
    ],
  },
  disc_golf_course: {
    id: 'disc_golf_course',
    name: 'Disc Golf Course',
    neighborhood: 'Seabright',
    placesQuery: 'DeLaveaga Disc Golf Course Santa Cruz CA',
    tagline: 'DeLaveaga pines, clanking chains, and downhill views',
    description:
      'High above Midtown under towering oaks and redwoods, the famous DeLaveaga Disc Golf Course echoes with rattling basket chains and quiet mountain breezes.',
    sceneTint: '#2b4730',
    startsUnlocked: true,
    unlockHint: 'Scroll high up into the Midtown hills!',
    hotspots: [
      {
        id: 'top_of_world_tee',
        label: 'Check the Top of the World Basket',
        xPercent: 52,
        yPercent: 48,
        eagleLine:
          'You can see Monterey Bay clear past the Boardwalk from up here. Someone left a purple golf disc signed “FORE! — G.”',
        opossumLine:
          'Well bless my spectacles—even birds throw par on this hillside!',
      },
    ],
  },
  mystery_spot: {
    id: 'mystery_spot',
    name: 'The Mystery Spot',
    neighborhood: 'Seabright',
    placesQuery: 'The Mystery Spot Santa Cruz CA',
    tagline: 'Crooked shacks, giant redwoods, and questionable gravity',
    description:
      'Way up in the redwood forest, yellow bumper stickers bloom on every station wagon and water appears to roll stubbornly uphill inside a tilted wooden cabin.',
    sceneTint: '#2d3b29',
    startsUnlocked: true,
    unlockHint: 'Scroll way up into the redwood mountains above DeLaveaga!',
    hotspots: [
      {
        id: 'mystery_shack_wall',
        label: 'Peek Inside the Tilted Shack',
        xPercent: 50,
        yPercent: 52,
        eagleLine:
          'Either gravity is taking a Saturday off or my left shoe just got taller. Someone chalked a tiny goose footprint right on the tilted beam.',
        opossumLine:
          'Whoa there, Eagle! My knees say downhill, my ears say uphill, and my tummy says pretzel!',
      },
    ],
  },
  west_cliff: {
    id: 'west_cliff',
    name: 'Lighthouse',
    neighborhood: 'East Side',
    placesQuery: 'Walton Lighthouse Santa Cruz CA',
    tagline: 'Golden cliffs, surf breaks, and quiet town views',
    description:
      'Waves roll under the jetty below the brick lighthouse. Everyone always talked about leaving this town—until they stood right here.',
    sceneTint: '#2c4654',
    unlockHint: 'The Lighthouse is closed off for now—you can’t head down there yet.',
    hotspots: [
      {
        id: 'lighthouse_bench',
        label: 'Sit on the Cliff Bench for a Moment',
        xPercent: 48,
        yPercent: 55,
        eagleLine:
          'Whole town stretches out like a postcard from ’96. Strange place. Good place.',
        opossumLine:
          'Never a dull Tuesday with a goose on the loose, eh, Father?',
      },
    ],
  },
};

export const DIRECTORY: DirectoryEntry[] = [
  {
    number: '555-0142',
    name: 'Day’s Market',
    subtitle: 'Barnaby · Seabright Ave',
    npcId: 'barnaby',
  },
  {
    number: '555-0196',
    name: 'Coastal Video',
    subtitle: 'Rooster · New Releases',
    npcId: 'ricky',
  },
  {
    number: '555-0188',
    name: 'Record Store',
    subtitle: 'Otis · Vinyl & Cassettes',
    npcId: 'otis',
  },
  {
    number: '555-0173',
    name: 'Harbor Watch',
    subtitle: 'Captain Salty · Dock B',
    npcId: 'salty',
  },
  {
    number: '555-0100',
    name: 'St. Brendan’s Parish',
    subtitle: 'Answering Machine (1996)',
    isMachine: true,
    machineMessage:
      'BEEP! “Hi, Father Eagle, this is Mrs. Callahan. Did you see the Beacon?! Someone walked off with the Day’s Market whale head! Also, bring cinnamon rolls to bingo.”',
    machineOpossum:
      'Bless Mrs. Callahan. If the whale shows up, we’re serving cinnamon rolls out of its blowhole.',
  },
];

export const BOARD_LETTERS: Record<BoardLetterId, BoardLetterEntry> = {
  letter_w: {
    id: 'letter_w',
    letter: 'W',
    source: '“The Lost Boys” VHS Case',
    locationLabel: 'Coastal Video · Seabright',
    note: 'A crisp purple magazine-cutout “W” tucked right behind the rewound tape. Smells faintly of popcorn and stage chalk.',
    eagleLine:
      'One letter down. Whatever this goose is spelling out, he wants us pinning it right on the parish corkboard.',
    opossumLine:
      'A “W”! Could it stand for Whale? Or Waffle? Lord knows I’d solve a crime faster for waffles.',
    tiltDeg: -4,
    slotIndex: 0,
  },
};

export const MAP_REGIONS: { id: string; label: string; query: string; zoom: number }[] = [
  { id: 'seabright', label: 'Seabright Ave', query: 'Seabright Ave Santa Cruz CA', zoom: 15 },
  { id: 'east', label: 'East Side & Rio', query: 'Rio Theatre Soquel Ave Santa Cruz CA', zoom: 15 },
  { id: 'harbor', label: 'Harbor', query: 'Santa Cruz Harbor CA', zoom: 15 },
  { id: 'west', label: 'Boardwalk & West Cliff', query: 'Santa Cruz Beach Boardwalk CA', zoom: 14 },
];
