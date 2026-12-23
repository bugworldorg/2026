import React from 'react';

interface BugBallSvgProps {
  /** Center X in parent SVG coordinate system */
  cx: number;
  /** Center Y in parent SVG coordinate system */
  cy: number;
  /** Radius of the Bug Ball */
  r: number;
  /** Optional subtle ground shadow directly underneath the ball */
  showShadow?: boolean;
  /** Shadow vertical offset from cy + r */
  shadowOffsetY?: number;
  /** Unique ID prefix for matte shading gradient */
  uid?: string;
  /** Lighting mode strictly preserving a smooth matte finish (zero specular glare) */
  lighting?: 'flat' | 'soft' | 'overcast' | 'lamp';
}

/**
 * Official BUGAPP-003 Bug Ball primitive.
 * Strictly a smooth matte #0080FF ball — completely faceless and limbless.
 * No eyes, no mouth, no arms, no legs, no glossy specular highlights.
 */
export const BugBallSvg: React.FC<BugBallSvgProps> = ({
  cx,
  cy,
  r,
  showShadow = true,
  shadowOffsetY = 2,
  uid = 'bb',
  lighting = 'soft',
}) => {
  const gradId = `matte-bug-ball-${uid}`;

  // Extremely restrained matte tonal falloff only — pure #0080FF across the face of the ball,
  // zero white glare dots, zero plastic sheen.
  const edgeOpacity =
    lighting === 'flat' ? 0 : lighting === 'overcast' ? 0.08 : lighting === 'lamp' ? 0.16 : 0.11;
  const gradCx = lighting === 'lamp' ? '38%' : '44%';
  const gradCy = lighting === 'lamp' ? '34%' : '40%';

  return (
    <g aria-label="Smooth matte #0080FF Bug Ball, faceless and limbless">
      {showShadow && (
        <ellipse
          cx={cx}
          cy={cy + r + shadowOffsetY}
          rx={r * 0.88}
          ry={Math.max(2, r * 0.16)}
          fill="#1A1917"
          opacity={lighting === 'lamp' ? 0.16 : lighting === 'overcast' ? 0.09 : 0.12}
        />
      )}

      {lighting !== 'flat' ? (
        <>
          <defs>
            <radialGradient id={gradId} cx={gradCx} cy={gradCy} r="72%">
              <stop offset="0%" stopColor="#0080FF" />
              <stop offset="72%" stopColor="#0080FF" />
              <stop offset="100%" stopColor="#004C99" stopOpacity={edgeOpacity + 0.08} />
            </radialGradient>
          </defs>
          {/* Base pure #0080FF matte sphere */}
          <circle cx={cx} cy={cy} r={r} fill="#0080FF" />
          {/* Whisper-soft matte ambient falloff — strictly non-glossy */}
          <circle cx={cx} cy={cy} r={r} fill={`url(#${gradId})`} />
        </>
      ) : (
        <circle cx={cx} cy={cy} r={r} fill="#0080FF" />
      )}
    </g>
  );
};
