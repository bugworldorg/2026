interface DashedSlugSvgProps {
  className?: string;
  stroke?: string;
  accent?: string;
  dashArray?: string;
  strokeWidth?: number;
  animate?: boolean;
  /** Flip horizontally so the slug faces left */
  flip?: boolean;
  ariaLabel?: string;
}

/**
 * Playful modernist vector interpretation of "The dashed slug" —
 * drawn with rhythmic rounded dashes and clean minimal form.
 */
export function DashedSlugSvg({
  className = 'w-full h-auto',
  stroke = '#111315',
  accent = '#0080FF',
  dashArray = '10 7',
  strokeWidth = 3.5,
  animate = true,
  flip = false,
  ariaLabel = 'The dashed slug illustration',
}: DashedSlugSvgProps) {
  return (
    <svg
      viewBox="0 0 260 112"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label={ariaLabel}
      style={flip ? { transform: 'scaleX(-1)' } : undefined}
    >
      {/* Trailing dashed glide line */}
      <path
        d="M12 88 C32 88, 42 84, 62 86"
        stroke={accent}
        strokeWidth={Math.max(2, strokeWidth - 1)}
        strokeLinecap="round"
        strokeDasharray="4 8"
        opacity="0.72"
        className={animate ? 'animate-dash-march-slow' : undefined}
      />

      {/* Inner dashed dorsal stripe following slug curve */}
      <path
        d="M84 68 C108 50, 148 44, 186 58"
        stroke={accent}
        strokeWidth={Math.max(2, strokeWidth - 0.5)}
        strokeLinecap="round"
        strokeDasharray="6 8"
        className={animate ? 'animate-dash-march' : undefined}
      />

      {/* Outer dashed slug silhouette */}
      <path
        d="M46 84 C60 66, 76 36, 122 31 C166 26, 198 44, 212 63 C220 73, 218 85, 202 86 L62 87 C51 87, 43 86, 46 84 Z"
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={dashArray}
        className={animate ? 'animate-dash-march' : undefined}
      />

      {/* Playful dashed feelers */}
      <path
        d="M206 56 C216 40, 226 30, 238 26"
        stroke={stroke}
        strokeWidth={Math.max(2.2, strokeWidth - 0.6)}
        strokeLinecap="round"
        strokeDasharray="5 5"
      />
      <path
        d="M214 64 C226 56, 236 51, 248 50"
        stroke={stroke}
        strokeWidth={Math.max(2, strokeWidth - 0.8)}
        strokeLinecap="round"
        strokeDasharray="4 5"
      />
      <circle cx="240" cy="25" r="3" fill={stroke} />
      <circle cx="249" cy="50" r="2.5" fill={accent} />

      {/* Grounded contact dash */}
      <line
        x1="54"
        y1="96"
        x2="210"
        y2="96"
        stroke={stroke}
        strokeOpacity="0.16"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="8 8"
      />
    </svg>
  );
}

/**
 * Compact dashed slug divider mark for series cells and section accents.
 */
export function DashedSlugMini({
  className = 'w-8 h-4',
  color = 'currentColor',
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 40 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M4 15 C9 7, 18 4, 28 8 C32 10, 34 14, 30 15 L6 15 Z"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="3.5 2.5"
      />
      <path
        d="M31 9 L36 4"
        stroke={color}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}
