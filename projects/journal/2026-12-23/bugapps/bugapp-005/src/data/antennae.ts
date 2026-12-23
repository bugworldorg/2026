export type ShaftStyle =
  | 'spiral'
  | 'zigzag'
  | 'curled'
  | 'wave'
  | 'stepped'
  | 'spring'
  | 'arch'
  | 'trombone';

export type TipStyle =
  | 'orb'
  | 'tassel'
  | 'trumpet'
  | 'leaf'
  | 'starburst'
  | 'loop'
  | 'pompom'
  | 'crown';

export type AntennaCategory =
  | 'Coiled'
  | 'Flared'
  | 'Oscillating'
  | 'Botanical'
  | 'Geometric';

export interface AntennaConfig {
  shaft: ShaftStyle;
  tip: TipStyle;
  height: number; // 40..150 SVG units (displayed in mm)
  curl: number; // 0..100
  splay: number; // 12..64 degrees outward
  asymmetry: number; // -35..35 degrees offset
  strokeWidth: number; // 2..7 px
  shaftColor: string;
  tipColor: string;
}

export interface Specimen {
  id: string;
  accessionNo: string;
  name: string;
  latinName: string;
  category: AntennaCategory;
  yearCatalogued: number;
  swayPeriodSec: number;
  sillinessIndex: number; // 1..100 Ministry scale
  approvalStatus: 'Gazetted' | 'Provisional' | 'Commended';
  sightingHabit: string;
  description: string;
  regulationNote: string;
  config: AntennaConfig;
}

export interface SavedSpecimen {
  id: string;
  filingNumber: string;
  name: string;
  notes: string;
  createdAt: string;
  config: AntennaConfig;
}

export const SHAFT_OPTIONS: { id: ShaftStyle; label: string; category: AntennaCategory }[] = [
  { id: 'spiral', label: 'Corkscrew', category: 'Coiled' },
  { id: 'curled', label: 'Lyre Curl', category: 'Coiled' },
  { id: 'spring', label: 'Coil Spring', category: 'Oscillating' },
  { id: 'wave', label: 'Sine Wave', category: 'Oscillating' },
  { id: 'trombone', label: 'Trombone', category: 'Flared' },
  { id: 'arch', label: 'Sweeping Arch', category: 'Botanical' },
  { id: 'zigzag', label: 'Zigzag', category: 'Geometric' },
  { id: 'stepped', label: 'Ziggurat', category: 'Geometric' },
];

export const TIP_OPTIONS: { id: TipStyle; label: string }[] = [
  { id: 'orb', label: 'Solid Orb' },
  { id: 'pompom', label: 'Pom-Pom' },
  { id: 'trumpet', label: 'Bell Flare' },
  { id: 'tassel', label: 'Tassel' },
  { id: 'leaf', label: 'Frond' },
  { id: 'starburst', label: 'Sunburst' },
  { id: 'loop', label: 'Hairpin Loop' },
  { id: 'crown', label: 'Tri-Prong' },
];

export const SHAFT_PALETTE: { name: string; hex: string }[] = [
  { name: 'Archival Ink', hex: '#14181F' },
  { name: 'Stamp Vermilion', hex: '#C2362B' },
  { name: 'Brass Ochre', hex: '#9A6B1A' },
  { name: 'Forest Ink', hex: '#1B5E3C' },
  { name: 'Deep Cobalt', hex: '#004E9E' },
  { name: 'Ministry Plum', hex: '#6B2D5C' },
];

export const TIP_PALETTE: { name: string; hex: string }[] = [
  { name: 'Stamp Vermilion', hex: '#C2362B' },
  { name: 'Bug Ball Blue', hex: '#0080FF' },
  { name: 'Brass Ochre', hex: '#C28A20' },
  { name: 'Forest Ink', hex: '#1B5E3C' },
  { name: 'Archival Ink', hex: '#14181F' },
  { name: 'Coral Rose', hex: '#D94F4F' },
];

export const CATEGORIES: ('All' | AntennaCategory)[] = [
  'All',
  'Coiled',
  'Flared',
  'Oscillating',
  'Botanical',
  'Geometric',
];

export const SPECIMENS: Specimen[] = [
  {
    id: 'royal-corkscrew',
    accessionNo: 'ANT-001',
    name: 'The Royal Corkscrew',
    latinName: 'Spirula pompous',
    category: 'Coiled',
    yearCatalogued: 1924,
    swayPeriodSec: 3.1,
    sillinessIndex: 94,
    approvalStatus: 'Gazetted',
    sightingHabit: 'Bobs politely near open teacups and garden gates.',
    description:
      'Twin helical filaments executed with entirely unnecessary rotational enthusiasm. Despite offering zero aerodynamic benefit, specimens consistently draw applause during mild breezes.',
    regulationNote: 'Minimum two and a half turns per side to qualify for Royal designation.',
    config: {
      shaft: 'spiral',
      tip: 'orb',
      height: 112,
      curl: 84,
      splay: 34,
      asymmetry: 0,
      strokeWidth: 4,
      shaftColor: '#14181F',
      tipColor: '#C2362B',
    },
  },
  {
    id: 'double-trombone',
    accessionNo: 'ANT-002',
    name: 'Double Trumpet Trombone',
    latinName: 'Brassica honkus',
    category: 'Flared',
    yearCatalogued: 1938,
    swayPeriodSec: 3.8,
    sillinessIndex: 97,
    approvalStatus: 'Gazetted',
    sightingHabit: 'Announces arrival before entering sunny windowsills.',
    description:
      'A proud looped brassware contour terminating in dramatically flared bells. Ministry acoustic surveys confirm they make no actual sound, which only heightens the comedy.',
    regulationNote: 'Bells must point skyward at least 15 degrees above the horizontal.',
    config: {
      shaft: 'trombone',
      tip: 'trumpet',
      height: 108,
      curl: 72,
      splay: 42,
      asymmetry: 0,
      strokeWidth: 4.5,
      shaftColor: '#9A6B1A',
      tipColor: '#9A6B1A',
    },
  },
  {
    id: 'confused-accordion',
    accessionNo: 'ANT-003',
    name: 'Confused Accordion',
    latinName: 'Bellows indecisa',
    category: 'Oscillating',
    yearCatalogued: 1951,
    swayPeriodSec: 2.3,
    sillinessIndex: 91,
    approvalStatus: 'Commended',
    sightingHabit: 'Vibrates nervously while contemplating left versus right.',
    description:
      'Tightly compressed spring zigzags engineered for maximum springiness per millimeter. Known to rebound enthusiastically for six full seconds after a passing sigh.',
    regulationNote: 'No fewer than four visible pleats permitted along the primary spine.',
    config: {
      shaft: 'spring',
      tip: 'pompom',
      height: 104,
      curl: 88,
      splay: 30,
      asymmetry: -6,
      strokeWidth: 3.5,
      shaftColor: '#14181F',
      tipColor: '#0080FF',
    },
  },
  {
    id: 'sunday-parasol',
    accessionNo: 'ANT-004',
    name: 'Sunday Parasol Plume',
    latinName: 'Umbrella leisurensis',
    category: 'Botanical',
    yearCatalogued: 1962,
    swayPeriodSec: 4.2,
    sillinessIndex: 82,
    approvalStatus: 'Gazetted',
    sightingHabit: 'Favours leisurely promenades along dry stone walls.',
    description:
      'Wide sweeping arches ending in delicate hanging tassels reminiscent of afternoon garden awnings. Widely regarded as the height of invertebrate civility.',
    regulationNote: 'Tassel sway must trail the primary shaft by roughly half a beat.',
    config: {
      shaft: 'arch',
      tip: 'tassel',
      height: 98,
      curl: 64,
      splay: 48,
      asymmetry: 0,
      strokeWidth: 3.5,
      shaftColor: '#1B5E3C',
      tipColor: '#C28A20',
    },
  },
  {
    id: 'reluctant-question',
    accessionNo: 'ANT-005',
    name: 'The Reluctant Question Mark',
    latinName: 'Interrogatio timidula',
    category: 'Coiled',
    yearCatalogued: 1970,
    swayPeriodSec: 3.5,
    sillinessIndex: 89,
    approvalStatus: 'Gazetted',
    sightingHabit: 'Pauses mid-stride as though forgetting why it walked there.',
    description:
      'Bearing an iconic asymmetrical lilt and deeply curved upper hook, specimen ANT-005 famously embodies polite bewilderment. Officially designated the mascot of Release BUGAPP-005.',
    regulationNote: 'Slight rightward lean is mandatory; excess symmetry invalidates the plate.',
    config: {
      shaft: 'curled',
      tip: 'loop',
      height: 118,
      curl: 92,
      splay: 26,
      asymmetry: 20,
      strokeWidth: 4.5,
      shaftColor: '#004E9E',
      tipColor: '#C2362B',
    },
  },
  {
    id: 'twin-radar-whiskers',
    accessionNo: 'ANT-006',
    name: 'Twin Radar Whiskers',
    latinName: 'Oscillaria telemetry',
    category: 'Oscillating',
    yearCatalogued: 1977,
    swayPeriodSec: 2.6,
    sillinessIndex: 86,
    approvalStatus: 'Commended',
    sightingHabit: 'Sweeps the sky for distant rain clouds and stray crumbs.',
    description:
      'Graceful sinusoidal whips crowned by radiating sunburst finials. Rumoured to pick up cheerful weather forecasts three counties away.',
    regulationNote: 'Amplitude variance must remain visibly buoyant in gentle drafts.',
    config: {
      shaft: 'wave',
      tip: 'starburst',
      height: 120,
      curl: 68,
      splay: 36,
      asymmetry: 0,
      strokeWidth: 3.5,
      shaftColor: '#6B2D5C',
      tipColor: '#C28A20',
    },
  },
  {
    id: 'baroque-lyre',
    accessionNo: 'ANT-007',
    name: 'Baroque Lyre Curl',
    latinName: 'Lyrica ornamenta',
    category: 'Coiled',
    yearCatalogued: 1983,
    swayPeriodSec: 3.9,
    sillinessIndex: 92,
    approvalStatus: 'Gazetted',
    sightingHabit: 'Spotted perched near library lamps and sheet music.',
    description:
      'Inspired by seventeenth-century parlor harpsichords, this paired scroll arches dramatically outward before tucking neatly inward like a raised eyebrow.',
    regulationNote: 'Scrolls must mirror each other within 4 degrees of theatrical flourish.',
    config: {
      shaft: 'curled',
      tip: 'pompom',
      height: 110,
      curl: 95,
      splay: 38,
      asymmetry: 0,
      strokeWidth: 4,
      shaftColor: '#14181F',
      tipColor: '#C28A20',
    },
  },
  {
    id: 'bouncy-pompoms',
    accessionNo: 'ANT-008',
    name: 'Parade Spring Pom-Poms',
    latinName: 'Festiva boingus',
    category: 'Oscillating',
    yearCatalogued: 1991,
    swayPeriodSec: 1.9,
    sillinessIndex: 99,
    approvalStatus: 'Gazetted',
    sightingHabit: 'Practises synchronized bouncing on crisp autumn mornings.',
    description:
      'The Ministry’s reigning champion for sheer bounce-to-weight ratio. Double vermilion pom-poms amplify every micro-tremor into an unmistakable celebration.',
    regulationNote: 'Exempt from stillness mandates during public parades.',
    config: {
      shaft: 'spring',
      tip: 'pompom',
      height: 116,
      curl: 74,
      splay: 44,
      asymmetry: 4,
      strokeWidth: 4,
      shaftColor: '#C2362B',
      tipColor: '#14181F',
    },
  },
  {
    id: 'origami-lightning',
    accessionNo: 'ANT-009',
    name: 'Origami Lightning Zigzag',
    latinName: 'Fractura crispata',
    category: 'Geometric',
    yearCatalogued: 1998,
    swayPeriodSec: 2.5,
    sillinessIndex: 88,
    approvalStatus: 'Commended',
    sightingHabit: 'Darts briskly across gridded graph paper.',
    description:
      'Razor-clean angular elbows rising to a crisp tri-prong crown. Favoured by bugs who enjoy strict ruler alignment yet still wish to look slightly startled.',
    regulationNote: 'All corner turns must remain unrounded for authentic crispness.',
    config: {
      shaft: 'zigzag',
      tip: 'crown',
      height: 108,
      curl: 76,
      splay: 34,
      asymmetry: 0,
      strokeWidth: 4,
      shaftColor: '#14181F',
      tipColor: '#0080FF',
    },
  },
  {
    id: 'ziggurat-rods',
    accessionNo: 'ANT-010',
    name: 'Stepped Ziggurat Rods',
    latinName: 'Terracea perpendicularis',
    category: 'Geometric',
    yearCatalogued: 2006,
    swayPeriodSec: 3.4,
    sillinessIndex: 84,
    approvalStatus: 'Provisional',
    sightingHabit: 'Measured often near staircases and bookshelves.',
    description:
      'An architectural triumph of strictly right-angled risers and ledges. Nobody has explained why nature would choose stairs instead of a curve, which delights the committee.',
    regulationNote: 'Risers must maintain tidy verticality even in stiff coastal winds.',
    config: {
      shaft: 'stepped',
      tip: 'orb',
      height: 102,
      curl: 66,
      splay: 32,
      asymmetry: 0,
      strokeWidth: 4,
      shaftColor: '#004E9E',
      tipColor: '#C28A20',
    },
  },
  {
    id: 'botanical-fiddlehead',
    accessionNo: 'ANT-011',
    name: 'Botanical Fiddlehead Fern',
    latinName: 'Frondia whimsy',
    category: 'Botanical',
    yearCatalogued: 2015,
    swayPeriodSec: 4.5,
    sillinessIndex: 87,
    approvalStatus: 'Gazetted',
    sightingHabit: 'Unfurls optimistically each time a watering can appears.',
    description:
      'Gentle organic arches tipped with paired botanical fronds. Provides impeccable botanical disguise when lingering near potted houseplants.',
    regulationNote: 'Frond tips should always lean outward with unhurried grace.',
    config: {
      shaft: 'arch',
      tip: 'leaf',
      height: 114,
      curl: 82,
      splay: 40,
      asymmetry: -5,
      strokeWidth: 4,
      shaftColor: '#1B5E3C',
      tipColor: '#1B5E3C',
    },
  },
  {
    id: 'asymmetric-shrug',
    accessionNo: 'ANT-012',
    name: 'The Asymmetric Shrug',
    latinName: 'Nonchalantia obliqua',
    category: 'Flared',
    yearCatalogued: 2026,
    swayPeriodSec: 3.0,
    sillinessIndex: 96,
    approvalStatus: 'Gazetted',
    sightingHabit: 'Tilts casually whenever asked a complicated question.',
    description:
      'One filament gestures grandly northeast while its twin offers a breezy horizontal shrug. Approved unanimously after three rounds of uncontrollable giggling.',
    regulationNote: 'Mandatory asymmetry offset of at least 22 degrees.',
    config: {
      shaft: 'trombone',
      tip: 'starburst',
      height: 106,
      curl: 62,
      splay: 36,
      asymmetry: -28,
      strokeWidth: 4,
      shaftColor: '#6B2D5C',
      tipColor: '#C2362B',
    },
  },
];

export const DEFAULT_WORKSHOP_CONFIG: AntennaConfig = {
  shaft: 'spiral',
  tip: 'pompom',
  height: 112,
  curl: 82,
  splay: 36,
  asymmetry: 6,
  strokeWidth: 4,
  shaftColor: '#14181F',
  tipColor: '#C2362B',
};

export interface ByeLaw {
  article: string;
  title: string;
  text: string;
}

export const BYE_LAWS: ByeLaw[] = [
  {
    article: 'Article I',
    title: 'Universal Freedom of Bugs',
    text: 'Every bug, specimen, doodle, and gloriously unnecessary antenna catalogued under BUGAPP-005 shall remain free to view, wobble, download, and share. Bugs are free !!!',
  },
  {
    article: 'Article II',
    title: 'The Smooth Matte #0080FF Standard',
    text: 'Whenever an official Bug Ball appears on a Ministry plate, it shall be rendered strictly as a smooth matte sphere in #0080FF — completely faceless, limbless, unshaded by plastic gloss, and serene beneath whatever folly crowns it.',
  },
  {
    article: 'Article III',
    title: 'Minimum Sway Threshold',
    text: 'Any antenna rigid enough to serve as a ruler or knitting needle fails inspection. Filaments must exhibit measurable charm, curl, flare, or bounce during a mild parlor draft.',
  },
  {
    article: 'Article IV',
    title: 'The Right to Asymmetric Flourish',
    text: 'Perfect left-to-right symmetry is admired but never mandated. Specimens tilted out of sheer personality are granted equal standing in the permanent archive.',
  },
  {
    article: 'Article V',
    title: 'Perpetual Zero-Fee Vector Craft',
    text: 'All Ministry plates are constructed strictly from pure CSS and SVG text source. No tracking beacons, no sign-in desks, no toll booths, and no billing counters exist inside this building.',
  },
];

export const SERIES_TOTAL = 1000;
export const SERIES_NUMBER = 5;
export const SERIES_CODE = 'BUGAPP-005';
