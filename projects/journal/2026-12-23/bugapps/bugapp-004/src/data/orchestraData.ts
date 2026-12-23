export type SectionId = 'strings' | 'woodwinds' | 'brass' | 'percussion';

export interface OrchestraSection {
  id: SectionId;
  name: string;
  leadBug: string;
  subtitle: string;
  color: string;
  tintBg: string;
  description: string;
  rangeLabel: string;
  voiceCount: number;
}

export type BugSpecies =
  | 'cicada-violin'
  | 'cicada-cello'
  | 'cricket-flute'
  | 'cricket-clarinet'
  | 'beetle-horn'
  | 'beetle-tuba'
  | 'firefly-chime'
  | 'mantis-timpani';

export interface BugMusician {
  id: string;
  name: string;
  seatLabel: string;
  section: SectionId;
  instrument: string;
  species: BugSpecies;
  pitchNote: string;
  midi: number;
  auditionMotif: number[];
  role: string;
  note: string;
  stageX: number; // SVG coordinate in 800x430 stage viewBox
  stageY: number;
}

export interface MovementPattern {
  strings: (number | null)[];
  woodwinds: (number | null)[];
  brass: (number | null)[];
  percussion: (string | null)[]; // 'timpani' | 'chime' | 'click' | null
}

export interface Movement {
  id: string;
  roman: string;
  title: string;
  keySignature: string;
  timeSignature: string;
  beatsPerBar: number;
  defaultBpm: number;
  durationLabel: string;
  steps: number;
  tempoMarking: string;
  programmeNote: string;
  pattern: MovementPattern;
}

export const SECTIONS: OrchestraSection[] = [
  {
    id: 'strings',
    name: 'Strings',
    leadBug: 'Cicada Ensemble',
    subtitle: 'Bowed elytra & warm harmonics',
    color: '#8C621F',
    tintBg: '#F6F1E6',
    description:
      'Four cicadas carry the lyrical heart of the orchestra with softly bowed saw-triangle blends and delicate vibrato.',
    rangeLabel: 'C3 – A5',
    voiceCount: 4,
  },
  {
    id: 'woodwinds',
    name: 'Woodwinds',
    leadBug: 'Cricket Chorus',
    subtitle: 'Breathy flutes & reed phrases',
    color: '#2B5B44',
    tintBg: '#ECF2EE',
    description:
      'Nimble crickets trade airy melodies and counterpoint above the strings, articulated with subtle breath transients.',
    rangeLabel: 'E4 – C6',
    voiceCount: 4,
  },
  {
    id: 'brass',
    name: 'Brass',
    leadBug: 'Beetle Choir',
    subtitle: 'Resonant horns & deep bass',
    color: '#9A3D26',
    tintBg: '#F7ECE8',
    description:
      'Armored beetles anchor every cadence with blooming lowpass swells that shift from hushed warmth to bold fanfares.',
    rangeLabel: 'D2 – G4',
    voiceCount: 4,
  },
  {
    id: 'percussion',
    name: 'Percussion',
    leadBug: 'Firefly & Mantis Battery',
    subtitle: 'Glittering chimes & crisp pulse',
    color: '#2F4668',
    tintBg: '#EBF0F5',
    description:
      'Fireflies ring FM bell chimes while mantises strike tuned timpani membranes and wooden elytra clicks.',
    rangeLabel: 'Tuned + Noise',
    voiceCount: 4,
  },
];

// Arranged in three graceful concentric amphitheatre arcs around the conductor's podium (400, 342)
export const MUSICIANS: BugMusician[] = [
  // Strings — front-left arc
  {
    id: 'str-1',
    name: 'Cadenza Cicada',
    seatLabel: 'S1',
    section: 'strings',
    instrument: 'First Violin',
    species: 'cicada-violin',
    pitchNote: 'E5',
    midi: 76,
    auditionMotif: [72, 76, 79, 84],
    role: 'Concertmaster',
    note: 'Leads entrances with a clean downward sweep of the bow and tunes the ensemble to A4.',
    stageX: 162,
    stageY: 294,
  },
  {
    id: 'str-2',
    name: 'Rosin Cicada',
    seatLabel: 'S2',
    section: 'strings',
    instrument: 'Second Violin',
    species: 'cicada-violin',
    pitchNote: 'C5',
    midi: 72,
    auditionMotif: [67, 72, 76],
    role: 'Inner Harmony',
    note: 'Weaves warm thirds underneath the concertmaster during quiet lyrical passages.',
    stageX: 212,
    stageY: 244,
  },
  {
    id: 'str-3',
    name: 'Amber Cicada',
    seatLabel: 'S3',
    section: 'strings',
    instrument: 'Viola',
    species: 'cicada-violin',
    pitchNote: 'G4',
    midi: 67,
    auditionMotif: [60, 64, 67],
    role: 'Mid Register Bridge',
    note: 'Glues the upper flutes to the brass bass line with mellow alto warmth.',
    stageX: 266,
    stageY: 298,
  },
  {
    id: 'str-4',
    name: 'Husk Cicada',
    seatLabel: 'S4',
    section: 'strings',
    instrument: 'Cello',
    species: 'cicada-cello',
    pitchNote: 'C4',
    midi: 60,
    auditionMotif: [48, 55, 60, 64],
    role: 'Principal Cello',
    note: 'Sings low, resonant arpeggios that sway beneath the waltz movement.',
    stageX: 292,
    stageY: 222,
  },

  // Woodwinds — inner center arc
  {
    id: 'ww-1',
    name: 'Chirrup Cricket',
    seatLabel: 'W1',
    section: 'woodwinds',
    instrument: 'Concert Flute',
    species: 'cricket-flute',
    pitchNote: 'G5',
    midi: 79,
    auditionMotif: [79, 81, 79, 76, 72],
    role: 'Principal Flute',
    note: 'Delivers fluttering ornaments and airy answering melodies across the hall.',
    stageX: 334,
    stageY: 162,
  },
  {
    id: 'ww-2',
    name: 'Reed Cricket',
    seatLabel: 'W2',
    section: 'woodwinds',
    instrument: 'Oboe',
    species: 'cricket-flute',
    pitchNote: 'A5',
    midi: 81,
    auditionMotif: [69, 72, 76, 81],
    role: 'Tuning Voice',
    note: 'Sounds the evening concert A before the Bug Ball raises the first beat.',
    stageX: 382,
    stageY: 146,
  },
  {
    id: 'ww-3',
    name: 'Hollow Cricket',
    seatLabel: 'W3',
    section: 'woodwinds',
    instrument: 'Clarinet',
    species: 'cricket-clarinet',
    pitchNote: 'E5',
    midi: 76,
    auditionMotif: [64, 67, 71, 76],
    role: 'Lyrical Counterpoint',
    note: 'Rounds out the mid-range with velvety hollow harmonics.',
    stageX: 432,
    stageY: 146,
  },
  {
    id: 'ww-4',
    name: 'Bramble Cricket',
    seatLabel: 'W4',
    section: 'woodwinds',
    instrument: 'Bassoon',
    species: 'cricket-clarinet',
    pitchNote: 'D4',
    midi: 62,
    auditionMotif: [50, 53, 57, 62],
    role: 'Playful Bass Reed',
    note: 'Hops between light staccato octaves whenever the finale gathers speed.',
    stageX: 482,
    stageY: 164,
  },

  // Brass — front-right arc
  {
    id: 'br-1',
    name: 'Burnish Beetle',
    seatLabel: 'B1',
    section: 'brass',
    instrument: 'French Horn',
    species: 'beetle-horn',
    pitchNote: 'G3',
    midi: 55,
    auditionMotif: [55, 62, 67],
    role: 'Principal Horn',
    note: 'Cushions chords with rounded brass blooms that soften the bright percussion.',
    stageX: 520,
    stageY: 222,
  },
  {
    id: 'br-2',
    name: 'Scarab Beetle',
    seatLabel: 'B2',
    section: 'brass',
    instrument: 'Trumpet',
    species: 'beetle-horn',
    pitchNote: 'C4',
    midi: 60,
    auditionMotif: [60, 64, 67, 72],
    role: 'Fanfare Lead',
    note: 'Cuts through the full ensemble during the final chords of Movement III.',
    stageX: 544,
    stageY: 298,
  },
  {
    id: 'br-3',
    name: 'Copper Beetle',
    seatLabel: 'B3',
    section: 'brass',
    instrument: 'Tenor Trombone',
    species: 'beetle-tuba',
    pitchNote: 'F3',
    midi: 53,
    auditionMotif: [53, 57, 60],
    role: 'Low Harmony',
    note: 'Bridges horn swells and tuba foundations with steady rhythmic punches.',
    stageX: 598,
    stageY: 244,
  },
  {
    id: 'br-4',
    name: 'Stag Beetle',
    seatLabel: 'B4',
    section: 'brass',
    instrument: 'Bass Tuba',
    species: 'beetle-tuba',
    pitchNote: 'C3',
    midi: 48,
    auditionMotif: [48, 43, 48],
    role: 'Orchestral Anchor',
    note: 'Carries every downbeat with a warm, unhurried low-frequency pulse.',
    stageX: 646,
    stageY: 294,
  },

  // Percussion — sweeping back tier
  {
    id: 'pc-1',
    name: 'Lumen Firefly',
    seatLabel: 'P1',
    section: 'percussion',
    instrument: 'Glockenspiel',
    species: 'firefly-chime',
    pitchNote: 'E6',
    midi: 88,
    auditionMotif: [84, 88, 91, 96],
    role: 'Upper Sparkle',
    note: 'Scatters shimmering bell overtones across cadences and resting measures.',
    stageX: 256,
    stageY: 112,
  },
  {
    id: 'pc-2',
    name: 'Tinder Firefly',
    seatLabel: 'P2',
    section: 'percussion',
    instrument: 'Triangle & Chimes',
    species: 'firefly-chime',
    pitchNote: 'C6',
    midi: 84,
    auditionMotif: [84, 79, 84],
    role: 'Shimmer Accent',
    note: 'Marks phrase endings with a single luminous harmonic ring.',
    stageX: 344,
    stageY: 76,
  },
  {
    id: 'pc-3',
    name: 'Tempo Mantis',
    seatLabel: 'P3',
    section: 'percussion',
    instrument: 'Timpani Pair',
    species: 'mantis-timpani',
    pitchNote: 'G2',
    midi: 43,
    auditionMotif: [48, 43, 48],
    role: 'Rhythmic Pulse',
    note: 'Answers the conductor’s podium with tuned kettledrum thumps.',
    stageX: 462,
    stageY: 76,
  },
  {
    id: 'pc-4',
    name: 'Click Mantis',
    seatLabel: 'P4',
    section: 'percussion',
    instrument: 'Woodblock',
    species: 'mantis-timpani',
    pitchNote: 'Snap',
    midi: 72,
    auditionMotif: [72, 76, 72],
    role: 'Pocket Timekeeper',
    note: 'Ticks out crisp off-beat wood accents to keep every wing synchronized.',
    stageX: 552,
    stageY: 112,
  },
];

export const MOVEMENTS: Movement[] = [
  {
    id: 'morning-dew',
    roman: 'I',
    title: 'Morning Dew Overture',
    keySignature: 'C Major',
    timeSignature: '4/4',
    beatsPerBar: 4,
    defaultBpm: 98,
    durationLabel: 'Looping score · 16 steps',
    steps: 16,
    tempoMarking: 'Allegretto grazioso',
    programmeNote:
      'Opens on a clear sunrise chord from the Cicada Strings before the Cricket Flute answers in crisp morning phrases over a steady Mantis pulse.',
    pattern: {
      // Cmaj -> Am -> F -> G progression
      strings: [
        72, null, 76, null, 79, null, 76, null,
        69, null, 72, null, 77, null, 74, null,
      ],
      woodwinds: [
        null, 79, null, 84, null, 81, 79, null,
        76, null, 79, null, 77, 76, 74, null,
      ],
      brass: [
        48, null, null, null, 55, null, null, null,
        45, null, null, null, 43, null, 55, null,
      ],
      percussion: [
        'timpani', null, 'click', null, 'chime', null, 'click', null,
        'timpani', null, 'click', 'chime', 'timpani', null, 'click', 'chime',
      ],
    },
  },
  {
    id: 'paper-lanterns',
    roman: 'II',
    title: 'Waltz of the Paper Lanterns',
    keySignature: 'A Minor',
    timeSignature: '3/4',
    beatsPerBar: 3,
    defaultBpm: 108,
    durationLabel: 'Looping score · 12 steps',
    steps: 12,
    tempoMarking: 'Tempo di valse',
    programmeNote:
      'A gentle three-beat sway in A minor. Firefly chimes catch the weak beats like lanterns drifting between warm cello roots and clarinet harmonies.',
    pattern: {
      // 4 bars of 3/4: Am | F | Dm | E
      strings: [
        69, 72, 76,
        77, 72, 69,
        74, 69, 72,
        71, 76, 71,
      ],
      woodwinds: [
        76, null, 81,
        null, 79, 77,
        76, null, 74,
        72, null, 76,
      ],
      brass: [
        45, null, null,
        41, null, null,
        50, null, null,
        40, null, 47,
      ],
      percussion: [
        'timpani', 'chime', 'click',
        'timpani', null, 'chime',
        'timpani', 'click', 'chime',
        'timpani', 'chime', null,
      ],
    },
  },
  {
    id: 'free-flight',
    roman: 'III',
    title: 'The Free Flight Finale',
    keySignature: 'G Major',
    timeSignature: '4/4',
    beatsPerBar: 4,
    defaultBpm: 126,
    durationLabel: 'Looping score · 16 steps',
    steps: 16,
    tempoMarking: 'Vivace giocoso',
    programmeNote:
      'The entire bug hall lifts together in bright G major. Brass fanfares trade brisk calls with shimmering chimes and dancing strings.',
    pattern: {
      // G -> D/F# -> Em -> C -> D -> G
      strings: [
        79, 74, 79, 83, 81, null, 79, 76,
        79, 74, 72, 74, 76, 79, 81, 83,
      ],
      woodwinds: [
        83, null, 86, null, 81, 83, 79, null,
        76, 79, 84, null, 81, null, 86, null,
      ],
      brass: [
        43, null, 55, null, 50, null, 54, null,
        52, null, 48, null, 50, 54, 55, null,
      ],
      percussion: [
        'timpani', 'click', 'chime', 'click', 'timpani', 'click', 'chime', 'chime',
        'timpani', 'click', 'timpani', 'click', 'timpani', 'chime', 'click', 'chime',
      ],
    },
  },
];

export const SERIES_TOTAL = 1000;
export const SERIES_INDEX = 4; // BUGAPP-004

export const NEARBY_SERIES_NOTES: Record<number, string> = {
  0: 'Series opener — first edition slot',
  1: 'Early chamber prototype slot',
  2: 'Reserved in the 000–999 index',
  3: 'Preceding release slot',
  4: 'The Bug Orchestra — this application',
  5: 'Following release slot',
  6: 'Reserved in the 000–999 index',
  999: 'Series finale — thousandth slot',
};

export function formatBugAppId(n: number): string {
  return `BUGAPP-${String(n).padStart(3, '0')}`;
}

export function midiToFrequency(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

const NOTE_NAMES = ['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'];
export function midiToNoteName(midi: number): string {
  const octave = Math.floor(midi / 12) - 1;
  return `${NOTE_NAMES[midi % 12]}${octave}`;
}
