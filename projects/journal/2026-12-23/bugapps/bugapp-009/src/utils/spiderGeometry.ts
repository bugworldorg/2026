import type { LegSpec } from '../data/specimenData';

export interface JointChain {
  hip: { x: number; y: number };
  knee: { x: number; y: number };
  ankle: { x: number; y: number };
  foot: { x: number; y: number };
  pathD: string;
}

const DEG_TO_RAD = Math.PI / 180;

/**
 * Computes an articulated 3-segment SVG leg chain (femur -> tibia -> tarsus).
 * Supports animated sweep offsets, reach scale, and joint curl for both the
 * anatomy growth timeline and the live gait simulator.
 */
export function computeLegChain(
  leg: LegSpec,
  options?: {
    angleOverrideDeg?: number;
    angleOffsetDeg?: number;
    lengthScale?: number;
    curlFactor?: number;
    liftOffset?: number;
    hipShiftX?: number;
    hipShiftY?: number;
  }
): JointChain {
  const angleOffset = options?.angleOffsetDeg ?? 0;
  const baseAngle = (options?.angleOverrideDeg ?? leg.angleDeg) + angleOffset;
  const scale = options?.lengthScale ?? 1;
  const curl = options?.curlFactor ?? 1;
  const lift = options?.liftOffset ?? 0;

  const hip = {
    x: leg.hipX + (options?.hipShiftX ?? 0),
    y: leg.hipY + (options?.hipShiftY ?? 0),
  };

  // Femur arches slightly forward/outward depending on bendDir
  const femurAngle = (baseAngle + leg.bendDir * 18 * curl) * DEG_TO_RAD;
  const femurLen = leg.femurLen * scale;
  const knee = {
    x: hip.x + Math.cos(femurAngle) * femurLen,
    y: hip.y + Math.sin(femurAngle) * femurLen - lift * 0.55,
  };

  // Tibia bends back to form the classic spider silhouette
  const tibiaAngle = (baseAngle - leg.bendDir * 14 * curl) * DEG_TO_RAD;
  const tibiaLen = leg.tibiaLen * scale;
  const ankle = {
    x: knee.x + Math.cos(tibiaAngle) * tibiaLen,
    y: knee.y + Math.sin(tibiaAngle) * tibiaLen - lift * 0.35,
  };

  // Tarsus flares lightly at the tip
  const tarsusAngle = (baseAngle - leg.bendDir * 24 * curl) * DEG_TO_RAD;
  const tarsusLen = leg.tarsusLen * scale;
  const foot = {
    x: ankle.x + Math.cos(tarsusAngle) * tarsusLen,
    y: ankle.y + Math.sin(tarsusAngle) * tarsusLen - lift * 0.15,
  };

  const pathD = `M ${hip.x.toFixed(1)} ${hip.y.toFixed(1)} L ${knee.x.toFixed(1)} ${knee.y.toFixed(1)} L ${ankle.x.toFixed(1)} ${ankle.y.toFixed(1)} L ${foot.x.toFixed(1)} ${foot.y.toFixed(1)}`;

  return { hip, knee, ankle, foot, pathD };
}

/**
 * Simple 2D convex hull (Graham / Andrew monotone chain) used for the
 * Balance Bench support-polygon overlay.
 */
export function computeConvexHull(points: { x: number; y: number }[]): { x: number; y: number }[] {
  if (points.length <= 2) return points;
  const sorted = [...points].sort((a, b) => (a.x === b.x ? a.y - b.y : a.x - b.x));
  const cross = (o: { x: number; y: number }, a: { x: number; y: number }, b: { x: number; y: number }) =>
    (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x);

  const lower: { x: number; y: number }[] = [];
  for (const p of sorted) {
    while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], p) <= 0) {
      lower.pop();
    }
    lower.push(p);
  }
  const upper: { x: number; y: number }[] = [];
  for (let i = sorted.length - 1; i >= 0; i--) {
    const p = sorted[i];
    while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], p) <= 0) {
      upper.pop();
    }
    upper.push(p);
  }
  lower.pop();
  upper.pop();
  return lower.concat(upper);
}
