import React from 'react';
import type { BeetleMusician } from '../data/bandstandData';

interface BeetleMusicianSpriteProps {
  musician: BeetleMusician;
  enabled: boolean;
  isPulsing: boolean;
  onToggle: () => void;
  size?: number;
}

/**
 * Playful stylized botanical beetle musician holding its bandstand instrument.
 * Clicking toggles the musician on/off inside the live bandstand ensemble.
 */
export const BeetleMusicianSprite: React.FC<BeetleMusicianSpriteProps> = ({
  musician,
  enabled,
  isPulsing,
  onToggle,
  size = 56,
}) => {
  const { id, stageName, instrument, shellColor, shellAccent } = musician;

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={enabled}
      aria-label={`${stageName} (${instrument}) — ${enabled ? 'Playing, click to rest' : 'Resting, click to play'}`}
      className={`group relative flex flex-col items-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0080FF] focus-visible:ring-offset-2 rounded-full transition-all duration-150 ${
        enabled ? 'opacity-100 scale-100' : 'opacity-45 grayscale scale-95 hover:opacity-75'
      }`}
    >
      {/* Subtle ground shadow */}
      <span
        aria-hidden="true"
        className="absolute bottom-0 left-1/2 -translate-x-1/2 rounded-full bg-[#172A24]/30 transition-transform duration-150"
        style={{ width: size * 0.72, height: size * 0.14 }}
      />

      <svg
        width={size}
        height={size}
        viewBox="0 0 80 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={`relative z-10 transition-transform duration-150 ${
          enabled && isPulsing
            ? id === 'drum' || id === 'brass'
              ? 'animate-beetle-hop'
              : 'animate-beetle-sway'
            : 'group-hover:-translate-y-0.5'
        }`}
      >
        {/* Fine curved antennae */}
        <path
          d="M35 23 C30 14, 24 12, 21 15"
          stroke="#172A24"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <path
          d="M45 23 C50 14, 56 12, 59 15"
          stroke="#172A24"
          strokeWidth="2.1"
          strokeLinecap="round"
        />

        {/* Beetle legs */}
        <path d="M27 42 L18 39 L15 44" stroke="#172A24" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M26 52 L17 53 L15 58" stroke="#172A24" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M29 61 L22 65 L20 69" stroke="#172A24" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M53 42 L62 39 L65 44" stroke="#172A24" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M54 52 L63 53 L65 58" stroke="#172A24" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M51 61 L58 65 L60 69" stroke="#172A24" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />

        {/* Oval wing-case body (elytra) */}
        <ellipse cx="40" cy="49" rx="15" ry="17" fill={shellColor} stroke="#172A24" strokeWidth="2" />
        {/* Soft elytra center seam & subtle sheen band */}
        <line x1="40" y1="33" x2="40" y2="65" stroke="#172A24" strokeWidth="1.5" opacity="0.65" />
        <path
          d="M32 39 C30 46, 31 54, 34 59"
          stroke={shellAccent}
          strokeWidth="3.2"
          strokeLinecap="round"
          opacity="0.72"
        />
        <path
          d="M48 39 C50 46, 49 54, 46 59"
          stroke={shellAccent}
          strokeWidth="3.2"
          strokeLinecap="round"
          opacity="0.55"
        />

        {/* Pronotum & head */}
        <ellipse cx="40" cy="30" rx="11" ry="6.5" fill={shellColor} stroke="#172A24" strokeWidth="2" />
        <circle cx="40" cy="24" r="5.2" fill="#172A24" />
        {/* Tiny ivory bandstand collar */}
        <path d="M32 33 Q40 36 48 33" stroke="#F9F7F2" strokeWidth="1.4" opacity="0.7" />

        {/* Individual instrument illustration */}
        {id === 'brass' && (
          <g>
            {/* Coiled pocket tuba wrapping shoulder */}
            <circle cx="52" cy="46" r="6.5" stroke="#D1A64E" strokeWidth="3.2" fill="none" />
            <path d="M46 49 L40 42" stroke="#D1A64E" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M56 41 L64 33 L68 38 L58 44 Z" fill="#D1A64E" stroke="#172A24" strokeWidth="1.3" />
          </g>
        )}

        {id === 'drum' && (
          <g>
            {/* Parade snare drum resting in front */}
            <rect x="27" y="45" width="26" height="14" rx="2.5" fill="#F4EFE2" stroke="#172A24" strokeWidth="1.8" />
            <path d="M27 48 L53 48" stroke="#A65E32" strokeWidth="2.5" />
            <path d="M27 56 L53 56" stroke="#A65E32" strokeWidth="2.5" />
            <path d="M30 48 L36 56 L42 48 L48 56 L52 48" stroke="#172A24" strokeWidth="1.2" opacity="0.65" />
            {/* Tiny drumsticks */}
            <line x1="25" y1="39" x2="36" y2="45" stroke="#C9985A" strokeWidth="2" strokeLinecap="round" />
            <line x1="55" y1="39" x2="44" y2="45" stroke="#C9985A" strokeWidth="2" strokeLinecap="round" />
          </g>
        )}

        {id === 'fiddle' && (
          <g>
            {/* Violin tucked neatly at angle */}
            <g transform="rotate(-24 44 48)">
              <ellipse cx="44" cy="52" rx="6" ry="8" fill="#B86B2F" stroke="#172A24" strokeWidth="1.6" />
              <line x1="44" y1="34" x2="44" y2="46" stroke="#172A24" strokeWidth="2.6" strokeLinecap="round" />
              <circle cx="44" cy="33" r="1.8" fill="#D1A64E" />
              {/* Bow */}
              <line x1="28" y1="49" x2="60" y2="54" stroke="#F4EFE2" strokeWidth="1.8" strokeLinecap="round" />
              <line x1="28" y1="48" x2="60" y2="53" stroke="#7D4E2D" strokeWidth="1" strokeLinecap="round" />
            </g>
          </g>
        )}

        {id === 'reed' && (
          <g>
            {/* Garden clarinet angled diagonally */}
            <line x1="39" y1="29" x2="59" y2="55" stroke="#172A24" strokeWidth="4" strokeLinecap="round" />
            <line x1="41" y1="31.5" x2="56" y2="51" stroke="#D1A64E" strokeWidth="1.2" strokeDasharray="2 3" />
            <path d="M56 51 L63 59 L55 58 Z" fill="#172A24" />
          </g>
        )}

        {id === 'chime' && (
          <g>
            {/* Brass glockenspiel bars */}
            <rect x="27" y="47" width="26" height="11" rx="1.8" fill="#3B2C22" stroke="#172A24" strokeWidth="1.4" />
            <rect x="30" y="49" width="3.5" height="7" rx="0.8" fill="#E3C16E" />
            <rect x="35.5" y="49" width="3.5" height="7" rx="0.8" fill="#E3C16E" />
            <rect x="41" y="49" width="3.5" height="7" rx="0.8" fill="#E3C16E" />
            <rect x="46.5" y="49" width="3.5" height="7" rx="0.8" fill="#E3C16E" />
            <line x1="56" y1="39" x2="45" y2="51" stroke="#F4EFE2" strokeWidth="1.7" strokeLinecap="round" />
            <circle cx="44" cy="52" r="2.2" fill="#D1A64E" />
          </g>
        )}

        {id === 'flute' && (
          <g>
            {/* Bright cedar piccolo held horizontally */}
            <line x1="25" y1="35" x2="62" y2="31" stroke="#DFC08A" strokeWidth="3.2" strokeLinecap="round" />
            <line x1="25" y1="35" x2="62" y2="31" stroke="#172A24" strokeWidth="0.9" opacity="0.5" />
            <circle cx="38" cy="33.5" r="0.9" fill="#172A24" />
            <circle cx="44" cy="32.8" r="0.9" fill="#172A24" />
            <circle cx="50" cy="32.2" r="0.9" fill="#172A24" />
          </g>
        )}
      </svg>

      {/* Clean tooltip label on hover/focus (never static clutter) */}
      <span className="pointer-events-none opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-150 absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap bg-[#172A24] text-[#F9F7F2] text-xs font-medium px-2.5 py-1 rounded shadow-sm z-30">
        {stageName} · {instrument}
      </span>
    </button>
  );
};
