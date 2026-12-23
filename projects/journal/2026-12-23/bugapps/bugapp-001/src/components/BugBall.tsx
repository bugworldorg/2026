interface BugBallProps {
  /** Diameter in pixels */
  size?: number;
  className?: string;
  /** Optional subtle ground shadow below the ball */
  showShadow?: boolean;
  /** Optional label for screen readers */
  label?: string;
  onClick?: () => void;
}

/**
 * Bug Ball: strictly a smooth matte ball in color #0080FF.
 * Completely faceless and limbless — no face, eyes, mouth, arms, or legs.
 */
export function BugBall({
  size = 64,
  className = '',
  showShadow = true,
  label = 'Smooth matte #0080FF Bug Ball',
  onClick,
}: BugBallProps) {
  const shadowWidth = Math.round(size * 0.78);
  const shadowHeight = Math.max(6, Math.round(size * 0.14));

  const sphereStyle = {
    width: `${size}px`,
    height: `${size}px`,
  };

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-label={label}
        className={`group relative inline-flex flex-col items-center justify-end focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0080FF] rounded-full cursor-pointer ${className}`}
      >
        <div
          className="bug-ball-matte transition-transform duration-200 ease-out group-hover:scale-105 group-active:scale-95"
          style={sphereStyle}
          aria-hidden="true"
        />
        {showShadow && (
          <div
            aria-hidden="true"
            className="mt-1.5 rounded-full bg-[#111315]/14 blur-[2px] transition-transform duration-200 group-hover:scale-105"
            style={{ width: `${shadowWidth}px`, height: `${shadowHeight}px` }}
          />
        )}
      </button>
    );
  }

  return (
    <div
      role="img"
      aria-label={label}
      className={`relative inline-flex flex-col items-center justify-end ${className}`}
    >
      <div className="bug-ball-matte" style={sphereStyle} aria-hidden="true" />
      {showShadow && (
        <div
          aria-hidden="true"
          className="mt-1.5 rounded-full bg-[#111315]/14 blur-[2px]"
          style={{ width: `${shadowWidth}px`, height: `${shadowHeight}px` }}
        />
      )}
    </div>
  );
}
