export type InstrumentId =
  | 'brass'
  | 'fiddle'
  | 'chime'
  | 'drum'
  | 'reed'
  | 'flute';

export interface BeetleMusician {
  id: InstrumentId;
  stageName: string;
  species: string;
  instrument: string;
  section: 'Brass' | 'Strings' | 'Percussion' | 'Woodwinds';
  shellColor: string;
  shellAccent: string;
  noteRole: string;
  bio: string;
  stageX: number; // percentage across the pavilion SVG viewBox (0-100)
  stageY: number; // percentage down the pavilion SVG viewBox (0-100)
  order: number;
}

export type DrumHit = 'K' | 'S' | 'H' | 'B' | null;

export interface ConcertPiece {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  meter: string;
  keyLabel: string;
  defaultBpm: number;
  stepsPerBar: number;
  totalSteps: number;
  description: string;
  patterns: {
    brass: (number | null)[];
    fiddle: (number | null)[];
    chime: (number | null)[];
    drum: DrumHit[];
    reed: (number | null)[];
    flute: (number | null)[];
  };
}

export const SERIES_INFO = {
  appName: 'BUGAPP-002',
  motifTitle: 'The Beetle Bandstand',
  exactSlogan: 'Bugs are free !!!',
  releaseNumber: 2,
  seriesMin: 0,
  seriesMax: 999,
  seriesTotal: 1000,
  releaseCode: '002',
} as const;

export const BEETLE_MUSICIANS: BeetleMusician[] = [
  {
    id: 'brass',
    stageName: 'Barnaby Horn',
    species: 'Stag Beetle',
    instrument: 'Pocket Tuba',
    section: 'Brass',
    shellColor: '#3B2C22',
    shellAccent: '#9B7B3B',
    noteRole: 'Oom-pah bass & harmonic floor',
    bio: 'Anchors the outdoor meadow acoustics with steady brass root notes from the west rail of the pavilion.',
    stageX: 35.5,
    stageY: 59,
    order: 1,
  },
  {
    id: 'drum',
    stageName: 'Tessa Copper',
    species: 'Rose Chafer',
    instrument: 'Parade Snare & Kick',
    section: 'Percussion',
    shellColor: '#7D4E2D',
    shellAccent: '#C9985A',
    noteRole: 'Brisk pulse & wood-block swing',
    bio: 'Sets the walking tempo for afternoon strollers along the clover path using brushed parchment drums.',
    stageX: 43,
    stageY: 56.5,
    order: 2,
  },
  {
    id: 'fiddle',
    stageName: 'Linnea Moss',
    species: 'Emerald Scarab',
    instrument: 'Meadow Fiddle',
    section: 'Strings',
    shellColor: '#1E5B45',
    shellAccent: '#5AA07E',
    noteRole: 'Primary lyrical melody',
    bio: 'Leads the bandstand theme with bright double-stop phrases that carry cleanly beneath the cedar eaves.',
    stageX: 50,
    stageY: 55.2,
    order: 3,
  },
  {
    id: 'reed',
    stageName: 'Otis Bramble',
    species: 'Amber Longhorn',
    instrument: 'Garden Clarinet',
    section: 'Woodwinds',
    shellColor: '#8B5A2B',
    shellAccent: '#D1A061',
    noteRole: 'Warm woody counter-melody',
    bio: 'Weaves soft thirds around the fiddle line, lending the ensemble its vintage afternoon park warmth.',
    stageX: 57,
    stageY: 56.5,
    order: 4,
  },
  {
    id: 'chime',
    stageName: 'Mina Bell',
    species: 'Cobalt Leaf Beetle',
    instrument: 'Brass Glockenspiel',
    section: 'Percussion',
    shellColor: '#1F4E78',
    shellAccent: '#6395C9',
    noteRole: 'Sparkling bell arpeggios',
    bio: 'Traces sunlit overtones across the upper register, echoing off the cupola spire at every turn.',
    stageX: 64.5,
    stageY: 59,
    order: 5,
  },
  {
    id: 'flute',
    stageName: 'Pippa Fern',
    species: 'Plum Tortoise Beetle',
    instrument: 'Cedar Piccolo',
    section: 'Woodwinds',
    shellColor: '#5B3952',
    shellAccent: '#A6789A',
    noteRole: 'Airy upper flourishes & trills',
    bio: 'Adds light birdsong-like answers on the closing beats of each phrase right beside the wrought-iron arch.',
    stageX: 60.5,
    stageY: 63.5,
    order: 6,
  },
];

// Note numbers follow standard MIDI pitch (C4 = 60, A4 = 69)
export const CONCERT_PIECES: ConcertPiece[] = [
  {
    id: 'meadow-march',
    number: '01',
    title: 'Meadow March',
    subtitle: 'Brisk afternoon promenade',
    meter: '4/4',
    keyLabel: 'C Major',
    defaultBpm: 112,
    stepsPerBar: 8,
    totalSteps: 16,
    description: 'A classic Edwardian park bandstand march with buoyant brass bass, crisp parade snare, and a cheerful fiddle tune.',
    patterns: {
      brass:  [48, null, 43, null, 53, null, 43, null, 48, null, 43, null, 43, null, 47, null],
      drum:   ['K', 'H', 'S', 'H', 'K', 'H', 'S', 'B', 'K', 'H', 'S', 'H', 'K', 'S', 'S', 'H'],
      fiddle: [64, null, 67, 69, 72, null, 71, 69, 67, null, 64, 62, 60, null, null, 62],
      reed:   [60, null, 64, null, 65, null, 67, null, 64, null, 60, null, 59, null, 62, null],
      chime:  [72, null, null, 76, 79, null, null, 74, 72, null, 76, null, 79, null, 71, null],
      flute:  [null, null, null, 79, null, null, 81, null, null, null, 79, 76, 74, null, 72, null],
    },
  },
  {
    id: 'clover-waltz',
    number: '02',
    title: 'Clover Waltz',
    subtitle: 'Three-quarter breeze under the oaks',
    meter: '3/4',
    keyLabel: 'G Major',
    defaultBpm: 100,
    stepsPerBar: 6,
    totalSteps: 12,
    description: 'A swaying woodland waltz where the brass oom-pah-pah sets an easy rhythm for glockenspiel bells and cedar piccolo.',
    patterns: {
      brass:  [43, null, null, 50, null, null, 48, null, null, 50, null, null],
      drum:   ['K', null, 'H', 'H', 'S', null, 'K', null, 'H', 'B', 'S', null],
      fiddle: [67, null, 71, 74, null, 71, 72, null, 69, 67, null, null],
      reed:   [59, null, 62, 66, null, 62, 64, null, 60, 59, null, null],
      chime:  [79, null, null, 78, null, 74, 76, null, null, 74, null, 71],
      flute:  [null, null, 83, null, null, 81, null, null, 79, 78, null, 74],
    },
  },
  {
    id: 'twilight-polka',
    number: '03',
    title: 'Twilight Polka',
    subtitle: 'Lively lantern-lit encore',
    meter: '2/4',
    keyLabel: 'F Major',
    defaultBpm: 126,
    stepsPerBar: 8,
    totalSteps: 16,
    description: 'Quick-stepping brass bounces and nimble reed hops built for the warm glow after sundown.',
    patterns: {
      brass:  [41, null, 48, null, 46, null, 48, null, 41, null, 48, null, 43, null, 48, null],
      drum:   ['K', 'S', 'K', 'S', 'K', 'S', 'K', 'B', 'K', 'S', 'K', 'S', 'K', 'H', 'S', 'S'],
      fiddle: [65, 69, 72, 69, 70, 72, 74, 72, 69, 72, 77, 72, 70, 69, 67, null],
      reed:   [60, null, 65, null, 62, null, 65, null, 60, null, 65, null, 64, null, 60, null],
      chime:  [77, null, 72, null, 74, null, 79, null, 77, null, 81, null, 79, null, 72, null],
      flute:  [null, 81, null, 84, null, 82, null, 81, null, 81, null, 84, 82, 81, 79, null],
    },
  },
  {
    id: 'sunrise-fanfare',
    number: '04',
    title: 'Sunrise Fanfare',
    subtitle: 'Open morning brass & bells',
    meter: '4/4',
    keyLabel: 'D Major',
    defaultBpm: 94,
    stepsPerBar: 8,
    totalSteps: 16,
    description: 'A dignified morning opener with stately brass fifths, open glockenspiel chimes, and soaring piccolo echoes.',
    patterns: {
      brass:  [50, null, null, 50, 45, null, null, 45, 47, null, null, 49, 50, null, 45, null],
      drum:   ['K', null, 'H', 'B', 'K', null, 'S', 'H', 'K', null, 'H', 'H', 'K', 'B', 'S', null],
      fiddle: [66, null, 69, 74, 73, null, 69, null, 71, null, 74, 73, 74, null, null, null],
      reed:   [62, null, 66, null, 61, null, 64, null, 62, null, 66, null, 66, null, 61, null],
      chime:  [74, null, 81, null, 76, null, 81, null, 79, null, 78, null, 74, null, 78, null],
      flute:  [null, null, null, 86, null, null, 85, null, null, null, 83, 81, 86, null, null, null],
    },
  },
];

export const ARCHIVE_NEIGHBORS = [
  { code: '000', status: 'Series Origin', note: 'Opening index slot of the 000–999 catalog.' },
  { code: '001', status: 'Prior Slot', note: 'Preceding entry in the 1,000-release sequence.' },
  { code: '002', status: 'Active Release', note: 'BUGAPP-002 — The Beetle Bandstand (this app).' },
  { code: '003', status: 'Next Slot', note: 'Following entry reserved in the open sequence.' },
] as const;

export function formatReleaseCode(num: number): string {
  const clamped = Math.max(0, Math.min(999, Math.round(num)));
  return String(clamped).padStart(3, '0');
}
