import type { RacerProfile } from '../lib/racers';

interface BugBallProps {
  size?: number;
  className?: string;
  label?: string;
}

/**
 * Official Bug Ball emblem.
 * Strictly a smooth matt ball in #0080FF — completely faceless and limbless.
 */
export function BugBall({ size = 40, className = '', label = 'Official Bug Ball' }: BugBallProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      role="img"
      aria-label={label}
      className={className}
    >
      <circle cx="50" cy="50" r="46" fill="#0080FF" />
    </svg>
  );
}

interface RacerBadgeSvgProps {
  profile: RacerProfile;
  size?: number;
  className?: string;
}

/**
 * Paddock preview SVG for each racer.
 * Bug Ball is always rendered strictly as a smooth matt #0080FF faceless, limbless ball.
 * Rival racers are stylized geometric top-down grand prix beetle shells (no cartoon faces).
 */
export function RacerBadgeSvg({ profile, size = 56, className = '' }: RacerBadgeSvgProps) {
  if (profile.isBugBall) {
    return <BugBall size={size} className={className} label="Bug Ball in smooth matt #0080FF" />;
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      role="img"
      aria-label={`${profile.name} racing shell`}
      className={className}
    >
      <g transform="translate(32 32)">
        {/* Geometric grand prix shell body */}
        <ellipse cx="0" cy="0" rx="22" ry="15" fill={profile.color} />
        {/* Clean rear wing bar */}
        <rect x="-25" y="-12" width="5" height="24" rx="2" fill="#141A17" />
        {/* Center motorsport stripe */}
        <rect x="-17" y="-2.5" width="35" height="5" fill={profile.accent} opacity="0.9" />
        {/* Shell seam arc */}
        <path
          d="M 4 -14.2 A 14 14 0 0 0 4 14.2"
          fill="none"
          stroke="#141A17"
          strokeWidth="1.5"
          strokeOpacity="0.28"
        />
        {/* Crisp nose cone marker */}
        <path d="M 14 -6 L 22 0 L 14 6 Z" fill={profile.accent} opacity="0.95" />
      </g>
    </svg>
  );
}

interface TrackRacerSvgProps {
  profile: RacerProfile;
  x: number;
  y: number;
  angleDeg: number;
  isSelected: boolean;
  isBoosting: boolean;
  isDrafting: boolean;
  showLabels: boolean;
  onSelect: (id: string) => void;
}

/**
 * Racer graphic positioned on the SVG infinity circuit.
 * Bug Ball (#08) is strictly a smooth matt #0080FF circle with zero face, eyes, mouth, arms, or legs.
 */
export function TrackRacerSvg({
  profile,
  x,
  y,
  angleDeg,
  isSelected,
  isBoosting,
  isDrafting,
  showLabels,
  onSelect,
}: TrackRacerSvgProps) {
  return (
    <g
      transform={`translate(${x.toFixed(2)} ${y.toFixed(2)})`}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(profile.id);
      }}
      className="cursor-pointer"
      role="button"
      tabIndex={0}
      aria-label={`Select racer ${profile.number} ${profile.name}`}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(profile.id);
        }
      }}
    >
      {/* Rotated directional cues & vehicle geometry */}
      <g transform={`rotate(${angleDeg.toFixed(1)})`}>
        {/* Trailing boost slipstream chevrons behind the racer */}
        {isBoosting && (
          <g opacity="0.9">
            <path
              d="M -20 -6 L -14 0 L -20 6"
              fill="none"
              stroke={profile.isBugBall ? '#0080FF' : '#F59E0B'}
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M -28 -5 L -23 0 L -28 5"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.85"
            />
          </g>
        )}

        {/* Subtle drafting slipstream arc in front */}
        {isDrafting && !isBoosting && (
          <path
            d="M 16 -8 Q 21 0 16 8"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            strokeDasharray="2 3"
            opacity="0.7"
          />
        )}

        {/* Grounded contact shadow on asphalt */}
        <ellipse
          cx="-1"
          cy="2"
          rx={profile.isBugBall ? 11.5 : 13.5}
          ry={profile.isBugBall ? 11.5 : 8.5}
          fill="#0A0F0D"
          opacity="0.34"
        />

        {/* Selection ring drawn strictly OUTSIDE the Bug Ball surface */}
        {isSelected && (
          <circle
            cx="0"
            cy="0"
            r="16.5"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.8"
            strokeDasharray="4 3"
            opacity="0.95"
          />
        )}

        {profile.isBugBall ? (
          /* Pure smooth matt #0080FF Bug Ball: NO face, NO eyes, NO mouth, NO arms, NO legs, NO gloss */
          <circle cx="0" cy="0" r="11" fill="#0080FF" />
        ) : (
          /* Stylized geometric grand prix rival shell (no cartoon face/limbs) */
          <g>
            <rect x="-15" y="-7.5" width="3.5" height="15" rx="1" fill="#141A17" />
            <ellipse cx="0" cy="0" rx="12.5" ry="8.2" fill={profile.color} stroke="#FFFFFF" strokeWidth="1" strokeOpacity="0.65" />
            <rect x="-10" y="-1.8" width="20" height="3.6" fill={profile.accent} opacity="0.92" />
            <path d="M 7 -4 L 12.5 0 L 7 4 Z" fill={profile.accent} opacity="0.9" />
          </g>
        )}
      </g>

      {/* Optional crisp number tag placed offset outside the racer so Bug Ball stays untouched */}
      {showLabels && (
        <g transform="translate(0 -19)">
          <rect
            x="-11"
            y="-7.5"
            width="22"
            height="13"
            rx="2.5"
            fill={isSelected ? '#141A17' : 'rgba(20, 26, 23, 0.84)'}
            stroke={isSelected ? '#FFFFFF' : 'rgba(255,255,255,0.35)'}
            strokeWidth="0.9"
          />
          <text
            x="0"
            y="2.1"
            textAnchor="middle"
            fontSize="8.5"
            fontFamily="IBM Plex Mono, monospace"
            fontWeight="600"
            fill="#FFFFFF"
          >
            {profile.number}
          </text>
        </g>
      )}
    </g>
  );
}
