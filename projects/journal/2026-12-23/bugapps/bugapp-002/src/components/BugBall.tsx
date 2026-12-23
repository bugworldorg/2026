import React from 'react';

interface BugBallProps {
  /** Diameter in pixels */
  size?: number;
  /** Whether to show a soft matte shadow ellipse resting below the ball */
  showShadow?: boolean;
  /** Incrementing key or boolean to trigger the subtle beat bounce animation */
  bounce?: boolean;
  /** Optional click handler (e.g. tap-tempo chime) */
  onClick?: () => void;
  /** Accessible label for screen readers */
  ariaLabel?: string;
  className?: string;
}

/**
 * The Bug Ball: strictly a smooth matte ball in exact color #0080FF,
 * completely faceless and limbless (no face, eyes, mouth, arms, or legs).
 */
export const BugBall: React.FC<BugBallProps> = ({
  size = 48,
  showShadow = true,
  bounce = false,
  onClick,
  ariaLabel = 'Bug Ball, smooth matte blue sphere',
  className = '',
}) => {
  const shadowWidth = Math.round(size * 0.78);
  const shadowHeight = Math.max(4, Math.round(size * 0.16));

  const ballVisual = (
    <span
      className={`inline-flex flex-col items-center justify-end select-none ${className}`}
      style={{ width: size, height: showShadow ? size + Math.round(shadowHeight * 0.7) : size }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={`block transition-transform duration-150 ${bounce ? 'animate-bugball-bounce' : ''}`}
      >
        {/* Pure smooth matte sphere in #0080FF — zero facial features, zero limbs, zero gloss */}
        <circle cx="50" cy="50" r="49" fill="#0080FF" />
      </svg>
      {showShadow && (
        <span
          aria-hidden="true"
          className="block rounded-full -mt-1 transition-transform duration-150"
          style={{
            width: shadowWidth,
            height: shadowHeight,
            backgroundColor: 'rgba(23, 42, 36, 0.22)',
            transform: bounce ? 'scaleX(0.86)' : 'scaleX(1)',
          }}
        />
      )}
    </span>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-label={ariaLabel}
        title="Bug Ball"
        className="group relative inline-flex items-center justify-center rounded-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0080FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F9F7F2] transition-transform duration-150 hover:scale-105 active:scale-95"
      >
        {ballVisual}
      </button>
    );
  }

  return (
    <span role="img" aria-label={ariaLabel} className="inline-flex items-center justify-center">
      {ballVisual}
    </span>
  );
};
