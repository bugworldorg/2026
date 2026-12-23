interface BugBallProps {
  size?: number;
  withShadow?: boolean;
  className?: string;
  label?: string;
}

/**
 * Bug Ball: strictly a smooth matte ball in color #0080FF,
 * completely faceless and limbless (no face, eyes, mouth, arms, or legs).
 */
export function BugBall({
  size = 40,
  withShadow = false,
  className = '',
  label = 'Smooth matte blue Bug Ball',
}: BugBallProps) {
  if (!withShadow) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        className={className}
        role="img"
        aria-label={label}
      >
        <circle cx="50" cy="50" r="46" fill="#0080FF" />
      </svg>
    );
  }

  return (
    <svg
      width={size}
      height={Math.round(size * 1.12)}
      viewBox="0 0 100 112"
      className={className}
      role="img"
      aria-label={label}
    >
      <ellipse cx="50" cy="102" rx="31" ry="6" fill="#141923" fillOpacity="0.14" />
      <circle cx="50" cy="52" r="44" fill="#0080FF" />
    </svg>
  );
}
