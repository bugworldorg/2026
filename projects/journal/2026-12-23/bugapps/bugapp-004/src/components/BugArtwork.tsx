import type { BugSpecies, SectionId } from '../data/orchestraData';

interface BugBallProps {
  size?: number;
  className?: string;
  label?: string;
}

/**
 * The iconic Bug Ball: strictly a smooth, flat matte #0080FF sphere.
 * Completely faceless and limbless — zero eyes, mouth, arms, legs, or gloss.
 */
export function BugBall({
  size = 96,
  className = '',
  label = 'Smooth matte #0080FF Bug Ball, faceless and limbless',
}: BugBallProps) {
  return (
    <span
      role="img"
      aria-label={label}
      className={`inline-block shrink-0 rounded-full ${className}`}
      style={{
        width: size,
        height: size,
        backgroundColor: '#0080FF',
      }}
    />
  );
}

/**
 * Pure SVG editorial vignettes depicting each bug musician and instrument.
 * Built strictly from vector shapes — zero raster images.
 */
export function BugMusicianSvg({
  species,
  color,
  className = 'w-full h-36',
}: {
  species: BugSpecies;
  color: string;
  className?: string;
}) {
  switch (species) {
    case 'cicada-violin':
      return (
        <svg viewBox="0 0 220 130" className={className} fill="none" aria-hidden="true">
          {/* Staff lines */}
          <path d="M12 88H208M12 96H208M12 104H208" stroke="#E0D9CE" strokeWidth="1" />
          {/* Acoustic violin body */}
          <path
            d="M114 48C104 48 100 58 105 65C108 69 108 72 104 76C97 82 99 97 112 99C125 101 131 89 125 78C122 72 123 68 126 64C131 57 125 48 114 48Z"
            fill={color}
            fillOpacity="0.16"
            stroke={color}
            strokeWidth="1.8"
          />
          <rect x="112" y="24" width="4" height="28" rx="1" fill={color} />
          <circle cx="114" cy="22" r="4.5" stroke={color} strokeWidth="1.6" />
          <path d="M108 69C109 67 109 64 108 62M120 69C119 67 119 64 120 62" stroke={color} strokeWidth="1.3" strokeLinecap="round" />
          {/* Violin bow */}
          <path d="M68 79L166 56" stroke="#1C1917" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M70 82L164 59" stroke="#8C621F" strokeWidth="0.9" opacity="0.6" />
          {/* Stylized cicada wings */}
          <ellipse cx="66" cy="56" rx="22" ry="11" transform="rotate(-24 66 56)" fill="#FBF9F5" stroke={color} strokeWidth="1.6" />
          <ellipse cx="70" cy="64" rx="18" ry="8" transform="rotate(-12 70 64)" fill={color} fillOpacity="0.12" stroke={color} strokeWidth="1.2" />
          <path d="M52 49C47 39 39 34 32 34" stroke="#1C1917" strokeWidth="1.3" strokeLinecap="round" />
          <path d="M58 46C55 37 51 31 45 28" stroke="#1C1917" strokeWidth="1.3" strokeLinecap="round" />
          {/* Minimal insect thorax/abdomen */}
          <ellipse cx="72" cy="68" rx="13" ry="8.5" fill={color} />
          <circle cx="57" cy="60" r="6" fill="#1C1917" />
        </svg>
      );

    case 'cicada-cello':
      return (
        <svg viewBox="0 0 220 130" className={className} fill="none" aria-hidden="true">
          <path d="M12 94H208M12 102H208M12 110H208" stroke="#E0D9CE" strokeWidth="1" />
          {/* Tall cello silhouette */}
          <path
            d="M116 32C102 32 97 46 104 56C109 62 108 66 102 72C92 81 95 103 116 105C137 103 140 81 130 72C124 66 123 62 128 56C135 46 130 32 116 32Z"
            fill={color}
            fillOpacity="0.18"
            stroke={color}
            strokeWidth="1.8"
          />
          <rect x="113" y="14" width="6" height="22" rx="1.5" fill={color} />
          <line x1="116" y1="105" x2="116" y2="118" stroke="#1C1917" strokeWidth="2" />
          <line x1="116" y1="32" x2="116" y2="96" stroke="#1C1917" strokeWidth="0.9" strokeDasharray="2 0" />
          <path d="M107 70C109 66 109 62 107 58M125 70C123 66 123 62 125 58" stroke={color} strokeWidth="1.4" strokeLinecap="round" />
          {/* Bow across strings */}
          <path d="M62 78L174 70" stroke="#1C1917" strokeWidth="1.7" strokeLinecap="round" />
          {/* Cicada silhouette */}
          <ellipse cx="64" cy="54" rx="22" ry="10" transform="rotate(-18 64 54)" fill="#FBF9F5" stroke={color} strokeWidth="1.5" />
          <ellipse cx="70" cy="68" rx="14" ry="9" fill={color} />
          <circle cx="56" cy="58" r="6" fill="#1C1917" />
          <path d="M51 50C44 42 36 39 29 40" stroke="#1C1917" strokeWidth="1.3" strokeLinecap="round" />
          <path d="M57 46C54 38 49 32 42 31" stroke="#1C1917" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );

    case 'cricket-flute':
      return (
        <svg viewBox="0 0 220 130" className={className} fill="none" aria-hidden="true">
          <path d="M12 86H208M12 94H208M12 102H208" stroke="#E0D9CE" strokeWidth="1" />
          {/* Floating airy musical notes */}
          <circle cx="152" cy="34" r="3.5" fill={color} />
          <path d="M155.5 34V18L171 22V38" stroke={color} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="167.5" cy="38" r="3.5" fill={color} />
          {/* Concert flute */}
          <rect x="64" y="60" width="122" height="7" rx="3.5" fill="#FBF9F5" stroke="#1C1917" strokeWidth="1.6" />
          <circle cx="88" cy="63.5" r="1.6" fill={color} />
          <circle cx="102" cy="63.5" r="1.6" fill={color} />
          <circle cx="116" cy="63.5" r="1.6" fill={color} />
          <circle cx="130" cy="63.5" r="1.6" fill={color} />
          <circle cx="144" cy="63.5" r="1.6" fill={color} />
          <circle cx="158" cy="63.5" r="1.6" fill={color} />
          <circle cx="172" cy="63.5" r="1.6" fill={color} />
          {/* Cricket silhouette */}
          <ellipse cx="62" cy="76" rx="18" ry="8" transform="rotate(14 62 76)" fill={color} fillOpacity="0.2" stroke={color} strokeWidth="1.5" />
          <ellipse cx="64" cy="74" rx="13" ry="7.5" fill={color} />
          <circle cx="77" cy="62" r="6" fill="#1C1917" />
          {/* Long expressive cricket antennae */}
          <path d="M77 56C82 40 94 31 112 29" stroke="#1C1917" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M74 55C69 39 58 30 43 28" stroke="#1C1917" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );

    case 'cricket-clarinet':
      return (
        <svg viewBox="0 0 220 130" className={className} fill="none" aria-hidden="true">
          <path d="M12 90H208M12 98H208M12 106H208" stroke="#E0D9CE" strokeWidth="1" />
          {/* Clarinet tube + flared bell */}
          <path
            d="M84 42L142 96L154 90L148 106L134 102L78 48Z"
            fill={color}
            fillOpacity="0.18"
            stroke="#1C1917"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <circle cx="96" cy="59" r="1.8" fill={color} />
          <circle cx="107" cy="69" r="1.8" fill={color} />
          <circle cx="118" cy="79" r="1.8" fill={color} />
          <circle cx="129" cy="89" r="1.8" fill={color} />
          {/* Curved wave arcs */}
          <path d="M162 86C171 80 176 70 175 60" stroke={color} strokeWidth="1.4" strokeLinecap="round" />
          <path d="M170 92C182 83 188 70 187 56" stroke={color} strokeWidth="1.2" strokeLinecap="round" opacity="0.55" />
          {/* Cricket musician */}
          <ellipse cx="62" cy="66" rx="18" ry="8.5" transform="rotate(-12 62 66)" fill={color} />
          <circle cx="76" cy="48" r="6.5" fill="#1C1917" />
          <path d="M74 42C70 28 58 21 44 21" stroke="#1C1917" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M79 42C87 28 100 22 114 24" stroke="#1C1917" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );

    case 'beetle-horn':
      return (
        <svg viewBox="0 0 220 130" className={className} fill="none" aria-hidden="true">
          <path d="M12 92H208M12 100H208M12 108H208" stroke="#E0D9CE" strokeWidth="1" />
          {/* Coiled French Horn */}
          <circle cx="132" cy="66" r="24" stroke={color} strokeWidth="5.5" strokeOpacity="0.25" />
          <circle cx="132" cy="66" r="24" stroke={color} strokeWidth="1.9" />
          <circle cx="132" cy="66" r="14" stroke="#1C1917" strokeWidth="1.4" />
          {/* Flared horn bell */}
          <path
            d="M150 52C160 46 171 42 180 34L188 58C176 56 164 58 154 64Z"
            fill={color}
            fillOpacity="0.22"
            stroke="#1C1917"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <line x1="90" y1="59" x2="108" y2="59" stroke="#1C1917" strokeWidth="2" />
          {/* Rounded beetle shell */}
          <path d="M46 74C46 54 63 44 79 44C91 44 96 54 96 68C96 81 84 86 70 86C56 86 46 82 46 74Z" fill={color} />
          <path d="M72 44V86" stroke="#FBF9F5" strokeWidth="1.4" opacity="0.7" />
          <circle cx="94" cy="59" r="6" fill="#1C1917" />
          <path d="M97 53C104 42 112 36 122 36" stroke="#1C1917" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );

    case 'beetle-tuba':
      return (
        <svg viewBox="0 0 220 130" className={className} fill="none" aria-hidden="true">
          <path d="M12 94H208M12 102H208M12 110H208" stroke="#E0D9CE" strokeWidth="1" />
          {/* Grand brass tuba */}
          <path
            d="M104 42H144C158 42 164 52 164 66C164 82 154 94 134 94C116 94 108 82 108 66V50"
            stroke={color}
            strokeWidth="7"
            strokeOpacity="0.22"
            strokeLinecap="round"
          />
          <path
            d="M104 42H144C158 42 164 52 164 66C164 82 154 94 134 94C116 94 108 82 108 66V50"
            stroke="#1C1917"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <ellipse cx="106" cy="30" rx="18" ry="8" fill={color} fillOpacity="0.25" stroke="#1C1917" strokeWidth="1.6" />
          <path d="M96 36L104 50H112L116 36" stroke="#1C1917" strokeWidth="1.5" />
          {/* Valves */}
          <rect x="128" y="54" width="4" height="16" fill={color} />
          <rect x="135" y="54" width="4" height="16" fill={color} />
          <rect x="142" y="54" width="4" height="16" fill={color} />
          {/* Stag beetle shell */}
          <path d="M40 76C40 52 60 40 78 40C92 40 97 54 97 70C97 86 84 92 67 92C51 92 40 86 40 76Z" fill={color} />
          <path d="M68 41V91" stroke="#FBF9F5" strokeWidth="1.4" opacity="0.7" />
          <circle cx="94" cy="60" r="6.5" fill="#1C1917" />
          {/* Curved antler-like stag mandibles */}
          <path d="M98 54C104 44 100 35 90 32" stroke="#1C1917" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case 'firefly-chime':
      return (
        <svg viewBox="0 0 220 130" className={className} fill="none" aria-hidden="true">
          <path d="M12 92H208M12 100H208M12 108H208" stroke="#E0D9CE" strokeWidth="1" />
          {/* Glockenspiel chime bars */}
          <rect x="92" y="48" width="12" height="44" rx="2" fill={color} fillOpacity="0.2" stroke="#1C1917" strokeWidth="1.5" />
          <rect x="110" y="54" width="12" height="38" rx="2" fill={color} fillOpacity="0.2" stroke="#1C1917" strokeWidth="1.5" />
          <rect x="128" y="60" width="12" height="32" rx="2" fill={color} fillOpacity="0.2" stroke="#1C1917" strokeWidth="1.5" />
          <rect x="146" y="66" width="12" height="26" rx="2" fill={color} fillOpacity="0.2" stroke="#1C1917" strokeWidth="1.5" />
          <rect x="164" y="72" width="12" height="20" rx="2" fill={color} fillOpacity="0.2" stroke="#1C1917" strokeWidth="1.5" />
          {/* Mallet */}
          <line x1="84" y1="30" x2="112" y2="54" stroke="#1C1917" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="114" cy="56" r="4" fill={color} />
          {/* Resonant chime shimmer lines */}
          <circle cx="114" cy="36" r="2.2" fill="#0080FF" />
          <path d="M114 26V21M123 30L127 26M105 30L101 26" stroke="#0080FF" strokeWidth="1.3" strokeLinecap="round" />
          {/* Firefly silhouette */}
          <ellipse cx="52" cy="56" rx="18" ry="8" transform="rotate(-24 52 56)" fill="#FBF9F5" stroke={color} strokeWidth="1.4" />
          <ellipse cx="58" cy="68" rx="11" ry="7" fill={color} />
          <circle cx="48" cy="70" r="4.5" fill="#D9A441" opacity="0.85" />
          <circle cx="67" cy="62" r="5.5" fill="#1C1917" />
          <path d="M68 56C72 46 79 41 86 41" stroke="#1C1917" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );

    case 'mantis-timpani':
    default:
      return (
        <svg viewBox="0 0 220 130" className={className} fill="none" aria-hidden="true">
          <path d="M12 94H208M12 102H208M12 110H208" stroke="#E0D9CE" strokeWidth="1" />
          {/* Timpani kettle pair */}
          <path d="M98 66C98 88 112 98 128 98C144 98 158 88 158 66Z" fill={color} fillOpacity="0.24" stroke="#1C1917" strokeWidth="1.6" />
          <ellipse cx="128" cy="66" rx="30" ry="8" fill="#FBF9F5" stroke="#1C1917" strokeWidth="1.7" />
          <path d="M144 76C144 92 154 100 168 100C182 100 192 92 192 76Z" fill={color} fillOpacity="0.16" stroke="#1C1917" strokeWidth="1.5" />
          <ellipse cx="168" cy="76" rx="24" ry="6.5" fill="#FBF9F5" stroke="#1C1917" strokeWidth="1.5" />
          {/* Drumsticks */}
          <line x1="94" y1="36" x2="120" y2="62" stroke="#1C1917" strokeWidth="1.7" strokeLinecap="round" />
          <circle cx="122" cy="63" r="4.5" fill={color} />
          <line x1="158" y1="34" x2="136" y2="60" stroke="#1C1917" strokeWidth="1.7" strokeLinecap="round" />
          <circle cx="135" cy="62" r="4.5" fill={color} />
          {/* Slender mantis silhouette */}
          <ellipse cx="56" cy="78" rx="20" ry="6.5" transform="rotate(-14 56 78)" fill={color} />
          <path d="M68 72L82 44" stroke={color} strokeWidth="5.5" strokeLinecap="round" />
          <circle cx="84" cy="39" r="5" fill="#1C1917" />
          <path d="M84 34C80 24 72 19 63 18" stroke="#1C1917" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M86 34C92 25 99 20 107 20" stroke="#1C1917" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );
  }
}

export function SectionIcon({ section, className = 'w-4 h-4' }: { section: SectionId; className?: string }) {
  switch (section) {
    case 'strings':
      return (
        <svg viewBox="0 0 20 20" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <path d="M10 3v14M7 5c0 2 6 2 6 5s-6 3-6 5" strokeLinecap="round" />
          <path d="M4 13L16 7" strokeLinecap="round" />
        </svg>
      );
    case 'woodwinds':
      return (
        <svg viewBox="0 0 20 20" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <rect x="2" y="8" width="16" height="4" rx="2" />
          <circle cx="7" cy="10" r="0.8" fill="currentColor" />
          <circle cx="10" cy="10" r="0.8" fill="currentColor" />
          <circle cx="13" cy="10" r="0.8" fill="currentColor" />
        </svg>
      );
    case 'brass':
      return (
        <svg viewBox="0 0 20 20" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <circle cx="9" cy="10" r="5" />
          <path d="M13 8l5-3v10l-5-3" strokeLinejoin="round" />
        </svg>
      );
    case 'percussion':
      return (
        <svg viewBox="0 0 20 20" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <ellipse cx="10" cy="9" rx="6.5" ry="2.8" />
          <path d="M3.5 9c0 4.5 3 7 6.5 7s6.5-2.5 6.5-7" />
        </svg>
      );
  }
}
