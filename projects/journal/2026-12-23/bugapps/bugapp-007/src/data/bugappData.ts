export type MissionCategory = 'recon' | 'infiltration' | 'escort' | 'recovery';

export interface MissionObjective {
  id: string;
  label: string;
}

export interface Mission {
  id: string;
  number: string;
  codename: string;
  title: string;
  category: MissionCategory;
  location: string;
  difficulty: 'Standard' | 'Elevated' | 'High';
  duration: string;
  gadgetId: string;
  summary: string;
  coverStory: string;
  briefing: string;
  objectives: MissionObjective[];
  routePoints: Array<{ x: number; y: number }>;
  activeNodeIndex: number;
  coordinates: string;
}

export interface GadgetSpec {
  label: string;
  value: string;
}

export interface Gadget {
  id: string;
  code: string;
  name: string;
  role: string;
  summary: string;
  description: string;
  fieldNotes: string;
  deployment: string;
  schematicType: 'chassis' | 'shield' | 'ring' | 'anchor' | 'lens';
  specs: GadgetSpec[];
  colSpan?: 'wide' | 'normal';
}

export interface DossierParagraph {
  text: string;
  redactedText?: string;
}

export interface Dossier {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  reference: string;
  filingDate: string;
  clearance: string;
  paragraphs: DossierParagraph[];
  facts: Array<{ label: string; value: string }>;
  stampLabel: string;
}

export const SERIES_MIN = 0;
export const SERIES_MAX = 999;
export const SERIES_TOTAL = 1000;
export const CURRENT_RELEASE = 7;

export function formatBugappCode(num: number): string {
  return `BUGAPP-${String(Math.max(0, Math.min(999, num))).padStart(3, '0')}`;
}

export const MISSIONS: Mission[] = [
  {
    id: 'operation-crumble',
    number: '01',
    codename: 'Operation Crumble',
    title: 'Intercept the Morning Toast Route',
    category: 'recovery',
    location: 'Countertop Sector B',
    difficulty: 'Standard',
    duration: '12 min',
    gadgetId: 'chassis-mk7',
    summary: 'Cross the marble expanse before the kettle whistles and secure the stray brioche coordinates.',
    coverStory: 'Just a remarkably calm blue sphere resting beside the butter dish.',
    briefing:
      'At 07:14 local time, a high-value crumb trail appears between the toaster housing and the fruit bowl. Agent 007 must roll silently along the grout line, avoid the sudden shadow of the bread knife, and return with an exact perimeter reading.',
    objectives: [
      { id: 'oc-1', label: 'Wait until the toaster lever resets' },
      { id: 'oc-2', label: 'Verify clear passage behind the ceramic mug' },
      { id: 'oc-3', label: 'Log crumb coordinates without leaving skid marks' },
    ],
    routePoints: [
      { x: 24, y: 112 },
      { x: 76, y: 92 },
      { x: 138, y: 100 },
      { x: 194, y: 54 },
      { x: 256, y: 40 },
    ],
    activeNodeIndex: 3,
    coordinates: '41.07 N · 00.70 W',
  },
  {
    id: 'quiet-carpet',
    number: '02',
    codename: 'The Quiet Carpet',
    title: 'Traverse the Long-Pile Corridor',
    category: 'infiltration',
    location: 'Hallway Runner',
    difficulty: 'Elevated',
    duration: '18 min',
    gadgetId: 'whisper-ring',
    summary: 'Navigate dense wool fibers in complete acoustic silence while the house cat naps by the radiator.',
    coverStory: 'An ordinary stray marble with impeccable posture and no limbs to tangle.',
    briefing:
      'Thick woven rugs swallow speed and expose careless movement. Using the Acoustic Whisper Ring, keep surface rumble below audible feline thresholds and slip beneath the lounge door draft strip before twilight.',
    objectives: [
      { id: 'qc-1', label: 'Map the flattened furniture track along the west wall' },
      { id: 'qc-2', label: 'Pause three seconds at the sunlit square' },
      { id: 'qc-3', label: 'Reach the brass doorstop without waking the lookout' },
    ],
    routePoints: [
      { x: 22, y: 42 },
      { x: 74, y: 66 },
      { x: 132, y: 56 },
      { x: 178, y: 106 },
      { x: 258, y: 96 },
    ],
    activeNodeIndex: 2,
    coordinates: '18.22 N · 04.07 E',
  },
  {
    id: 'under-fridge',
    number: '03',
    codename: 'Shadow Under the Fridge',
    title: 'Survey the Lost Ice Cube Vault',
    category: 'recon',
    location: 'Appliance Sub-Level',
    difficulty: 'High',
    duration: '24 min',
    gadgetId: 'dossier-lens',
    summary: 'Chart the dust archipelago behind the cooling grille and catalog three missing bottle caps.',
    coverStory: 'Deep matte finish #0080FF blends into cool appliance shadow.',
    briefing:
      'Few crawl agents ever return from beneath the compressor housing with legible notes. Glide low beneath the kickplate, confirm air vent clearance, and inventory every forgotten magnet before the compressor hum shifts pitch.',
    objectives: [
      { id: 'uf-1', label: 'Sweep past the left leveling foot' },
      { id: 'uf-2', label: 'Photograph the dust ridge with the pocket lens' },
      { id: 'uf-3', label: 'Extract cleanly via the baseboard gap' },
    ],
    routePoints: [
      { x: 30, y: 108 },
      { x: 96, y: 108 },
      { x: 96, y: 44 },
      { x: 204, y: 44 },
      { x: 250, y: 78 },
    ],
    activeNodeIndex: 4,
    coordinates: '09.00 S · 11.42 W',
  },
  {
    id: 'skyfall-sill',
    number: '04',
    codename: 'Skyfall on the Sill',
    title: 'Evening Watch Over the Balcony',
    category: 'recon',
    location: 'North Window Ledge',
    difficulty: 'Elevated',
    duration: '15 min',
    gadgetId: 'vent-anchor',
    summary: 'Hold position along the painted timber ledge during a cross-breeze and relay garden intel.',
    coverStory: 'Weighted internal core keeps the smooth sphere steady in gusts.',
    briefing:
      'The upper sill commands an uninterrupted view of the terrace and potted rosemary. Engage the Magnetic Vent Anchor near the brass casement latch, observe patio lantern timing, and descend before the rain awning retracts.',
    objectives: [
      { id: 'ss-1', label: 'Confirm dry paint traction along the inner track' },
      { id: 'ss-2', label: 'Anchor adjacent to the left hinge bolt' },
      { id: 'ss-3', label: 'Record sunset angle at 19:40 sharp' },
    ],
    routePoints: [
      { x: 24, y: 98 },
      { x: 78, y: 74 },
      { x: 140, y: 44 },
      { x: 206, y: 44 },
      { x: 256, y: 84 },
    ],
    activeNodeIndex: 2,
    coordinates: '52.14 N · 00.19 E',
  },
  {
    id: 'from-pantry',
    number: '05',
    codename: 'From Pantry With Love',
    title: 'Escort the Cinnamon Tin',
    category: 'escort',
    location: 'Middle Shelf 03',
    difficulty: 'Standard',
    duration: '10 min',
    gadgetId: 'matte-shield',
    summary: 'Observe spice jar rotation schedules and verify every lid remains sealed against humidity.',
    coverStory: 'Completely unremarkable matte blue accent beside the cobalt tea caddy.',
    briefing:
      'Every Friday the dry-goods shelf undergoes unpredictable reshuffling. Maintain visual cover next to the ceramic salt jar using the Chromatic Matte Shield so overhead bulbs cast zero revealing glare.',
    objectives: [
      { id: 'fp-1', label: 'Confirm clearance behind the pasta canister' },
      { id: 'fp-2', label: 'Check bay leaf tin seal integrity' },
      { id: 'fp-3', label: 'Signal green light from the shelf lip' },
    ],
    routePoints: [
      { x: 28, y: 58 },
      { x: 86, y: 58 },
      { x: 142, y: 88 },
      { x: 204, y: 88 },
      { x: 254, y: 48 },
    ],
    activeNodeIndex: 1,
    coordinates: '03.45 N · 07.07 E',
  },
  {
    id: 'golden-crumb',
    number: '06',
    codename: 'Golden Crumb',
    title: 'Night Sweep of the Writing Desk',
    category: 'infiltration',
    location: 'Studio Desk Top',
    difficulty: 'High',
    duration: '20 min',
    gadgetId: 'dossier-lens',
    summary: 'Cross the blueprint mat beneath the reading lamp and inspect the open notebook margin.',
    coverStory: 'Indistinguishable from a minimalist brass-age desk paperweight.',
    briefing:
      'Under warm incandescent lighting, most shiny surfaces give themselves away instantly. Because the Bug Ball is strictly smooth and matte #0080FF with no face or limbs to cast erratic silhouettes, you may cross directly under the lamp shade to read the folded memo.',
    objectives: [
      { id: 'gc-1', label: 'Slip between the fountain pen and steel ruler' },
      { id: 'gc-2', label: 'Hold matte profile beneath the desk lamp cone' },
      { id: 'gc-3', label: 'Copy the three-digit code into the archive' },
    ],
    routePoints: [
      { x: 22, y: 82 },
      { x: 82, y: 38 },
      { x: 148, y: 74 },
      { x: 200, y: 42 },
      { x: 258, y: 106 },
    ],
    activeNodeIndex: 3,
    coordinates: '37.77 N · 12.00 W',
  },
];

export const GADGETS: Gadget[] = [
  {
    id: 'chassis-mk7',
    code: 'Q-01',
    name: 'Gyro-Rolling Core MK VII',
    role: 'Locomotion',
    summary: 'Internal weighted pendulum allowing effortless omnidirectional travel without legs, arms, or external tracks.',
    description:
      'Standard field operatives rely on six limbs and loud footsteps. Agent 007 stays purely spherical, shifting an internal brass counter-weight to initiate smooth, silent crawls across timber, stone, and woven wool.',
    fieldNotes: 'Tested across 140 meters of polished oak without a single audible click. Keep clear of steep stairs.',
    deployment: 'Automatic upon release; engages gentle brake when approaching table edges.',
    schematicType: 'chassis',
    colSpan: 'wide',
    specs: [
      { label: 'Limb Count', value: '0 (Strict)' },
      { label: 'Drive Mode', value: 'Silent Pendulum' },
      { label: 'Turn Radius', value: '0 mm (In Place)' },
      { label: 'Unit Cost', value: 'Free' },
    ],
  },
  {
    id: 'matte-shield',
    code: 'Q-02',
    name: 'Chromatic Matte Finish',
    role: 'Concealment',
    summary: 'Uniform non-reflective #0080FF surface coat engineered to eliminate glare under harsh kitchen bulbs.',
    description:
      'Glossy plastics betray their location under the first desk lamp. The official BUGAPP-007 outer shell maintains a smooth, velvet-matte #0080FF tone across 360 degrees with zero logos, seams, or facial features.',
    fieldNotes: 'Never polish with wax. A dry cotton wipe preserves the pure matte absorption.',
    deployment: 'Permanent factory finish. Zero batteries, zero toggles.',
    schematicType: 'shield',
    specs: [
      { label: 'Color Spec', value: '#0080FF' },
      { label: 'Surface', value: 'Smooth Matte' },
      { label: 'Features', value: 'Faceless' },
    ],
  },
  {
    id: 'whisper-ring',
    code: 'Q-03',
    name: 'Acoustic Whisper Ring',
    role: 'Stealth',
    summary: 'Internal silicone damping hoop tuned to cancel micro-vibration over ceramic tile and floorboards.',
    description:
      'Mounted invisibly along the inner equator, the damping ring absorbs high-frequency chatter caused by grout seams, loose tacks, and radiator resonance.',
    fieldNotes: 'Indispensable during late-night refrigerator corridor runs.',
    deployment: 'Passive absorption activated during rolling transit.',
    schematicType: 'ring',
    specs: [
      { label: 'Damping Band', value: '40–280 Hz' },
      { label: 'External Seams', value: 'None' },
      { label: 'Noise Floor', value: 'Whisper' },
    ],
  },
  {
    id: 'vent-anchor',
    code: 'Q-04',
    name: 'Magnetic Vent Anchor',
    role: 'Stability',
    summary: 'Sub-surface flux pad that locks gently onto steel baseboards, tin lids, and painted casement latches.',
    description:
      'When cross-breezes sweep across window ledges or cupboard doors swing unexpectedly, a calibrated low-pull anchor holds the sphere steadily on station until clearance is confirmed.',
    fieldNotes: 'Avoid parking near vintage compasses or mechanical wristwatches.',
    deployment: 'Engages automatically against ferrous edges.',
    schematicType: 'anchor',
    specs: [
      { label: 'Hold Type', value: 'Ferrous Soft' },
      { label: 'Surface Mark', value: 'Zero Scuff' },
      { label: 'Release', value: 'Tilt Free' },
    ],
  },
  {
    id: 'dossier-lens',
    code: 'Q-05',
    name: 'Pocket Dossier Lens',
    role: 'Reconnaissance',
    summary: 'External archival loupe stored in HQ kit for inspecting tiny breadcrumbs, maps, and series codes.',
    description:
      'Carried strictly as separate brass field equipment — never bolted to the Bug Ball itself. Allows crisp inspection of fine print, desk memos, and sequence plates from BUGAPP-000 to BUGAPP-999.',
    fieldNotes: 'Pair with a quiet notebook and HB pencil; zero cloud syncing required.',
    deployment: 'Standalone desk instrument kept clear of agent shell.',
    schematicType: 'lens',
    colSpan: 'wide',
    specs: [
      { label: 'Optics', value: '3× Glass Loupe' },
      { label: 'Frame', value: 'Brushed Brass' },
      { label: 'Tracking', value: 'None' },
      { label: 'Subscription', value: 'Never' },
    ],
  },
];

export const DOSSIERS: Dossier[] = [
  {
    id: 'agent-profile',
    number: '001',
    title: 'Agent Profile: BUGAPP-007',
    subtitle: 'Official identity sheet and physical specification',
    reference: 'ARC-007 / SEC-A',
    filingDate: 'Release 007',
    clearance: 'Open to All',
    stampLabel: 'LICENCE TO CRAWL',
    paragraphs: [
      {
        text: 'Assigned the seventh numeric slot after zero-index inception, BUGAPP-007 serves as the eighth overall title in the complete thousand-release catalog running from BUGAPP-000 through BUGAPP-999.',
      },
      {
        text: 'Unlike theatrical secret agents who insist on tuxedos, sports cars, and unnecessary monologues, Agent 007 travels as a smooth matte Bug Ball in exact color #0080FF. It possesses no face, no eyes, no mouth, no arms, and no legs.',
      },
      {
        text: 'Its operational briefing is famously concise: crawl calmly, document the crumbs, stay free of billing, and leave zero footprints in the user browser.',
      },
    ],
    facts: [
      { label: 'Codename', value: 'BUGAPP-007' },
      { label: 'Series Slot', value: '007 of 000–999' },
      { label: 'Ball Spec', value: 'Matte #0080FF' },
      { label: 'Anatomy', value: 'Faceless & Limbless' },
    ],
  },
  {
    id: 'charter-freedom',
    number: '002',
    title: 'Charter of Free Bugs',
    subtitle: 'Standing policy on cost, privacy, and plain text source',
    reference: 'ARC-007 / FREE',
    filingDate: 'Permanent',
    clearance: 'Public Notice',
    stampLabel: 'ZERO COST',
    paragraphs: [
      {
        text: 'Every department inside headquarters abides by one non-negotiable headline: Bugs are free !!! No invoices, no premium tiers, no surprise trial timers, and no locked vaults waiting behind a card reader.',
      },
      {
        text: 'There are no sign-in forms, no user accounts, no behavioral analytics, and no remote beacons reporting back to a secret lair. Mission checkmarks and gadget loadouts remain strictly inside local browser storage on your own machine.',
      },
      {
        text: 'All visuals in this release are built strictly from CSS and inline SVG code. No raster photographs, no external image trackers, and nothing heavier than crisp plain-text source files.',
      },
    ],
    facts: [
      { label: 'Motto', value: 'Bugs are free !!!' },
      { label: 'Accounts', value: 'None Required' },
      { label: 'Analytics', value: 'Zero Tracking' },
      { label: 'Visual Media', value: 'CSS & SVG Only' },
    ],
  },
  {
    id: 'field-protocol',
    number: '003',
    title: 'Field Protocol & Etiquette',
    subtitle: 'Rules of engagement for quiet domestic reconnaissance',
    reference: 'ARC-007 / OPS',
    filingDate: 'Rev. 007',
    clearance: 'Standard Issue',
    stampLabel: 'APPROVED',
    paragraphs: [
      {
        text: 'Always yield right-of-way to warm coffee mugs, freshly wiped glass, and napping pets. A true professional never announces their entry with frantic tapping.',
      },
      {
        text: 'Maintain an authentic matte exterior at all times. Shiny stickers, painted eyebrows, and miniature hats violate regulation 07-B and immediately compromise undercover paperweight status.',
      },
      {
        text: 'Upon concluding a sweep, record your objective checklist, inspect the Q-Branch blueprint table, and return quietly to the 000–999 archive rail.',
      },
    ],
    facts: [
      { label: 'Regulation', value: '07-B Matte Purity' },
      { label: 'Loudness Cap', value: 'Whisper Quiet' },
      { label: 'Preferred Terrain', value: 'Oak, Tile, Paper' },
      { label: 'Exit Plan', value: 'Baseboard Gap' },
    ],
  },
  {
    id: 'redaction-desk',
    number: '004',
    title: 'The Redaction Desk',
    subtitle: 'Interactive archive memo with toggleable blacked-out lines',
    reference: 'ARC-007 / RED',
    filingDate: 'Declassified',
    clearance: 'Click to Reveal',
    stampLabel: 'REVIEW COPY',
    paragraphs: [
      {
        text: 'During the initial audit of the 000–999 series vault, inspectors attempted to determine why BUGAPP-007 keeps disappearing right before lunch. The primary suspect remains ',
        redactedText: 'a warm sunbeam near the toaster.',
      },
      {
        text: 'Internal engineering confirmed that removing every eye, mouth, arm, and leg actually improved morale across HQ because nobody could ',
        redactedText: 'argue over who forgot the stapler.',
      },
      {
        text: 'Asked whether a future release in the series would introduce a subscription fee, the Director wrote a single sentence in bold fountain ink: ',
        redactedText: 'Bugs are free !!!',
      },
      {
        text: 'Final coordinates for the next evening briefing were accidentally tucked beneath ',
        redactedText: 'the blue tea tin on Middle Shelf 03.',
      },
    ],
    facts: [
      { label: 'Redactions', value: '4 Interactive Lines' },
      { label: 'Archive Box', value: 'Drawer 007' },
      { label: 'Verified By', value: 'Quiet Desk Lamp' },
      { label: 'Fee Due', value: '$0.00 Forever' },
    ],
  },
];

export const SERIES_NEIGHBORS = [
  { num: 4, label: 'Quiet Entry' },
  { num: 5, label: 'Draft Line' },
  { num: 6, label: 'Keyhole Pass' },
  { num: 7, label: 'Licence to Crawl' },
  { num: 8, label: 'Corner Watch' },
  { num: 9, label: 'Night Shelf' },
];
