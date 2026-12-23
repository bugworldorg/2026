export interface RacerProfile {
  id: string;
  number: string;
  name: string;
  team: string;
  color: string;
  accent: string;
  isBugBall: boolean;
  // Underlying physics stats (normalized roughly 0.90–1.08)
  baseSpeed: number; // fraction of track length per second at 1x
  cornerGrip: number; // 0-100: reduces slowdown in tight hairpins
  draftBonus: number; // 0-100: slipstream efficiency
  boostPower: number; // 0-100: boost acceleration strength
  consistency: number; // 0-100: smaller random variance
  preferredLane: number; // 0=inner(-17), 1=mid(0), 2=outer(17)
  note: string;
}

export const RACER_PROFILES: RacerProfile[] = [
  {
    id: 'bug-ball',
    number: '08',
    name: 'Bug Ball',
    team: 'BUGAPP Works',
    color: '#0080FF',
    accent: '#0080FF',
    isBugBall: true,
    baseSpeed: 0.0885,
    cornerGrip: 94,
    draftBonus: 92,
    boostPower: 95,
    consistency: 96,
    preferredLane: 1,
    note: 'Smooth matt #0080FF sphere. Faceless, limbless, pure momentum.',
  },
  {
    id: 'scarlet-dart',
    number: '01',
    name: 'Scarlet Dart',
    team: 'Apex Beetle Racing',
    color: '#D93829',
    accent: '#FEE2E2',
    isBugBall: false,
    baseSpeed: 0.089,
    cornerGrip: 86,
    draftBonus: 88,
    boostPower: 90,
    consistency: 84,
    preferredLane: 0,
    note: 'Late braker through the East Hairpin with punchy exit pace.',
  },
  {
    id: 'amber-hornet',
    number: '02',
    name: 'Amber Hornet',
    team: 'Sunbeam Scuderia',
    color: '#D97706',
    accent: '#FEF3C7',
    isBugBall: false,
    baseSpeed: 0.0872,
    cornerGrip: 90,
    draftBonus: 95,
    boostPower: 86,
    consistency: 90,
    preferredLane: 2,
    note: 'Master of slipstream overtakes approaching the central overpass.',
  },
  {
    id: 'moss-hopper',
    number: '03',
    name: 'Moss Hopper',
    team: 'Verge Racing',
    color: '#15803D',
    accent: '#DCFCE7',
    isBugBall: false,
    baseSpeed: 0.0865,
    cornerGrip: 95,
    draftBonus: 82,
    boostPower: 84,
    consistency: 93,
    preferredLane: 0,
    note: 'Carves the tight inner kerb lines with minimal tire drift.',
  },
  {
    id: 'slate-weevil',
    number: '04',
    name: 'Slate Weevil',
    team: 'Graphite Motorsport',
    color: '#334155',
    accent: '#E2E8F0',
    isBugBall: false,
    baseSpeed: 0.0876,
    cornerGrip: 85,
    draftBonus: 87,
    boostPower: 89,
    consistency: 89,
    preferredLane: 1,
    note: 'Steady long-run metronome built for endless infinity stints.',
  },
  {
    id: 'plum-beetle',
    number: '05',
    name: 'Plum Beetle',
    team: 'Velvet Carapace',
    color: '#7E22CE',
    accent: '#F3E8FF',
    isBugBall: false,
    baseSpeed: 0.086,
    cornerGrip: 89,
    draftBonus: 91,
    boostPower: 92,
    consistency: 82,
    preferredLane: 2,
    note: 'Unpredictable wild card who surges down the tunnel drop.',
  },
  {
    id: 'teal-runner',
    number: '06',
    name: 'Teal Runner',
    team: 'Lagoon Grand Prix',
    color: '#0F766E',
    accent: '#CCFBF1',
    isBugBall: false,
    baseSpeed: 0.0869,
    cornerGrip: 92,
    draftBonus: 85,
    boostPower: 83,
    consistency: 91,
    preferredLane: 1,
    note: 'Balanced cornering rhythm across both loops of the figure-eight.',
  },
  {
    id: 'copper-moth',
    number: '07',
    name: 'Copper Moth',
    team: 'Dusk Circuit Club',
    color: '#B45309',
    accent: '#FFEDD5',
    isBugBall: false,
    baseSpeed: 0.0854,
    cornerGrip: 88,
    draftBonus: 93,
    boostPower: 88,
    consistency: 86,
    preferredLane: 0,
    note: 'Tucks tight into the wake and launches off apex boost strips.',
  },
];

export interface RacerState {
  id: string;
  progress: number; // total laps completed as float (e.g. 3.42 = Lap 4, 42% done)
  s: number; // normalized [0, 1)
  lap: number; // integer completed laps
  speed: number; // current speed in laps/sec
  displaySpeedKmh: number; // playful scaled speed readout (e.g. 142 km/h)
  laneIndex: number; // target lane 0, 1, 2
  currentLaneOffset: number; // smoothed lateral offset in px
  boostEnergy: number; // 0..100
  isBoosting: boolean;
  boostTimer: number; // remaining seconds
  draftingBehind: string | null;
  lastLapTime: number | null; // seconds (at 1x base clock)
  bestLapTime: number | null;
  lapStartClock: number;
  lapHistory: number[]; // most recent 10 lap times
  sectorSplits: [number | null, number | null, number | null, number | null];
  currentSector: number;
  sectorStartClock: number;
  position: number;
  prevPosition: number;
  rankDelta: number;
  wobblePhase: number;
  laneCooldown: number;
  padCooldown: number;
  topSpeedKmh: number;
  overtakes: number;
}

export interface RaceEvent {
  id: number;
  clock: number;
  lap: number;
  text: string;
  kind: 'lap' | 'overtake' | 'record' | 'boost' | 'start';
  accentColor: string;
}

export interface StoredRecords {
  bestLapTime: number | null;
  bestLapRacer: string | null;
  mostLapsHeat: number;
  topSpeedKmh: number;
}

export const STORAGE_KEY = 'bugapp-008-records-v1';

export function loadStoredRecords(): StoredRecords {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { bestLapTime: null, bestLapRacer: null, mostLapsHeat: 0, topSpeedKmh: 0 };
    }
    const parsed = JSON.parse(raw) as Partial<StoredRecords>;
    return {
      bestLapTime: typeof parsed.bestLapTime === 'number' ? parsed.bestLapTime : null,
      bestLapRacer: typeof parsed.bestLapRacer === 'string' ? parsed.bestLapRacer : null,
      mostLapsHeat: typeof parsed.mostLapsHeat === 'number' ? parsed.mostLapsHeat : 0,
      topSpeedKmh: typeof parsed.topSpeedKmh === 'number' ? parsed.topSpeedKmh : 0,
    };
  } catch {
    return { bestLapTime: null, bestLapRacer: null, mostLapsHeat: 0, topSpeedKmh: 0 };
  }
}

export function saveStoredRecords(records: StoredRecords): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
  } catch {
    // Ignore storage quota or private-mode restrictions
  }
}

export function formatLapTime(seconds: number | null): string {
  if (seconds === null || !Number.isFinite(seconds)) return '--.--';
  return `${seconds.toFixed(2)}s`;
}

export function formatRaceClock(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  const tenths = Math.floor((seconds % 1) * 10);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}.${tenths}`;
}
