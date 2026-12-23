import type { ParcelFormat } from '../types/delivery';

interface ParcelGlyphProps {
  format: ParcelFormat;
  className?: string;
}

export function ParcelGlyph({ format, className = 'w-12 h-10' }: ParcelGlyphProps) {
  switch (format) {
    case 'matchbox':
      return (
        <svg viewBox="0 0 64 52" className={className} aria-hidden="true">
          <rect x="8" y="16" width="48" height="28" rx="3" fill="#C29B61" stroke="#141923" strokeWidth="1.5" />
          <path d="M8 16 L18 8 H54 L56 16 Z" fill="#DFC394" stroke="#141923" strokeWidth="1.5" strokeLinejoin="round" />
          <rect x="25" y="16" width="14" height="28" fill="#DFC394" stroke="#141923" strokeWidth="1.2" />
          <line x1="8" y1="30" x2="56" y2="30" stroke="#8C6937" strokeWidth="1.5" strokeDasharray="3 2" />
          <rect x="42" y="21" width="9" height="6" rx="1" fill="#FFFFFF" stroke="#141923" strokeWidth="1" />
        </svg>
      );
    case 'letter':
      return (
        <svg viewBox="0 0 64 52" className={className} aria-hidden="true">
          <rect x="6" y="11" width="52" height="32" rx="2.5" fill="#FFFFFF" stroke="#141923" strokeWidth="1.5" />
          <path d="M6 13 L32 29 L58 13" fill="none" stroke="#141923" strokeWidth="1.5" strokeLinejoin="round" />
          <rect x="44" y="17" width="9" height="10" rx="1" fill="#0080FF" />
          <line x1="12" y1="34" x2="29" y2="34" stroke="#526073" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="12" y1="38" x2="23" y2="38" stroke="#94A3B8" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );
    case 'tube':
      return (
        <svg viewBox="0 0 64 52" className={className} aria-hidden="true">
          <rect x="10" y="17" width="44" height="18" rx="4" fill="#DFC394" stroke="#141923" strokeWidth="1.5" />
          <ellipse cx="14" cy="26" rx="5" ry="9" fill="#C29B61" stroke="#141923" strokeWidth="1.5" />
          <ellipse cx="50" cy="26" rx="4.5" ry="8.5" fill="#FFFFFF" stroke="#141923" strokeWidth="1.5" />
          <line x1="25" y1="17" x2="25" y2="35" stroke="#141923" strokeWidth="1.4" />
          <line x1="39" y1="17" x2="39" y2="35" stroke="#141923" strokeWidth="1.4" />
          <rect x="28" y="21" width="8" height="10" rx="1" fill="#0080FF" />
        </svg>
      );
    case 'vial':
      return (
        <svg viewBox="0 0 64 52" className={className} aria-hidden="true">
          <rect x="26" y="7" width="12" height="7" rx="1.5" fill="#C29B61" stroke="#141923" strokeWidth="1.5" />
          <rect x="22" y="14" width="20" height="31" rx="7" fill="#FFFFFF" stroke="#141923" strokeWidth="1.5" />
          <path d="M23.5 29 H40.5 V38 C40.5 41.2 37.9 43.5 34.5 43.5 H29.5 C26.1 43.5 23.5 41.2 23.5 38 Z" fill="#D6EBFF" />
          <rect x="25" y="20" width="14" height="9" rx="1" fill="#F5F6F8" stroke="#141923" strokeWidth="1" />
          <line x1="28" y1="24.5" x2="36" y2="24.5" stroke="#0080FF" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
  }
}

interface PostmarkStampProps {
  code?: string;
  size?: number;
  className?: string;
}

export function PostmarkStamp({ code = '006', size = 84, className = '' }: PostmarkStampProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={className}
      aria-label={`Postmark BUGAPP-${code}`}
    >
      <circle cx="50" cy="50" r="45" fill="none" stroke="#141923" strokeWidth="1.8" />
      <circle cx="50" cy="50" r="36" fill="none" stroke="#141923" strokeWidth="1" strokeDasharray="3 2.5" />
      <text
        x="50"
        y="30"
        textAnchor="middle"
        fill="#141923"
        fontSize="8.5"
        fontFamily="IBM Plex Mono, monospace"
        fontWeight="600"
        letterSpacing="0.8"
      >
        TINY DEPT.
      </text>
      <text
        x="50"
        y="55"
        textAnchor="middle"
        fill="#005FCC"
        fontSize="15"
        fontFamily="IBM Plex Mono, monospace"
        fontWeight="600"
        letterSpacing="0.5"
      >
        {code}
      </text>
      <text
        x="50"
        y="72"
        textAnchor="middle"
        fill="#141923"
        fontSize="8"
        fontFamily="IBM Plex Mono, monospace"
        fontWeight="500"
        letterSpacing="0.6"
      >
        FREE POST
      </text>
    </svg>
  );
}
