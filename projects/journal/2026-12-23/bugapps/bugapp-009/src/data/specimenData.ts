export interface LegSpec {
  id: string;
  code: string;
  label: string;
  side: 'left' | 'right' | 'center';
  isNinth?: boolean;
  /** Base hip attachment point on a 400x400 plate centered at (200, 195) */
  hipX: number;
  hipY: number;
  /** Angle in degrees (0 = right, 90 = down, -90 = up, 180 = left) */
  angleDeg: number;
  femurLen: number;
  tibiaLen: number;
  tarsusLen: number;
  bendDir: 1 | -1;
  role: string;
  note: string;
}

export const SPIDER_LEGS: LegSpec[] = [
  {
    id: 'L1',
    code: 'I',
    label: 'Leg I (Left Front)',
    side: 'left',
    hipX: 181,
    hipY: 162,
    angleDeg: -130,
    femurLen: 56,
    tibiaLen: 52,
    tarsusLen: 26,
    bendDir: -1,
    role: 'Primary Feeler & Reach',
    note: 'Taps suspicious dust motes and tests the dampness of window sills before committing.',
  },
  {
    id: 'L2',
    code: 'II',
    label: 'Leg II (Left Fore)',
    side: 'left',
    hipX: 175,
    hipY: 176,
    angleDeg: -158,
    femurLen: 54,
    tibiaLen: 50,
    tarsusLen: 24,
    bendDir: -1,
    role: 'Steering & Grip',
    note: 'Provides brisk lateral turning torque whenever a breeze interrupts a silk shortcut.',
  },
  {
    id: 'L3',
    code: 'III',
    label: 'Leg III (Left Mid)',
    side: 'left',
    hipX: 174,
    hipY: 192,
    angleDeg: 172,
    femurLen: 46,
    tibiaLen: 42,
    tarsusLen: 22,
    bendDir: 1,
    role: 'Pivot Stabilizer',
    note: 'Shortest leg on the port side. Quietly bears the heaviest share of turning loads.',
  },
  {
    id: 'L4',
    code: 'IV',
    label: 'Leg IV (Left Rear)',
    side: 'left',
    hipX: 179,
    hipY: 207,
    angleDeg: 136,
    femurLen: 58,
    tibiaLen: 54,
    tarsusLen: 26,
    bendDir: 1,
    role: 'Line Tension & Anchor',
    note: 'Combs dragline silk with patient precision and anchors every forward sprint.',
  },
  {
    id: 'R1',
    code: 'I′',
    label: 'Leg V (Right Front)',
    side: 'right',
    hipX: 219,
    hipY: 162,
    angleDeg: -50,
    femurLen: 56,
    tibiaLen: 52,
    tarsusLen: 26,
    bendDir: 1,
    role: 'Primary Feeler & Reach',
    note: 'Identical twin to Leg I, though noticeably more enthusiastic about climbing picture frames.',
  },
  {
    id: 'R2',
    code: 'II′',
    label: 'Leg VI (Right Fore)',
    side: 'right',
    hipX: 225,
    hipY: 176,
    angleDeg: -22,
    femurLen: 54,
    tibiaLen: 50,
    tarsusLen: 24,
    bendDir: 1,
    role: 'Steering & Grip',
    note: 'Balances the starboard arc and occasionally waves hello at passing moths.',
  },
  {
    id: 'R3',
    code: 'III′',
    label: 'Leg VII (Right Mid)',
    side: 'right',
    hipX: 226,
    hipY: 192,
    angleDeg: 8,
    femurLen: 46,
    tibiaLen: 42,
    tarsusLen: 22,
    bendDir: -1,
    role: 'Pivot Stabilizer',
    note: 'Acts as a dependable shock absorber when hopping down from kitchen molding.',
  },
  {
    id: 'R4',
    code: 'IV′',
    label: 'Leg VIII (Right Rear)',
    side: 'right',
    hipX: 221,
    hipY: 207,
    angleDeg: 44,
    femurLen: 58,
    tibiaLen: 54,
    tarsusLen: 26,
    bendDir: -1,
    role: 'Line Tension & Anchor',
    note: 'Historically the final leg on the blueprint — until Tuesday morning.',
  },
  {
    id: 'L9',
    code: 'IX',
    label: 'Leg IX (The Ninth Leg)',
    side: 'center',
    isNinth: true,
    hipX: 200,
    hipY: 214,
    angleDeg: 78,
    femurLen: 54,
    tibiaLen: 54,
    tarsusLen: 30,
    bendDir: -1,
    role: 'Counterweight, Kickstand & Conductor',
    note: 'Emerged slightly right of centerline with zero warning. Gives the spider an odd-numbered silhouette, a spare metronome, and an uncanny knack for balancing on smooth matte Bug Balls.',
  },
];

export interface AnatomyRegion {
  id: string;
  label: string;
  accession: string;
  x: number;
  y: number;
  summary: string;
  measurements: { key: string; value: string }[];
  fieldNote: string;
  segments?: string[];
}

export const ANATOMY_REGIONS: AnatomyRegion[] = [
  {
    id: 'leg-ix',
    label: 'Leg IX (The Ninth Leg)',
    accession: 'Specimen Part 09',
    x: 245,
    y: 298,
    summary:
      'An unscheduled, fully articulated appendage sprouting from the rear margin of the cephalothorax. Unlike the symmetrical pairs I–VIII, Leg IX carries a slightly elongated tarsus for fine balance work.',
    measurements: [
      { key: 'Total Reach', value: '13.8 mm' },
      { key: 'Exit Bearing', value: '78° dorsal-aft' },
      { key: 'Segments', value: '7 articulated' },
      { key: 'Symmetry Partner', value: 'None (soloist)' },
    ],
    fieldNote:
      'Rather than stumbling over an odd number of feet, the specimen quickly promoted Leg IX to rear kickstand, silk bookmark, and occasional conductor’s baton.',
    segments: ['Coxa', 'Trochanter', 'Femur', 'Patella', 'Tibia', 'Metatarsus', 'Tarsus'],
  },
  {
    id: 'cephalothorax',
    label: 'Cephalothorax (Prosoma)',
    accession: 'Specimen Part 01',
    x: 200,
    y: 175,
    summary:
      'The fused head-and-thorax shield that normally houses sockets for exactly eight walking legs. On BUGAPP-009, a small extra collar formed quietly behind the fourth right coxa.',
    measurements: [
      { key: 'Length', value: '4.6 mm' },
      { key: 'Width', value: '3.9 mm' },
      { key: 'Leg Sockets', value: '9 (8 + 1)' },
      { key: 'Carapace Flex', value: '+11% aft' },
    ],
    fieldNote:
      'The carapace widened by barely half a millimeter to accommodate the extra socket — proof that great engineering often hides inside small revisions.',
  },
  {
    id: 'eyes',
    label: 'Ocular Cluster',
    accession: 'Specimen Part 02',
    x: 200,
    y: 147,
    summary:
      'Eight simple eyes arranged in two neat curved rows along the forward brow. Despite growing a ninth leg, the specimen kept a strictly traditional count of eight eyes.',
    measurements: [
      { key: 'Eye Count', value: '8 (unchanged)' },
      { key: 'Forward Arc', value: '210°' },
      { key: 'Favorite Target', value: 'Lint & Bug Balls' },
      { key: 'Blink Rate', value: '0 / min' },
    ],
    fieldNote:
      'Observers sometimes swear the outer pair blinks in disbelief whenever Leg IX volunteers to scratch behind the pedicel.',
  },
  {
    id: 'ganglion',
    label: 'Auxiliary Ganglion (Hypothetical)',
    accession: 'Specimen Part 03',
    x: 204,
    y: 202,
    summary:
      'A playful theoretical nerve junction tucked near the pedicel waist. It acts like a tiny tempo translator, converting a four-beat walk into a five-beat shuffle without crashing the rest of the legs.',
    measurements: [
      { key: 'Offset Delay', value: '42 ms' },
      { key: 'Preferred Meter', value: '5/4 or Waltz' },
      { key: 'Temperament', value: 'Syncopated' },
      { key: 'Cost to Study', value: '0.00' },
    ],
    fieldNote:
      'If eight legs march to a drum, Leg IX quietly taps the rimshot on the off-beat.',
  },
  {
    id: 'abdomen',
    label: 'Abdomen (Opisthosoma)',
    accession: 'Specimen Part 04',
    x: 200,
    y: 256,
    summary:
      'Soft, rounded posterior chamber carrying silk glands and spinnerets. Its subtle forward counterweight keeps the specimen upright when the extra limb lifts into the air.',
    measurements: [
      { key: 'Length', value: '6.8 mm' },
      { key: 'Width', value: '5.1 mm' },
      { key: 'Silk Spools', value: '6 spinnerets' },
      { key: 'Center Shift', value: '+2.3 mm right' },
    ],
    fieldNote:
      'Notice how the entire body leans gently by 3 degrees to the left during rest — an effortless counter-balance to Leg IX.',
  },
  {
    id: 'octet',
    label: 'Standard Octet (Legs I–VIII)',
    accession: 'Specimen Part 05',
    x: 130,
    y: 152,
    summary:
      'The classic four left and four right legs that every arachnid textbook expects. Here they operate in tight diagonal pairs while diplomatically making room for their newest neighbor.',
    measurements: [
      { key: 'Classic Count', value: '8 limbs' },
      { key: 'Mean Span', value: '27.4 mm' },
      { key: 'Base Angle', value: '45° (now 52.5°)' },
      { key: 'Morale', value: 'Puzzled but kind' },
    ],
    fieldNote:
      'Legs IV and VIII initially filed polite complaints about elbow room, then realized Leg IX takes the night shift on web vibrations.',
  },
];

export interface GrowthStage {
  id: string;
  label: string;
  shortLabel: string;
  day: number;
  lengthScale: number;
  curlFactor: number;
  angleDeg: number;
  caption: string;
}

export const GROWTH_STAGES: GrowthStage[] = [
  {
    id: 'bud',
    label: 'Day 1: Tiny Bud',
    shortLabel: 'Day 1',
    day: 1,
    lengthScale: 0.28,
    curlFactor: 1.8,
    angleDeg: 95,
    caption: 'Barely a comma of azure tucked beneath the waist. Nobody notices yet — not even the spider.',
  },
  {
    id: 'unfolding',
    label: 'Day 4: Unfolding',
    shortLabel: 'Day 4',
    day: 4,
    lengthScale: 0.62,
    curlFactor: 1.35,
    angleDeg: 86,
    caption: 'Unfurling like a fern in slow motion. First tentative tap on the kitchen windowsill recorded at dusk.',
  },
  {
    id: 'full',
    label: 'Day 9: Full Reach',
    shortLabel: 'Day 9',
    day: 9,
    lengthScale: 1.0,
    curlFactor: 1.0,
    angleDeg: 78,
    caption: 'Matches the standard rear pair segment for segment. The famous BUGAPP-009 silhouette is complete.',
  },
  {
    id: 'freelance',
    label: 'Day 14: Freelance',
    shortLabel: 'Day 14',
    day: 14,
    lengthScale: 1.24,
    curlFactor: 0.82,
    angleDeg: 66,
    caption: 'A bit taller than strictly necessary, proudly conducting phantom orchestras and testing smooth matte Bug Balls.',
  },
];

export type GaitId = 'classic8' | 'waltz9' | 'prog54' | 'hover';

export interface GaitMode {
  id: GaitId;
  label: string;
  shortLabel: string;
  dutyCycle: number;
  summary: string;
  /** Phase offset (0..1) for each leg id */
  phases: Record<string, number>;
  ninthGrounded: boolean;
}

export const GAIT_MODES: GaitMode[] = [
  {
    id: 'classic8',
    label: 'Classic 8 + Guest',
    shortLabel: 'Classic 8',
    dutyCycle: 0.52,
    summary:
      'Alternating tetrapod rhythm for Legs I–VIII (four down, four up). Leg IX politely taps half a beat behind the rear anchor.',
    phases: {
      L1: 0.0,
      R2: 0.0,
      L3: 0.0,
      R4: 0.0,
      R1: 0.5,
      L2: 0.5,
      R3: 0.5,
      L4: 0.5,
      L9: 0.25,
    },
    ninthGrounded: true,
  },
  {
    id: 'waltz9',
    label: 'Nine-Step Waltz',
    shortLabel: '3/4 Waltz',
    dutyCycle: 0.38,
    summary:
      'Divides nine limbs evenly into three crisp tripods — one-two-three, one-two-three. Mathematically symmetric, delightfully bouncy.',
    phases: {
      L1: 0.0,
      R3: 0.0,
      L4: 0.0,
      R1: 0.333,
      L2: 0.333,
      L9: 0.333,
      L3: 0.666,
      R2: 0.666,
      R4: 0.666,
    },
    ninthGrounded: true,
  },
  {
    id: 'prog54',
    label: 'Alternating 5/4',
    shortLabel: '5/4 Shuffle',
    dutyCycle: 0.56,
    summary:
      'Five planted legs trade off against four swinging legs. Leg IX leads the odd-numbered downbeat with unwavering confidence.',
    phases: {
      L1: 0.0,
      R2: 0.1,
      L3: 0.2,
      R4: 0.3,
      L9: 0.05,
      R1: 0.55,
      L2: 0.65,
      R3: 0.75,
      L4: 0.85,
    },
    ninthGrounded: true,
  },
  {
    id: 'hover',
    label: 'Polite Hover',
    shortLabel: 'Hover IX',
    dutyCycle: 0.5,
    summary:
      'Eight legs handle the floor while Leg IX remains lofted in the air, sweeping gracefully in time like a tiny blue metronome.',
    phases: {
      L1: 0.0,
      R2: 0.0,
      L3: 0.0,
      R4: 0.0,
      R1: 0.5,
      L2: 0.5,
      R3: 0.5,
      L4: 0.5,
      L9: 0.0,
    },
    ninthGrounded: false,
  },
];

export interface LegendChapter {
  id: string;
  num: string;
  title: string;
  subtitle: string;
  emblem: 'thread' | 'metronome' | 'constellation' | 'wheel';
  paragraphs: string[];
  pullQuote?: string;
  footnote: string;
}

export const LEGEND_CHAPTERS: LegendChapter[] = [
  {
    id: 'tuesday',
    num: '01',
    title: 'The Tuesday Anomaly',
    subtitle: 'How an ordinary corner spider discovered a spare limb',
    emblem: 'thread',
    paragraphs: [
      'Every field guide printed before Tuesday agreed on one comfortable rule: count to eight, draw a line, and call it a spider. That arrangement held peacefully across attics, cedar fences, and dusty reading lamps until specimen BUGAPP-009 woke from a perfectly normal nap with one extra blueprint line still wet on the drafting table.',
      'Nobody heard a thunderclap. No strange potion was spilled near the sugar bowl. Instead, behind the fourth right socket, a polite sapphire limb simply uncurled, stretched once against the morning glass, and began wondering what nine feels like on oak flooring.',
      'The spider tried counting on its fingers twice. Both times, it ran out of symmetry and started laughing — or whatever quiet vibration spiders perform when they realize they now own an odd number of socks.',
    ],
    footnote: 'Cataloged in Release 009 of the 000–999 series, between an ambitious ladybug and a suspiciously polite moth.',
  },
  {
    id: 'theories',
    num: '02',
    title: 'Three Rival Theories',
    subtitle: 'Porch-chair scholars weigh in on the spare appendage',
    emblem: 'metronome',
    paragraphs: [
      'The Extra Thread Theory argues that the spider accidentally spun a structural guy-wire too close to home, admired how steady it looked, and decided to keep it attached permanently. Advocates point to the leg’s tidy geometry and fondness for right angles.',
      'The Spare Shoe Theory is simpler: every creature who rushes through life eventually misplaces one step. Having a ninth leg means eight are always ready for the road while one waits backstage holding a cup of imaginary tea.',
      'Finally, the Metronome Hypothesis claims the spider just wanted to play music in 3/4 time. With eight legs you are stuck marching in fours; with nine, the whole ceiling turns into a ballroom.',
    ],
    footnote: 'None of the three theories require funding, subscriptions, or peer-reviewed paperwork.',
  },
  {
    id: 'folklore',
    num: '03',
    title: 'Porch-Lamp Folklore',
    subtitle: 'Small omens collected from rafters and garden gates',
    emblem: 'constellation',
    paragraphs: [
      'Old hardware-store keepers say a nine-legged spider only moves into workshops where the pencils are sharpened and the loose screws are sorted by size. If you see one pausing on a ruler, it is probably admiring the millimeter marks.',
      'Sailors never saw one at sea, though a lighthouse painter once swore a spider lent him its ninth leg to steady a trembling plumb bob in a winter gale. He left a blue chalk dot on the windowsill every October afterward.',
      'And when the spider meets a smooth matte Bug Ball — strictly #0080FF, strictly faceless and limbless — tradition says it climbs aboard, drops Leg IX like a gentle anchor, and simply rolls toward the sunniest corner of the floor.',
    ],
    footnote: 'No arachnids were charged admission during the collection of these stories.',
  },
  {
    id: 'moral',
    num: '04',
    title: 'The Moral of Free Bugs',
    subtitle: 'Why nine legs belong to everybody with zero strings attached',
    emblem: 'wheel',
    paragraphs: [
      'In an era where almost everything asks for a sign-in, a password, a monthly tier, or a tracking cookie, the ninth leg stands for the unscheduled extra that shows up purely because it is delightful. No checkout line. No unlock code. No premium gait pack.',
      'You can count every leg from I to IX, bend the timing into a waltz, roll the matte blue Bug Ball down a twenty-degree slope, and leave without leaving your email behind. Curiosity has no turnstile.',
    ],
    pullQuote: 'Bugs are free !!!',
    footnote: 'Official motto of BUGAPP-009 and the full 000–999 series. Exact punctuation preserved.',
  },
];

export const SERIES_NEIGHBORS: Record<number, { title: string; tag: string }> = {
  0: { title: 'The Seed Release', tag: 'Origin' },
  1: { title: 'First Footstep', tag: 'Archive Slot' },
  2: { title: 'Twin Feelers', tag: 'Archive Slot' },
  3: { title: 'Tripod Logic', tag: 'Archive Slot' },
  4: { title: 'Four-Corner Draft', tag: 'Archive Slot' },
  5: { title: 'Five-Beat Note', tag: 'Archive Slot' },
  6: { title: 'Hexapod Echo', tag: 'Archive Slot' },
  7: { title: 'Seven Bridges', tag: 'Archive Slot' },
  8: { title: 'Classic Octet', tag: 'Previous' },
  9: { title: 'The Ninth Leg', tag: 'Current Release' },
  10: { title: 'Double Digits', tag: 'Next Slot' },
  99: { title: 'Century Marker', tag: 'Milestone' },
  500: { title: 'Series Midpoint', tag: 'Milestone' },
  999: { title: 'Final Slot', tag: 'Horizon' },
};

export function formatBugappCode(num: number): string {
  return `BUGAPP-${String(num).padStart(3, '0')}`;
}
