import React from 'react';
import { AntennaConfig, TipStyle } from '../data/antennae';
import { buildAntennaPath } from '../utils/antennaSvg';

interface TipOrnamentProps {
  tip: TipStyle;
  tipColor: string;
  shaftColor: string;
  strokeWidth: number;
}

function TipOrnament({ tip, tipColor, shaftColor, strokeWidth }: TipOrnamentProps) {
  const sw = Math.max(2, strokeWidth * 0.65);

  switch (tip) {
    case 'orb':
      return <circle cx="0" cy="-2" r={7 + sw * 0.7} fill={tipColor} />;

    case 'pompom':
      return (
        <g>
          <circle cx="0" cy="-3" r="10.5" fill={tipColor} />
          <circle cx="-6" cy="-7" r="4.8" fill={tipColor} />
          <circle cx="6" cy="-7" r="4.8" fill={tipColor} />
          <circle cx="-7" cy="1" r="4.4" fill={tipColor} />
          <circle cx="7" cy="1" r="4.4" fill={tipColor} />
          <circle cx="0" cy="-10" r="4.8" fill={tipColor} />
        </g>
      );

    case 'trumpet':
      return (
        <g>
          <path
            d="M -3.5 2 L -11 -11 Q 0 -15 11 -11 L 3.5 2 Z"
            fill={tipColor}
            stroke={shaftColor}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <ellipse cx="0" cy="-11" rx="11" ry="3.2" fill="#14181F" opacity="0.24" />
        </g>
      );

    case 'tassel':
      return (
        <g>
          <circle cx="0" cy="0" r="3.6" fill={shaftColor} />
          <path
            d="M -2 2 L -7 14 M 0 2 L 0 16 M 2 2 L 7 14 M -1 2 L -3.5 15 M 1 2 L 3.5 15"
            stroke={tipColor}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </g>
      );

    case 'leaf':
      return (
        <g>
          <path d="M 0 2 C -12 -4, -12 -18, 0 -22 C 12 -18, 12 -4, 0 2 Z" fill={tipColor} />
          <line
            x1="0"
            y1="1"
            x2="0"
            y2="-16"
            stroke="#FFFFFF"
            strokeWidth="1.4"
            strokeLinecap="round"
            opacity="0.6"
          />
        </g>
      );

    case 'starburst': {
      const rays = Array.from({ length: 8 }, (_, i) => {
        const a = (i * Math.PI) / 4;
        return {
          x1: Math.cos(a) * 4,
          y1: Math.sin(a) * 4 - 2,
          x2: Math.cos(a) * 11.5,
          y2: Math.sin(a) * 11.5 - 2,
        };
      });
      return (
        <g>
          {rays.map((r, idx) => (
            <line
              key={idx}
              x1={r.x1}
              y1={r.y1}
              x2={r.x2}
              y2={r.y2}
              stroke={tipColor}
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          ))}
          <circle cx="0" cy="-2" r="4.8" fill={tipColor} />
        </g>
      );
    }

    case 'loop':
      return (
        <path
          d="M 0 2 C -10 -4, -10 -16, 0 -16 C 10 -16, 10 -4, 0 2"
          fill="none"
          stroke={tipColor}
          strokeWidth={sw + 1.2}
          strokeLinecap="round"
        />
      );

    case 'crown':
      return (
        <g>
          <path
            d="M 0 1 L -9 -10 M 0 1 L 0 -14 M 0 1 L 9 -10"
            stroke={shaftColor}
            strokeWidth={sw}
            strokeLinecap="round"
          />
          <circle cx="-9" cy="-10" r="3.2" fill={tipColor} />
          <circle cx="0" cy="-14" r="3.6" fill={tipColor} />
          <circle cx="9" cy="-10" r="3.2" fill={tipColor} />
        </g>
      );
  }
}

interface BugBallSpecimenProps {
  config: AntennaConfig;
  className?: string;
  animate?: boolean;
  hoverAnimate?: boolean;
  burstKey?: number;
  wind?: number; // 0..100
  showDimensions?: boolean;
  swayPeriodSec?: number;
  ariaLabel?: string;
}

/**
 * Pure SVG specimen rendering of a Bug Ball wearing silly antennae.
 * Strict Bug Ball standard: smooth matte #0080FF circle, completely faceless
 * and limbless (no face, eyes, mouth, arms, legs, or glossy highlight).
 */
export function BugBallSpecimen({
  config,
  className = '',
  animate = false,
  hoverAnimate = false,
  burstKey = 0,
  wind = 0,
  showDimensions = false,
  swayPeriodSec = 3.2,
  ariaLabel = 'Smooth matte blue Bug Ball wearing silly antennae',
}: BugBallSpecimenProps) {
  const cx = 160;
  const ballY = 216;
  const ballR = 46;
  const leftBaseX = cx - 18;
  const rightBaseX = cx + 18;
  const baseY = ballY - ballR + 14; // Tucked cleanly behind the smooth matte crown

  const windOffset = wind * 0.34;
  const left = buildAntennaPath(
    config.shaft,
    leftBaseX,
    baseY,
    -1,
    config.height,
    config.curl,
    config.splay,
    windOffset
  );
  const right = buildAntennaPath(
    config.shaft,
    rightBaseX,
    baseY,
    1,
    config.height,
    config.curl,
    config.splay,
    windOffset
  );

  const leftRot = config.asymmetry * 0.65 + wind * 0.14;
  const rightRot = config.asymmetry + wind * 0.14;

  const swayAmpDeg = `${(3.5 + wind * 0.08).toFixed(1)}deg`;
  const swayDurSec = `${Math.max(1.1, swayPeriodSec - wind * 0.018).toFixed(2)}s`;

  const svgStyle = {
    ['--sway-amp' as string]: swayAmpDeg,
    ['--sway-dur' as string]: swayDurSec,
  } as React.CSSProperties;

  const minY = Math.min(left.tipY, right.tipY) - 18;
  const heightSpanMm = Math.round(config.height);
  const spanWidthMm = Math.round(Math.abs(right.tipX - left.tipX));

  return (
    <svg
      viewBox="0 0 320 290"
      className={`select-none overflow-visible ${className}`}
      style={svgStyle}
      role="img"
      aria-label={ariaLabel}
    >
      {/* Optional archival drafting callouts */}
      {showDimensions && (
        <g opacity="0.55" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fill="#525B68">
          {/* Height axis */}
          <line x1="28" y1={Math.max(24, minY)} x2="28" y2={ballY - ballR} stroke="#525B68" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="23" y1={Math.max(24, minY)} x2="33" y2={Math.max(24, minY)} stroke="#525B68" strokeWidth="1" />
          <line x1="23" y1={ballY - ballR} x2="33" y2={ballY - ballR} stroke="#525B68" strokeWidth="1" />
          <text x="36" y={(Math.max(24, minY) + (ballY - ballR)) / 2 + 3} dominantBaseline="middle">
            {heightSpanMm} mm
          </text>

          {/* Span width axis */}
          <line
            x1={Math.max(18, Math.min(left.tipX, right.tipX) - 4)}
            y1="26"
            x2={Math.min(302, Math.max(left.tipX, right.tipX) + 4)}
            y2="26"
            stroke="#525B68"
            strokeWidth="1"
            strokeDasharray="3 3"
          />
          <text x={cx} y="18" textAnchor="middle">
            span {spanWidthMm} mm
          </text>

          {/* Centerline tick */}
          <line x1={cx} y1="34" x2={cx} y2={ballY - ballR - 6} stroke="#0080FF" strokeWidth="0.8" opacity="0.35" strokeDasharray="2 4" />
        </g>
      )}

      {/* Antennae layer (rendered behind the matte #0080FF ball so zero facial/socket dots appear on the ball) */}
      <g key={burstKey} className={burstKey > 0 ? 'animate-antenna-burst' : ''}>
        <g transform={`rotate(${leftRot.toFixed(2)} ${leftBaseX} ${baseY})`}>
          <g
            className={
              animate
                ? 'animate-antenna-left'
                : hoverAnimate
                  ? 'hover-sway-left'
                  : ''
            }
          >
            <path
              d={left.pathD}
              fill="none"
              stroke={config.shaftColor}
              strokeWidth={config.strokeWidth}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <g transform={`translate(${left.tipX.toFixed(2)} ${left.tipY.toFixed(2)}) rotate(${left.tipAngleDeg.toFixed(2)})`}>
              <TipOrnament
                tip={config.tip}
                tipColor={config.tipColor}
                shaftColor={config.shaftColor}
                strokeWidth={config.strokeWidth}
              />
            </g>
          </g>
        </g>

        <g transform={`rotate(${rightRot.toFixed(2)} ${rightBaseX} ${baseY})`}>
          <g
            className={
              animate
                ? 'animate-antenna-right'
                : hoverAnimate
                  ? 'hover-sway-right'
                  : ''
            }
          >
            <path
              d={right.pathD}
              fill="none"
              stroke={config.shaftColor}
              strokeWidth={config.strokeWidth}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <g transform={`translate(${right.tipX.toFixed(2)} ${right.tipY.toFixed(2)}) rotate(${right.tipAngleDeg.toFixed(2)})`}>
              <TipOrnament
                tip={config.tip}
                tipColor={config.tipColor}
                shaftColor={config.shaftColor}
                strokeWidth={config.strokeWidth}
              />
            </g>
          </g>
        </g>
      </g>

      {/* Soft flat contact shadow on archival paper */}
      <ellipse cx={cx} cy={ballY + ballR + 10} rx={36} ry={5} fill="#14181F" opacity="0.1" />

      {/* The Official Bug Ball: smooth matte #0080FF, completely faceless and limbless */}
      <circle cx={cx} cy={ballY} r={ballR} fill="#0080FF" />
    </svg>
  );
}
