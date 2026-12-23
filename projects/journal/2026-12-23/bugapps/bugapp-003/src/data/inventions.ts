export type InventionCategory =
  | 'Comfort'
  | 'Locomotion'
  | 'Etiquette'
  | 'Optics'
  | 'Bureaucracy';

export type SchematicKey =
  | 'opera-chair'
  | 'leaf-umbrella'
  | 'dust-escalator'
  | 'echo-chamber'
  | 'red-carpet'
  | 'queue-barrier'
  | 'counter-fan'
  | 'pebble-scale'
  | 'yawn-bell'
  | 'dew-coaster'
  | 'sunroof'
  | 'memo-stapler'
  | 'custom';

export type StampType = 'Endorsed' | 'Certified Redundant' | 'Sealed for Nothing';

export interface BugInvention {
  id: string;
  patentNo: string;
  title: string;
  category: InventionCategory;
  yearFiled: string;
  division: string;
  summary: string;
  rationale: string;
  dimensions: string;
  materials: string;
  necessityRating: string;
  fieldTestResult: string;
  includesBugBall: boolean;
  schematic: SchematicKey;
  annotations: Array<{ label: string; x: number; y: number }>;
  isLocal?: boolean;
}

export const SERIES_TOTAL = 1000;
export const SERIES_MIN = 0;
export const SERIES_MAX = 999;
export const CURRENT_RELEASE_NUM = 3;
export const CURRENT_RELEASE_CODE = 'BUGAPP-003';
export const MANDATORY_MOTTOS = {
  phrase: 'Bugs are free !!!',
  department: 'The Department of Unnecessary Bug Inventions',
};

export const CATEGORIES: Array<'All' | InventionCategory> = [
  'All',
  'Comfort',
  'Locomotion',
  'Etiquette',
  'Optics',
  'Bureaucracy',
];

export const OFFICIAL_INVENTIONS: BugInvention[] = [
  {
    id: 'pat-001',
    patentNo: 'PAT. 003-001',
    title: 'Folding Velvet Opera Chair',
    category: 'Comfort',
    yearFiled: '1984 (Revised 2026)',
    division: 'Office of Theatrical Sitting',
    summary: 'A single-seat hinged auditorium chair scaled for a quiet evening of staring at a ceiling corner.',
    rationale:
      'While the official smooth matte #0080FF Bug Ball possesses neither knees nor spine, the Department maintains that dignified posture options should never be withheld solely on anatomical grounds.',
    dimensions: '14 mm × 11 mm × 9 mm (folded: 2 mm)',
    materials: 'Pressed lint frame, micro-hinge brass wire, matte wool felt',
    necessityRating: '0.00% — Certified Unnecessary',
    fieldTestResult: 'Ball rolled off twice during the overture; reviewers praised the legroom.',
    includesBugBall: true,
    schematic: 'opera-chair',
    annotations: [
      { label: 'A. Backrest (0° incline)', x: 200, y: 66 },
      { label: 'B. Matte Bug Ball (#0080FF)', x: 112, y: 122 },
      { label: 'C. Unused armrest', x: 232, y: 146 },
    ],
  },
  {
    id: 'pat-002',
    patentNo: 'PAT. 003-002',
    title: 'Single-Leaf Rain Umbrella',
    category: 'Comfort',
    yearFiled: '1991',
    division: 'Micro-Meteorology Desk',
    summary: 'A tensioned botanical canopy designed to protect exactly one dry spot directly beside the user.',
    rationale:
      'Engineered to shield a Bug Ball from hypothetical indoor drizzle, though the test canopy intentionally hangs 4 mm off-center to preserve dramatic tension.',
    dimensions: '26 mm arc · 18 mm freestanding mast',
    materials: 'Varnished toothpick shaft, pressed birch leaf, tension thread',
    necessityRating: '0.02% — Barely Relevant',
    fieldTestResult: 'Kept a nearby crumb entirely dry for 14 consecutive hours.',
    includesBugBall: true,
    schematic: 'leaf-umbrella',
    annotations: [
      { label: 'A. Curved drip edge', x: 206, y: 62 },
      { label: 'B. Offset shelter arc', x: 96, y: 108 },
      { label: 'C. Counterweight base', x: 214, y: 178 },
    ],
  },
  {
    id: 'pat-003',
    patentNo: 'PAT. 003-003',
    title: 'Automatic Dust-Speck Escalator',
    category: 'Locomotion',
    yearFiled: '2003',
    division: 'Sub-Floor Transit Bureau',
    summary: 'A motorized 12-step conveyor moving particles effortlessly from one flat surface to the exact same elevation.',
    rationale:
      'Solves the pressing civic problem of horizontal boredom by elevating a specimen 3 millimeters before gently returning it to its starting altitude.',
    dimensions: '48 mm length × 14 mm rise (net gain: 0 mm)',
    materials: 'Etched tin treads, braided hair belt, decorative handrail',
    necessityRating: '0.00% — Certified Unnecessary',
    fieldTestResult: 'Specimen reached the top smoothly and immediately reconsidered its schedule.',
    includesBugBall: true,
    schematic: 'dust-escalator',
    annotations: [
      { label: 'A. Handrail (ornamental)', x: 165, y: 72 },
      { label: 'B. Step 04 of 12', x: 204, y: 128 },
      { label: 'C. Return ramp (0° gain)', x: 222, y: 172 },
    ],
  },
  {
    id: 'pat-004',
    patentNo: 'PAT. 003-004',
    title: 'Pocket Echo Chamber',
    category: 'Optics',
    yearFiled: '1979',
    division: 'Acoustic Vanity Branch',
    summary: 'A domed brass resonator built to give complete silence a richer, more cavernous reverberation.',
    rationale:
      'Field surveys confirmed that bugs rarely deliver speeches, making an architectural hall for unuttered thoughts the highest expression of public service.',
    dimensions: '19 mm diameter × 16 mm interior vault',
    materials: 'Spun brass shell, baffled plaster lining, entry plinth',
    necessityRating: '0.00% — Certified Unnecessary',
    fieldTestResult: 'Measured silence duration extended by 0.4 subjective seconds.',
    includesBugBall: true,
    schematic: 'echo-chamber',
    annotations: [
      { label: 'A. Acoustic baffle ribs', x: 188, y: 54 },
      { label: 'B. Quiet focal point', x: 152, y: 138 },
      { label: 'C. Zero-decibel exit', x: 236, y: 168 },
    ],
  },
  {
    id: 'pat-005',
    patentNo: 'PAT. 003-005',
    title: 'Ceremonial Red Carpet Unroller',
    category: 'Etiquette',
    yearFiled: '1988',
    division: 'Protocol & Grand Entrances',
    summary: 'A miniature twin-spool drum that deploys a formal runner immediately ahead of any unhurried arrival.',
    rationale:
      'Every smooth matte #0080FF Bug Ball deserves the pageantry of a state visit, even when crossing from the left side of a coaster to the right.',
    dimensions: '62 mm full roll · 12 mm runner width',
    materials: 'Unbleached cotton ribbon, vermilion dye, turned dowel spools',
    necessityRating: '0.01% — Ceremonial Only',
    fieldTestResult: 'Unrolled 100% straight; zero photographers attended.',
    includesBugBall: true,
    schematic: 'red-carpet',
    annotations: [
      { label: 'A. Tension spool', x: 84, y: 112 },
      { label: 'B. Ceremonial runner', x: 188, y: 166 },
      { label: 'C. Fringe (hand-combed)', x: 258, y: 146 },
    ],
  },
  {
    id: 'pat-006',
    patentNo: 'PAT. 003-006',
    title: 'Aerodynamic Wait-In-Line Barrier',
    category: 'Etiquette',
    yearFiled: '2012',
    division: 'Orderly Queuing Authority',
    summary: 'Two weighted stanchions and a velvet cord establishing a polite queue for a single occupant.',
    rationale:
      'Eliminates line-cutting incidents across all departments where total attendance stands firmly at one.',
    dimensions: '34 mm span × 17 mm stanchion height',
    materials: 'Turned aluminum posts, braided cord, rubberized footplates',
    necessityRating: '0.00% — Certified Unnecessary',
    fieldTestResult: 'Queue discipline recorded at 100% over 30 days of solitude.',
    includesBugBall: true,
    schematic: 'queue-barrier',
    annotations: [
      { label: 'A. Catenary velvet cord', x: 156, y: 108 },
      { label: 'B. Queue capacity: 1', x: 112, y: 156 },
      { label: 'C. Weighted plinth', x: 228, y: 176 },
    ],
  },
  {
    id: 'pat-007',
    patentNo: 'PAT. 003-007',
    title: 'Gentle Breeze Counter-Breeze Fan',
    category: 'Comfort',
    yearFiled: '1995',
    division: 'Subtle Airflow Commission',
    summary: 'Two opposing pinwheel fans calibrated to cancel each other out into perfectly still air.',
    rationale:
      'For environments that are already calm, this apparatus provides redundant engineering proof that the air is not moving.',
    dimensions: '52 mm width × 21 mm blade clearance',
    materials: 'Folded parchment blades, steel wire axles, plumb weight',
    necessityRating: '0.00% — Certified Unnecessary',
    fieldTestResult: 'Net wind speed recorded at 0.000 m/s with impeccable symmetry.',
    includesBugBall: true,
    schematic: 'counter-fan',
    annotations: [
      { label: 'A. Eastbound draft (+1)', x: 86, y: 74 },
      { label: 'B. Westbound draft (-1)', x: 234, y: 74 },
      { label: 'C. Equilibrium zone (0)', x: 156, y: 152 },
    ],
  },
  {
    id: 'pat-008',
    patentNo: 'PAT. 003-008',
    title: 'Formal Pebble-Weighing Balance',
    category: 'Bureaucracy',
    yearFiled: '1967',
    division: 'Weights & Trifles Directorate',
    summary: 'An exacting beam balance comparing one unremarkable pebble against an identical pebble.',
    rationale:
      'When citizens demand transparency on minor gravel allocations, the Department responds with three decimal places of reassurance.',
    dimensions: '44 mm beam span · ±0.001 g tolerance',
    materials: 'Knife-edge steel pivot, brass weighing pans, leveling screw',
    necessityRating: '0.00% — Certified Unnecessary',
    fieldTestResult: 'Confirmed both pebbles remain roughly pebble-sized.',
    includesBugBall: false,
    schematic: 'pebble-scale',
    annotations: [
      { label: 'A. Zero-error fulcrum', x: 156, y: 66 },
      { label: 'B. Control pebble', x: 82, y: 146 },
      { label: 'C. Backup pebble', x: 226, y: 146 },
    ],
  },
  {
    id: 'pat-009',
    patentNo: 'PAT. 003-009',
    title: 'Soundproof Yawn Bell',
    category: 'Etiquette',
    yearFiled: '2018',
    division: 'Quiet Courtesy Office',
    summary: 'A glass cloche and brass striker used to announce an exceptionally discreet pause in conversation.',
    rationale:
      'Replaces audible interruptions with a muffled thump only detectable by seismographs or deeply attentive librarians.',
    dimensions: '22 mm dome height · 18 mm base ring',
    materials: 'Frosted borosilicate glass, cork seal, weighted clapper',
    necessityRating: '0.00% — Certified Unnecessary',
    fieldTestResult: 'Not a single bystander noticed the bell being rung.',
    includesBugBall: true,
    schematic: 'yawn-bell',
    annotations: [
      { label: 'A. Acoustic glass dome', x: 170, y: 62 },
      { label: 'B. Felt-wrapped striker', x: 204, y: 122 },
      { label: 'C. Cork isolation ring', x: 156, y: 176 },
    ],
  },
  {
    id: 'pat-010',
    patentNo: 'PAT. 003-010',
    title: 'Dewdrop Ring Coaster',
    category: 'Comfort',
    yearFiled: '2009',
    division: 'Surface Preservation Desk',
    summary: 'A recessed cork saucer safeguarding tabletops from condensation emitted by a solitary morning drop.',
    rationale:
      'Moisture rings are a quiet tragedy. This generously proportioned coaster anticipates droplets up to 1.8 millimeters across.',
    dimensions: '16 mm outer ring · 0.6 mm lip height',
    materials: 'Agglomerated cork, waterproof wax rim, felt backing',
    necessityRating: '0.03% — Mildly Defensive',
    fieldTestResult: 'Tabletop remained pristine; dewdrop evaporated before tea was served.',
    includesBugBall: false,
    schematic: 'dew-coaster',
    annotations: [
      { label: 'A. Droplet reservoir', x: 156, y: 102 },
      { label: 'B. Beveled spill lip', x: 222, y: 132 },
      { label: 'C. Cork base (non-slip)', x: 156, y: 172 },
    ],
  },
  {
    id: 'pat-011',
    patentNo: 'PAT. 003-011',
    title: 'Two-Millimeter Sunroof',
    category: 'Optics',
    yearFiled: '2021',
    division: 'Skylight & Glare Studies',
    summary: 'A crank-operated window aperture admitting a tightly rationed beam of natural daylight.',
    rationale:
      'Allows indoor specimens to verify whether it is daytime without incurring the emotional burden of a full horizon.',
    dimensions: '2 mm × 2 mm pane · 4 mm brass frame',
    materials: 'Optical glass flake, threaded worm gear, blackout baffle',
    necessityRating: '0.00% — Certified Unnecessary',
    fieldTestResult: 'Successfully projected one crisp square of light onto the desk.',
    includesBugBall: true,
    schematic: 'sunroof',
    annotations: [
      { label: 'A. Sliding baffle hatch', x: 146, y: 68 },
      { label: 'B. 2 mm light column', x: 162, y: 120 },
      { label: 'C. Crank handle', x: 234, y: 86 },
    ],
  },
  {
    id: 'pat-012',
    patentNo: 'PAT. 003-012',
    title: 'Ceremonial Stapler for Imaginary Memos',
    category: 'Bureaucracy',
    yearFiled: '2026',
    division: 'Executive Filing Vault',
    summary: 'A spring-loaded desktop anvil delivering a deeply satisfying click while binding zero sheets of paper.',
    rationale:
      'Preserves the crisp administrative cadence of government work while lowering paper consumption to an absolute theoretical zero.',
    dimensions: '38 mm length × 15 mm arch height',
    materials: 'Blued spring steel, lacquered housing, empty staple rail',
    necessityRating: '0.00% — Certified Unnecessary',
    fieldTestResult: 'Bound 412 imaginary memos before lunch without a single jam.',
    includesBugBall: false,
    schematic: 'memo-stapler',
    annotations: [
      { label: 'A. Empty staple track', x: 162, y: 88 },
      { label: 'B. Tactile return spring', x: 222, y: 118 },
      { label: 'C. Zero-sheet anvil', x: 112, y: 164 },
    ],
  },
];

export const SERIES_MILESTONES: Array<{ num: number; label: string; note: string }> = [
  { num: 0, label: 'BUGAPP-000', note: 'Archive origin slot (Series index zero).' },
  { num: 3, label: 'BUGAPP-003', note: 'You are here — The Department of Unnecessary Bug Inventions.' },
  { num: 250, label: 'BUGAPP-250', note: 'First quarter horizon of the 1,000-release sequence.' },
  { num: 500, label: 'BUGAPP-500', note: 'Exact midpoint of the 000–999 catalog.' },
  { num: 999, label: 'BUGAPP-999', note: 'Final numbered slot closing the millennium series.' },
];
