export interface TrackPoint {
  x: number;
  y: number;
  tx: number; // unit tangent x
  ty: number; // unit tangent y
  nx: number; // unit normal x (points right of travel direction)
  ny: number; // unit normal y
  angleDeg: number; // heading in degrees
  curvature: number; // signed curvature magnitude
  t: number; // raw curve parameter [0, 2π)
  isUnderpass: boolean; // near t = π
  isOverpass: boolean; // near t = 0
}

export interface BoostPad {
  id: string;
  s: number; // normalized arc position [0, 1)
  laneOffset: number; // px from centerline (-18, 0, +18)
  label: string;
}

export interface SectorInfo {
  id: number;
  name: string;
  shortName: string;
  startS: number;
  endS: number;
}

export const VIEWBOX_W = 1000;
export const VIEWBOX_H = 540;
export const CENTER_X = 500;
export const CENTER_Y = 270;
export const AMP_X = 392;
export const AMP_Y = 336; // vertical peak is AMP_Y / 2 = 168px
export const TRACK_HALF_WIDTH = 34; // total asphalt width = 68px
export const LANE_OFFSETS = [-17, 0, 17] as const;

// Start/Finish line placed at the clean horizontal top of the West loop
const T_START = (7 * Math.PI) / 4;

// Raw Gerono infinity lemniscate slightly shaped for generous hairpin flow
function rawCurve(t: number): { x: number; y: number } {
  const sinT = Math.sin(t);
  const cosT = Math.cos(t);
  // Subtle squareness boost near outer loops gives a Grand Prix feel while keeping the clean ∞ crossing
  const x = CENTER_X + AMP_X * sinT;
  const y = CENTER_Y + (AMP_Y * 0.5) * Math.sin(2 * t) * (1 - 0.06 * cosT * cosT);
  return { x, y };
}

function rawDerivative(t: number): { dx: number; dy: number } {
  const eps = 1e-4;
  const p1 = rawCurve(t - eps);
  const p2 = rawCurve(t + eps);
  return {
    dx: (p2.x - p1.x) / (2 * eps),
    dy: (p2.y - p1.y) / (2 * eps),
  };
}

function rawSecondDerivative(t: number): { ddx: number; ddy: number } {
  const eps = 1e-3;
  const p0 = rawCurve(t - eps);
  const p1 = rawCurve(t);
  const p2 = rawCurve(t + eps);
  return {
    ddx: (p2.x - 2 * p1.x + p0.x) / (eps * eps),
    ddy: (p2.y - 2 * p1.y + p0.y) / (eps * eps),
  };
}

// Precompute uniform arc-length table for smooth constant-velocity racing
const SAMPLES = 720;
const cumLengths: number[] = [0];
const sampleTs: number[] = [];

for (let i = 0; i <= SAMPLES; i++) {
  const t = (T_START + (i / SAMPLES) * Math.PI * 2) % (Math.PI * 2);
  sampleTs.push(t);
  if (i > 0) {
    const prevT = (T_START + ((i - 1) / SAMPLES) * Math.PI * 2) % (Math.PI * 2);
    const pPrev = rawCurve(prevT);
    const pCurr = rawCurve(t);
    const segLen = Math.hypot(pCurr.x - pPrev.x, pCurr.y - pPrev.y);
    cumLengths.push(cumLengths[i - 1] + segLen);
  }
}

export const TOTAL_TRACK_LENGTH = cumLengths[SAMPLES];

function wrapAngleDiff(a: number, b: number): number {
  let d = a - b;
  while (d > Math.PI) d -= Math.PI * 2;
  while (d < -Math.PI) d += Math.PI * 2;
  return d;
}

export function normalizeS(s: number): number {
  const mod = s % 1;
  return mod < 0 ? mod + 1 : mod;
}

export function sToParam(s: number): number {
  const u = normalizeS(s);
  const targetLen = u * TOTAL_TRACK_LENGTH;

  let lo = 0;
  let hi = SAMPLES;
  while (lo < hi - 1) {
    const mid = (lo + hi) >> 1;
    if (cumLengths[mid] <= targetLen) lo = mid;
    else hi = mid;
  }

  const l0 = cumLengths[lo];
  const l1 = cumLengths[hi];
  const frac = l1 > l0 ? (targetLen - l0) / (l1 - l0) : 0;
  const t0 = T_START + (lo / SAMPLES) * Math.PI * 2;
  const t1 = T_START + (hi / SAMPLES) * Math.PI * 2;
  return (t0 + frac * (t1 - t0)) % (Math.PI * 2);
}

export function sampleTrack(s: number, laneOffset = 0): TrackPoint {
  const t = sToParam(s);
  const pos = rawCurve(t);
  const d = rawDerivative(t);
  const dd = rawSecondDerivative(t);
  const speed = Math.hypot(d.dx, d.dy) || 1;
  const tx = d.dx / speed;
  const ty = d.dy / speed;
  // Normal pointing to the right of forward travel
  const nx = -ty;
  const ny = tx;

  const cross = d.dx * dd.ddy - d.dy * dd.ddx;
  const curvature = cross / Math.pow(speed, 3);

  const distToOver = Math.abs(wrapAngleDiff(t, 0));
  const distToUnder = Math.abs(wrapAngleDiff(t, Math.PI));

  return {
    x: pos.x + nx * laneOffset,
    y: pos.y + ny * laneOffset,
    tx,
    ty,
    nx,
    ny,
    angleDeg: (Math.atan2(ty, tx) * 180) / Math.PI,
    curvature,
    t,
    isOverpass: distToOver < 0.24,
    isUnderpass: distToUnder < 0.24,
  };
}

// Build smooth closed SVG path for the entire infinity track
export function buildClosedPath(laneOffset = 0, steps = 280): string {
  const parts: string[] = [];
  for (let i = 0; i < steps; i++) {
    const p = sampleTrack(i / steps, laneOffset);
    parts.push(`${i === 0 ? 'M' : 'L'} ${p.x.toFixed(2)} ${p.y.toFixed(2)}`);
  }
  parts.push('Z');
  return parts.join(' ');
}

// Build an open SVG path around a target raw curve angle `centerT`
export function buildBridgeSegmentPath(
  centerT: number,
  halfSpanRad: number,
  laneOffset = 0,
  steps = 44
): string {
  const parts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = centerT - halfSpanRad + (i / steps) * halfSpanRad * 2;
    const pos = rawCurve(t);
    const d = rawDerivative(t);
    const len = Math.hypot(d.dx, d.dy) || 1;
    const nx = -d.dy / len;
    const ny = d.dx / len;
    const x = pos.x + nx * laneOffset;
    const y = pos.y + ny * laneOffset;
    parts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(2)} ${y.toFixed(2)}`);
  }
  return parts.join(' ');
}

// Precomputed path strings (computed once at module load)
export const TRACK_PATHS = {
  centerline: buildClosedPath(0, 300),
  leftEdge: buildClosedPath(-TRACK_HALF_WIDTH, 300),
  rightEdge: buildClosedPath(TRACK_HALF_WIDTH, 300),
  innerGuide: buildClosedPath(-17, 260),
  outerGuide: buildClosedPath(17, 260),
  // Underpass runs through t = π
  underpassCenter: buildBridgeSegmentPath(Math.PI, 0.34, 0, 48),
  // Overpass runs through t = 0
  overpassCenter: buildBridgeSegmentPath(0, 0.38, 0, 48),
  overpassLeftEdge: buildBridgeSegmentPath(0, 0.38, -TRACK_HALF_WIDTH, 48),
  overpassRightEdge: buildBridgeSegmentPath(0, 0.38, TRACK_HALF_WIDTH, 48),
  overpassLeftRail: buildBridgeSegmentPath(0, 0.36, -(TRACK_HALF_WIDTH + 6), 44),
  overpassRightRail: buildBridgeSegmentPath(0, 0.36, TRACK_HALF_WIDTH + 6, 44),
};

// Apex kerb segments placed on the outer sweeping corners of both loops
export const KERB_SEGMENTS: string[] = [
  // East loop outer hairpin
  buildBridgeSegmentPath(Math.PI / 2, 0.42, -TRACK_HALF_WIDTH - 2, 36),
  buildBridgeSegmentPath(Math.PI / 2, 0.42, TRACK_HALF_WIDTH + 2, 36),
  // West loop outer hairpin
  buildBridgeSegmentPath((3 * Math.PI) / 2, 0.42, -TRACK_HALF_WIDTH - 2, 36),
  buildBridgeSegmentPath((3 * Math.PI) / 2, 0.42, TRACK_HALF_WIDTH + 2, 36),
  // Bottom fast sweepers
  buildBridgeSegmentPath(Math.PI / 4, 0.2, TRACK_HALF_WIDTH + 2, 22),
  buildBridgeSegmentPath((5 * Math.PI) / 4, 0.2, -TRACK_HALF_WIDTH - 2, 22),
];

export const SECTORS: SectorInfo[] = [
  { id: 1, name: 'Bridge Straight', shortName: 'S1', startS: 0, endS: 0.25 },
  { id: 2, name: 'East Hairpin', shortName: 'S2', startS: 0.25, endS: 0.5 },
  { id: 3, name: 'Tunnel Drop', shortName: 'S3', startS: 0.5, endS: 0.75 },
  { id: 4, name: 'West Return', shortName: 'S4', startS: 0.75, endS: 1 },
];

export function getSectorForS(s: number): SectorInfo {
  const u = normalizeS(s);
  return SECTORS.find((sec) => u >= sec.startS && u < sec.endS) ?? SECTORS[0];
}

// Strategic speed boost strips around the figure-eight infinity loop
export const BOOST_PADS: BoostPad[] = [
  { id: 'pad-1', s: 0.19, laneOffset: -17, label: 'East Entry' },
  { id: 'pad-2', s: 0.43, laneOffset: 0, label: 'Back Chute' },
  { id: 'pad-3', s: 0.69, laneOffset: 17, label: 'West Sweep' },
  { id: 'pad-4', s: 0.91, laneOffset: -17, label: 'Home Run' },
];

// Decorative pure-SVG botanical trees/shrubs placed well outside the infinity track
export const PADDOCK_TREES: Array<{ x: number; y: number; r: number; shade: number }> = [
  { x: 56, y: 78, r: 16, shade: 0 },
  { x: 42, y: 112, r: 12, shade: 1 },
  { x: 76, y: 454, r: 18, shade: 2 },
  { x: 116, y: 486, r: 13, shade: 0 },
  { x: 944, y: 82, r: 17, shade: 1 },
  { x: 958, y: 118, r: 11, shade: 2 },
  { x: 922, y: 456, r: 16, shade: 0 },
  { x: 882, y: 492, r: 13, shade: 2 },
  { x: 500, y: 48, r: 14, shade: 1 },
  { x: 528, y: 44, r: 10, shade: 0 },
  { x: 472, y: 494, r: 15, shade: 2 },
  { x: 504, y: 502, r: 11, shade: 0 },
  { x: 268, y: 270, r: 22, shade: 1 },
  { x: 732, y: 270, r: 22, shade: 0 },
];

export const START_FINISH_POINT = sampleTrack(0, 0);
