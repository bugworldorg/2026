import React from 'react';
import { BugInvention, SchematicKey } from '../data/inventions';
import { BugBallSvg } from './BugBallSvg';

interface PatentIllustrationProps {
  invention: BugInvention;
  viewMode?: 'ink' | 'grid' | 'annotated';
  className?: string;
}

const INK = '#1A1917';
const MUTED = '#6E6960';
const RULE = '#C8C2B6';
const ACCENT = '#005FCC';
const STAMP = '#B42318';

function renderSchematicContent(
  schematic: SchematicKey,
  includesBugBall: boolean,
  uid: string
): React.ReactNode {
  switch (schematic) {
    case 'opera-chair':
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          {/* Floor datum line */}
          <line x1="36" y1="168" x2="284" y2="168" stroke={RULE} strokeWidth="1" strokeDasharray="3 3" />
          {/* Velvet seat base & folding legs */}
          <line x1="158" y1="126" x2="146" y2="168" stroke={INK} strokeWidth="2" />
          <line x1="214" y1="126" x2="226" y2="168" stroke={INK} strokeWidth="2" />
          <line x1="154" y1="150" x2="218" y2="150" stroke={MUTED} strokeWidth="1.2" />
          {/* Seat cushion */}
          <rect x="148" y="114" width="76" height="14" rx="2" fill="#ECE8DF" stroke={INK} strokeWidth="1.8" />
          {/* Hinged curved backrest */}
          <path d="M214 114 L228 56 Q229 48 220 48 L208 48 L202 114 Z" fill="#F6F4EE" stroke={INK} strokeWidth="1.8" />
          {/* Folding hinge circle */}
          <circle cx="212" cy="121" r="4" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
          {/* Decorative armrest */}
          <path d="M164 114 L164 96 L204 96" fill="none" stroke={INK} strokeWidth="1.6" />
          {/* Dimension line */}
          <line x1="148" y1="182" x2="224" y2="182" stroke={MUTED} strokeWidth="0.9" />
          <line x1="148" y1="178" x2="148" y2="186" stroke={MUTED} strokeWidth="0.9" />
          <line x1="224" y1="178" x2="224" y2="186" stroke={MUTED} strokeWidth="0.9" />
          <text x="186" y="193" textAnchor="middle" fontSize="8" fill={MUTED} fontFamily="IBM Plex Mono, monospace">
            14 mm
          </text>
          {/* Smooth matte #0080FF Bug Ball, faceless and limbless, resting beside the chair */}
          {includesBugBall && <BugBallSvg cx={108} cy={146} r={22} uid={`${uid}-chair`} />}
        </g>
      );

    case 'leaf-umbrella':
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          <line x1="34" y1="172" x2="286" y2="172" stroke={RULE} strokeWidth="1" strokeDasharray="3 3" />
          {/* Raindrop projection ticks intentionally missing the Bug Ball */}
          {[142, 168, 196, 224].map((x, idx) => (
            <line
              key={x}
              x1={x}
              y1={28 + (idx % 2) * 8}
              x2={x}
              y2={42 + (idx % 2) * 8}
              stroke={ACCENT}
              strokeWidth="1.1"
              opacity="0.45"
            />
          ))}
          {/* Freestanding shaft & base shifted off-center */}
          <rect x="172" y="164" width="44" height="8" rx="1" fill="#ECE8DF" stroke={INK} strokeWidth="1.6" />
          <line x1="194" y1="54" x2="194" y2="164" stroke={INK} strokeWidth="2" />
          {/* Leaf canopy */}
          <path
            d="M124 88 Q154 44 194 48 Q234 44 264 88 Q232 78 194 84 Q156 78 124 88 Z"
            fill="#ECE8DF"
            stroke={INK}
            strokeWidth="1.8"
          />
          {/* Leaf midribs */}
          <path d="M194 48 L158 81 M194 48 L194 84 M194 48 L230 81" fill="none" stroke={MUTED} strokeWidth="1" />
          {/* Offset dry-zone guide */}
          <rect
            x="128"
            y="88"
            width="132"
            height="84"
            fill="none"
            stroke={MUTED}
            strokeWidth="0.9"
            strokeDasharray="3 4"
          />
          <text x="194" y="188" textAnchor="middle" fontSize="8" fill={MUTED} fontFamily="IBM Plex Mono, monospace">
            DRY ZONE (+4 mm OFFSET)
          </text>
          {includesBugBall && <BugBallSvg cx={92} cy={150} r={22} uid={`${uid}-umb`} />}
        </g>
      );

    case 'dust-escalator':
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          <line x1="28" y1="168" x2="292" y2="168" stroke={RULE} strokeWidth="1" />
          {/* Escalator base body */}
          <polygon
            points="58,168 158,108 214,108 262,168"
            fill="#F6F4EE"
            stroke={INK}
            strokeWidth="1.8"
          />
          {/* Decorative handrail */}
          <path d="M58 150 L158 90 L214 90 L262 150" fill="none" stroke={INK} strokeWidth="2.2" />
          {/* Steps ascending then politely returning to zero */}
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const x = 68 + i * 15;
            const y = 160 - i * 9;
            return (
              <path key={i} d={`M${x} ${y} L${x + 12} ${y} L${x + 12} ${y - 7}`} fill="none" stroke={MUTED} strokeWidth="1.4" />
            );
          })}
          {/* Return slide arrow */}
          <path d="M214 118 L248 158" fill="none" stroke={ACCENT} strokeWidth="1.3" strokeDasharray="3 2" />
          {/* Elevation note */}
          <line x1="186" y1="108" x2="186" y2="168" stroke={MUTED} strokeWidth="0.9" strokeDasharray="2 3" />
          <text x="186" y="186" textAnchor="middle" fontSize="8" fill={MUTED} fontFamily="IBM Plex Mono, monospace">
            RISE +3 mm / NET GAIN 0 mm
          </text>
          {includesBugBall && <BugBallSvg cx={112} cy={104} r={16} showShadow={false} uid={`${uid}-esc`} />}
        </g>
      );

    case 'echo-chamber':
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          <line x1="36" y1="168" x2="284" y2="168" stroke={RULE} strokeWidth="1" />
          {/* Cutaway acoustic dome */}
          <path
            d="M78 168 L78 122 A82 78 0 0 1 242 122 L242 168"
            fill="#F6F4EE"
            stroke={INK}
            strokeWidth="2"
          />
          <path
            d="M90 168 L90 124 A70 66 0 0 1 230 124 L230 168"
            fill="#FFFFFF"
            stroke={MUTED}
            strokeWidth="1.1"
          />
          {/* Baffle rings representing silence reverberating */}
          <circle cx="160" cy="138" r="38" fill="none" stroke={ACCENT} strokeWidth="1" strokeDasharray="3 4" opacity="0.5" />
          <circle cx="160" cy="138" r="54" fill="none" stroke={ACCENT} strokeWidth="0.8" strokeDasharray="2 5" opacity="0.35" />
          {/* Base plinth */}
          <rect x="64" y="168" width="192" height="8" fill="#ECE8DF" stroke={INK} strokeWidth="1.4" />
          <text x="160" y="191" textAnchor="middle" fontSize="8" fill={MUTED} fontFamily="IBM Plex Mono, monospace">
            0.0 dB AMPLIFIED CHAMBER
          </text>
          {includesBugBall && <BugBallSvg cx={160} cy={146} r={20} uid={`${uid}-echo`} />}
        </g>
      );

    case 'red-carpet':
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          <line x1="28" y1="168" x2="292" y2="168" stroke={RULE} strokeWidth="1" />
          {/* Twin wooden spool drum */}
          <circle cx="76" cy="148" r="20" fill="#ECE8DF" stroke={INK} strokeWidth="1.8" />
          <circle cx="76" cy="148" r="8" fill="#FFFFFF" stroke={INK} strokeWidth="1.4" />
          {/* Rolled carpet cylinder cross-section */}
          <path d="M76 168 L266 168 L254 152 L88 152 Z" fill={STAMP} opacity="0.85" stroke={INK} strokeWidth="1.4" />
          {/* Center trim stripe */}
          <line x1="88" y1="160" x2="258" y2="160" stroke="#FFFFFF" strokeWidth="1" strokeDasharray="6 4" opacity="0.7" />
          {/* Fringe teeth */}
          {[256, 260, 264, 268].map((x) => (
            <line key={x} x1={x} y1={154} x2={x + 6} y2={154} stroke={STAMP} strokeWidth="1.2" />
          ))}
          {/* Unroll direction arrow */}
          <line x1="112" y1="138" x2="232" y2="138" stroke={MUTED} strokeWidth="1" />
          <polygon points="232,135 239,138 232,141" fill={MUTED} />
          <text x="168" y="187" textAnchor="middle" fontSize="8" fill={MUTED} fontFamily="IBM Plex Mono, monospace">
            62 mm CEREMONIAL RUNWAY
          </text>
          {includesBugBall && <BugBallSvg cx={166} cy={112} r={21} shadowOffsetY={21} uid={`${uid}-carpet`} />}
        </g>
      );

    case 'queue-barrier':
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          <line x1="32" y1="168" x2="288" y2="168" stroke={RULE} strokeWidth="1" />
          {/* Left stanchion */}
          <rect x="64" y="160" width="32" height="8" rx="1" fill="#ECE8DF" stroke={INK} strokeWidth="1.6" />
          <line x1="80" y1="88" x2="80" y2="160" stroke={INK} strokeWidth="3" />
          <circle cx="80" cy="84" r="6" fill="#FFFFFF" stroke={INK} strokeWidth="1.6" />
          {/* Right stanchion */}
          <rect x="224" y="160" width="32" height="8" rx="1" fill="#ECE8DF" stroke={INK} strokeWidth="1.6" />
          <line x1="240" y1="88" x2="240" y2="160" stroke={INK} strokeWidth="3" />
          <circle cx="240" cy="84" r="6" fill="#FFFFFF" stroke={INK} strokeWidth="1.6" />
          {/* Velvet catenary cord */}
          <path d="M84 94 Q160 132 236 94" fill="none" stroke={STAMP} strokeWidth="3.5" />
          <path d="M84 94 Q160 132 236 94" fill="none" stroke={INK} strokeWidth="0.9" opacity="0.35" />
          {/* Queue slot floor marker */}
          <line x1="126" y1="176" x2="194" y2="176" stroke={MUTED} strokeWidth="1" strokeDasharray="3 3" />
          <text x="160" y="190" textAnchor="middle" fontSize="8" fill={MUTED} fontFamily="IBM Plex Mono, monospace">
            WAIT HERE · MAX CAPACITY 1
          </text>
          {includesBugBall && <BugBallSvg cx={160} cy={146} r={20} uid={`${uid}-queue`} />}
        </g>
      );

    case 'counter-fan':
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          <line x1="28" y1="168" x2="292" y2="168" stroke={RULE} strokeWidth="1" />
          {/* Left fan mast & rotor */}
          <line x1="68" y1="78" x2="68" y2="168" stroke={INK} strokeWidth="2" />
          <rect x="52" y="162" width="32" height="6" fill="#ECE8DF" stroke={INK} strokeWidth="1.5" />
          <circle cx="68" cy="78" r="24" fill="none" stroke={MUTED} strokeWidth="1" strokeDasharray="3 3" />
          <ellipse cx="68" cy="59" rx="5" ry="13" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
          <ellipse cx="68" cy="97" rx="5" ry="13" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
          <circle cx="68" cy="78" r="4.5" fill={INK} />
          {/* Right fan mast & rotor */}
          <line x1="252" y1="78" x2="252" y2="168" stroke={INK} strokeWidth="2" />
          <rect x="236" y="162" width="32" height="6" fill="#ECE8DF" stroke={INK} strokeWidth="1.5" />
          <circle cx="252" cy="78" r="24" fill="none" stroke={MUTED} strokeWidth="1" strokeDasharray="3 3" />
          <ellipse cx="252" cy="59" rx="5" ry="13" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
          <ellipse cx="252" cy="97" rx="5" ry="13" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
          <circle cx="252" cy="78" r="4.5" fill={INK} />
          {/* Opposing airflow lines cancelling out at center */}
          <line x1="98" y1="70" x2="146" y2="70" stroke={ACCENT} strokeWidth="1.4" />
          <line x1="98" y1="86" x2="146" y2="86" stroke={ACCENT} strokeWidth="1.4" />
          <line x1="222" y1="70" x2="174" y2="70" stroke={ACCENT} strokeWidth="1.4" />
          <line x1="222" y1="86" x2="174" y2="86" stroke={ACCENT} strokeWidth="1.4" />
          {/* Equilibrium crosshair */}
          <line x1="160" y1="54" x2="160" y2="104" stroke={INK} strokeWidth="1" strokeDasharray="2 3" />
          <text x="160" y="187" textAnchor="middle" fontSize="8" fill={MUTED} fontFamily="IBM Plex Mono, monospace">
            +1 DRAFT + (-1 DRAFT) = 0.000 m/s
          </text>
          {includesBugBall && <BugBallSvg cx={160} cy={146} r={20} uid={`${uid}-fan`} />}
        </g>
      );

    case 'pebble-scale':
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          <line x1="36" y1="168" x2="284" y2="168" stroke={RULE} strokeWidth="1" />
          {/* Central pillar */}
          <rect x="130" y="160" width="60" height="8" rx="1" fill="#ECE8DF" stroke={INK} strokeWidth="1.6" />
          <line x1="160" y1="62" x2="160" y2="160" stroke={INK} strokeWidth="2.4" />
          {/* Balance beam */}
          <line x1="74" y1="74" x2="246" y2="74" stroke={INK} strokeWidth="2.2" />
          <polygon points="160,56 154,70 166,70" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
          {/* Left pan */}
          <line x1="80" y1="74" x2="64" y2="128" stroke={MUTED} strokeWidth="1.1" />
          <line x1="80" y1="74" x2="96" y2="128" stroke={MUTED} strokeWidth="1.1" />
          <path d="M56 128 Q80 142 104 128 Z" fill="#ECE8DF" stroke={INK} strokeWidth="1.6" />
          {/* Control pebble */}
          <ellipse cx="80" cy="124" rx="10" ry="7" fill="#C4BEB2" stroke={INK} strokeWidth="1.2" />
          {/* Right pan */}
          <line x1="240" y1="74" x2="224" y2="128" stroke={MUTED} strokeWidth="1.1" />
          <line x1="240" y1="74" x2="256" y2="128" stroke={MUTED} strokeWidth="1.1" />
          <path d="M216 128 Q240 142 264 128 Z" fill="#ECE8DF" stroke={INK} strokeWidth="1.6" />
          {/* Identical backup pebble */}
          <ellipse cx="240" cy="124" rx="10" ry="7" fill="#C4BEB2" stroke={INK} strokeWidth="1.2" />
          <text x="160" y="187" textAnchor="middle" fontSize="8" fill={MUTED} fontFamily="IBM Plex Mono, monospace">
            RESULT: PEBBLE = PEBBLE
          </text>
        </g>
      );

    case 'yawn-bell':
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          <line x1="36" y1="168" x2="284" y2="168" stroke={RULE} strokeWidth="1" />
          {/* Cork base ring */}
          <rect x="92" y="158" width="136" height="10" rx="2" fill="#ECE8DF" stroke={INK} strokeWidth="1.6" />
          {/* Glass cloche */}
          <path
            d="M104 158 L104 98 A56 52 0 0 1 216 98 L216 158"
            fill="#FFFFFF"
            fillOpacity="0.6"
            stroke={INK}
            strokeWidth="1.8"
          />
          {/* Top knob */}
          <circle cx="160" cy="40" r="6" fill="#ECE8DF" stroke={INK} strokeWidth="1.5" />
          {/* Inner brass bell outline */}
          <path d="M138 118 Q138 82 160 82 Q182 82 182 118 Z" fill="#F6F4EE" stroke={INK} strokeWidth="1.4" />
          <circle cx="160" cy="122" r="4" fill={MUTED} />
          <text x="160" y="187" textAnchor="middle" fontSize="8" fill={MUTED} fontFamily="IBM Plex Mono, monospace">
            MUFFLED TO 0.02 dB
          </text>
          {includesBugBall && <BugBallSvg cx={70} cy={148} r={18} uid={`${uid}-bell`} />}
        </g>
      );

    case 'dew-coaster':
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          {/* Isometric / orthographic cork coaster */}
          <ellipse cx="160" cy="142" rx="92" ry="26" fill="#ECE8DF" stroke={INK} strokeWidth="1.8" />
          <ellipse cx="160" cy="136" rx="92" ry="26" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
          <ellipse cx="160" cy="136" rx="74" ry="19" fill="#F6F4EE" stroke={MUTED} strokeWidth="1.2" />
          {/* Solitary dewdrop outline sitting on top */}
          <path
            d="M160 116 Q168 128 168 134 A8 8 0 0 1 152 134 Q152 128 160 116 Z"
            fill="#0080FF"
            fillOpacity="0.22"
            stroke={ACCENT}
            strokeWidth="1.4"
          />
          {/* Crosshair guide */}
          <line x1="160" y1="62" x2="160" y2="108" stroke={MUTED} strokeWidth="0.9" strokeDasharray="3 3" />
          <text x="160" y="54" textAnchor="middle" fontSize="8" fill={MUTED} fontFamily="IBM Plex Mono, monospace">
            DROPLET CAPACITY: 1.8 mm
          </text>
          <text x="160" y="186" textAnchor="middle" fontSize="8" fill={MUTED} fontFamily="IBM Plex Mono, monospace">
            16 mm RECESSED CORK RING
          </text>
        </g>
      );

    case 'sunroof':
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          <line x1="34" y1="168" x2="286" y2="168" stroke={RULE} strokeWidth="1" />
          {/* Ceiling beam frame */}
          <rect x="64" y="48" width="192" height="14" fill="#ECE8DF" stroke={INK} strokeWidth="1.8" />
          {/* 2mm sunroof aperture cut out */}
          <rect x="148" y="46" width="24" height="18" fill="#FFFFFF" stroke={INK} strokeWidth="1.6" />
          {/* Vertical beam of sunlight */}
          <polygon points="148,64 172,64 188,168 132,168" fill="#0080FF" opacity="0.09" />
          <line x1="148" y1="64" x2="132" y2="168" stroke={ACCENT} strokeWidth="0.9" strokeDasharray="3 4" />
          <line x1="172" y1="64" x2="188" y2="168" stroke={ACCENT} strokeWidth="0.9" strokeDasharray="3 4" />
          {/* Side crank handle */}
          <path d="M220 62 L220 82 L238 82" fill="none" stroke={INK} strokeWidth="1.8" />
          <circle cx="238" cy="82" r="3" fill={INK} />
          <text x="160" y="187" textAnchor="middle" fontSize="8" fill={MUTED} fontFamily="IBM Plex Mono, monospace">
            2 mm × 2 mm RATIONED DAYLIGHT
          </text>
          {includesBugBall && <BugBallSvg cx={160} cy={146} r={20} uid={`${uid}-sun`} />}
        </g>
      );

    case 'memo-stapler':
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          <line x1="36" y1="168" x2="284" y2="168" stroke={RULE} strokeWidth="1" />
          {/* Lower anvil base */}
          <path d="M68 168 L252 168 L252 150 L82 150 Q68 150 68 168 Z" fill="#ECE8DF" stroke={INK} strokeWidth="1.8" />
          {/* Empty staple rail */}
          <path d="M84 128 L236 128 L236 112 L94 112 Q84 112 84 128 Z" fill="#FFFFFF" stroke={INK} strokeWidth="1.6" />
          {/* Hinged upper arm */}
          <path d="M236 150 L236 86 L74 102 L74 116 L218 112" fill="#F6F4EE" stroke={INK} strokeWidth="1.8" />
          {/* Rear pivot */}
          <circle cx="230" cy="144" r="5" fill="#FFFFFF" stroke={INK} strokeWidth="1.6" />
          {/* Zero-sheet dashed line */}
          <line x1="78" y1="140" x2="188" y2="140" stroke={ACCENT} strokeWidth="1.1" strokeDasharray="3 3" />
          <text x="160" y="187" textAnchor="middle" fontSize="8" fill={MUTED} fontFamily="IBM Plex Mono, monospace">
            STAPLE CAPACITY: 0 SHEETS
          </text>
        </g>
      );

    default:
      // Procedural official schematic for custom user-filed inventions
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          <line x1="36" y1="168" x2="284" y2="168" stroke={RULE} strokeWidth="1" />
          {/* Architectural frame pedestal */}
          <rect x="78" y="148" width="164" height="20" rx="1" fill="#ECE8DF" stroke={INK} strokeWidth="1.6" />
          {/* Technical blueprint rings */}
          <circle cx="160" cy="106" r="52" fill="none" stroke={MUTED} strokeWidth="1" strokeDasharray="4 4" />
          <circle cx="160" cy="106" r="36" fill="none" stroke={INK} strokeWidth="1.4" />
          <line x1="92" y1="106" x2="228" y2="106" stroke={MUTED} strokeWidth="0.9" />
          <line x1="160" y1="44" x2="160" y2="168" stroke={MUTED} strokeWidth="0.9" />
          {/* Optional smooth matte #0080FF Bug Ball, strictly faceless and limbless */}
          {includesBugBall ? (
            <BugBallSvg cx={160} cy={106} r={22} showShadow={false} uid={`${uid}-custom`} />
          ) : (
            <rect x="144" y="90" width="32" height="32" fill="#FFFFFF" stroke={INK} strokeWidth="1.6" />
          )}
          <text x="160" y="187" textAnchor="middle" fontSize="8" fill={MUTED} fontFamily="IBM Plex Mono, monospace">
            PROVISIONAL FIELD FILING
          </text>
        </g>
      );
  }
}

export const PatentIllustration: React.FC<PatentIllustrationProps> = ({
  invention,
  viewMode = 'ink',
  className = '',
}) => {
  const showGrid = viewMode === 'grid' || viewMode === 'annotated';
  const showAnnotations = viewMode === 'annotated';

  return (
    <div
      className={`relative w-full h-full bg-[#FFFFFF] overflow-hidden ${
        showGrid ? 'drafting-grid' : 'drafting-grid-fine'
      } ${className}`}
    >
      <svg
        viewBox="0 0 320 205"
        role="img"
        aria-label={`Patent schematic for ${invention.title}`}
        className="w-full h-full block"
      >
        {/* Subtle corner drafting registration marks */}
        <g stroke="#C4BEB2" strokeWidth="1">
          <path d="M12 20 V12 H20" fill="none" />
          <path d="M300 12 H308 V20" fill="none" />
          <path d="M12 185 V193 H20" fill="none" />
          <path d="M300 193 H308 V185" fill="none" />
        </g>

        {/* Quiet corner plate identifier */}
        <text
          x="18"
          y="24"
          fontSize="7.5"
          fill="#78716C"
          fontFamily="IBM Plex Mono, monospace"
          letterSpacing="0.06em"
        >
          {invention.patentNo}
        </text>
        <text
          x="302"
          y="24"
          textAnchor="end"
          fontSize="7.5"
          fill="#78716C"
          fontFamily="IBM Plex Mono, monospace"
          letterSpacing="0.06em"
        >
          SCALE 1:1
        </text>

        {renderSchematicContent(invention.schematic, invention.includesBugBall, invention.id)}

        {/* Optional technical annotations overlay */}
        {showAnnotations &&
          invention.annotations.map((note, idx) => (
            <g key={idx}>
              <rect
                x={Math.min(Math.max(note.x - 42, 12), 210)}
                y={note.y - 10}
                width="98"
                height="14"
                rx="1"
                fill="#FFFFFF"
                fillOpacity="0.92"
                stroke="#005FCC"
                strokeWidth="0.7"
              />
              <text
                x={Math.min(Math.max(note.x - 38, 16), 214)}
                y={note.y}
                fontSize="6.8"
                fill="#005FCC"
                fontFamily="IBM Plex Mono, monospace"
              >
                {note.label}
              </text>
            </g>
          ))}
      </svg>
    </div>
  );
};
