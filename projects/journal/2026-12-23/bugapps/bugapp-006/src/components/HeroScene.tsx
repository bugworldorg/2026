import { useState } from 'react';

type TrackStop = 'intake' | 'rail' | 'drop';

const TRACK_POSITIONS: Record<
  TrackStop,
  { x: number; y: number; label: string; caption: string }
> = {
  intake: {
    x: 108,
    y: 196,
    label: 'Chute A',
    caption: 'Weighing bench & intake tray at 0 mm datum.',
  },
  rail: {
    x: 266,
    y: 196,
    label: 'Mail Rail',
    caption: 'Smooth matte courier passing under the BUGAPP-006 postmark arch.',
  },
  drop: {
    x: 422,
    y: 256,
    label: 'Porch Drop',
    caption: 'Final landing shelf beside stacked kraft parcels.',
  },
};

export function HeroScene() {
  const [stop, setStop] = useState<TrackStop>('rail');
  const current = TRACK_POSITIONS[stop];

  return (
    <div className="flex flex-col h-full bg-white border border-[#D8DCE3] rounded-xl overflow-hidden">
      <div className="flex-1 postal-grid-bg relative p-5 sm:p-6 flex items-center justify-center">
        <svg
          viewBox="0 0 520 350"
          className="w-full h-auto max-h-[360px]"
          role="img"
          aria-label="Cutaway illustration of the Department of Tiny Deliveries sorting rail with a smooth matte blue Bug Ball"
        >
          {/* Architectural floorplan backdrop */}
          <rect
            x="24"
            y="24"
            width="472"
            height="302"
            rx="10"
            fill="#FFFFFF"
            stroke="#D8DCE3"
            strokeWidth="1.5"
          />

          {/* Subtle wall divider & shelf beam */}
          <line x1="24" y1="92" x2="496" y2="92" stroke="#ECEFF4" strokeWidth="1.5" />
          <line x1="184" y1="24" x2="184" y2="92" stroke="#ECEFF4" strokeWidth="1.5" />
          <line x1="348" y1="24" x2="348" y2="92" stroke="#ECEFF4" strokeWidth="1.5" />

          {/* Tiny upper pigeonhole cubbies */}
          <g>
            <rect x="44" y="42" width="44" height="32" rx="2" fill="#F5F6F8" stroke="#D8DCE3" strokeWidth="1.2" />
            <rect x="52" y="54" width="22" height="14" rx="1.5" fill="#C29B61" stroke="#141923" strokeWidth="1" />
            <rect x="98" y="42" width="44" height="32" rx="2" fill="#F5F6F8" stroke="#D8DCE3" strokeWidth="1.2" />
            <rect x="106" y="58" width="28" height="10" rx="1.5" fill="#DFC394" stroke="#141923" strokeWidth="1" />
            <text x="44" y="37" fill="#64748B" fontSize="9" fontFamily="IBM Plex Mono, monospace">
              CUBBY 004–005
            </text>
          </g>

          {/* Postmark arch in center */}
          <g>
            <path
              d="M214 230 V132 A52 52 0 0 1 318 132 V230"
              fill="none"
              stroke="#141923"
              strokeWidth="2"
            />
            <path
              d="M222 230 V132 A44 44 0 0 1 310 132 V230"
              fill="none"
              stroke="#D8DCE3"
              strokeWidth="1.2"
              strokeDasharray="4 3"
            />
            <text
              x="266"
              y="117"
              textAnchor="middle"
              fill="#141923"
              fontSize="10"
              fontFamily="IBM Plex Mono, monospace"
              fontWeight="600"
              letterSpacing="1"
            >
              BUGAPP-006
            </text>
            <text
              x="266"
              y="131"
              textAnchor="middle"
              fill="#005FCC"
              fontSize="8.5"
              fontFamily="IBM Plex Mono, monospace"
              fontWeight="500"
            >
              FREE POSTAGE
            </text>
          </g>

          {/* Cancellation stamp graphic upper right */}
          <g transform="translate(382, 34)">
            <circle cx="24" cy="24" r="20" fill="none" stroke="#141923" strokeWidth="1.2" opacity="0.6" />
            <text
              x="24"
              y="22"
              textAnchor="middle"
              fill="#141923"
              fontSize="7"
              fontFamily="IBM Plex Mono, monospace"
              fontWeight="600"
            >
              006
            </text>
            <text
              x="24"
              y="32"
              textAnchor="middle"
              fill="#141923"
              fontSize="6"
              fontFamily="IBM Plex Mono, monospace"
            >
              / 999
            </text>
            <path d="M50 18 Q62 12, 74 18 T98 18" fill="none" stroke="#141923" strokeWidth="1" opacity="0.45" />
            <path d="M50 25 Q62 19, 74 25 T98 25" fill="none" stroke="#141923" strokeWidth="1" opacity="0.45" />
            <path d="M50 32 Q62 26, 74 32 T98 32" fill="none" stroke="#141923" strokeWidth="1" opacity="0.45" />
          </g>

          {/* Left intake bench and rail */}
          <rect x="44" y="228" width="290" height="10" rx="3" fill="#ECEFF4" stroke="#141923" strokeWidth="1.5" />
          {/* Curved drop ramp from mail rail to porch shelf */}
          <path
            d="M332 232 C368 232, 370 288, 404 288 H478"
            fill="none"
            stroke="#141923"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <rect x="378" y="288" width="100" height="10" rx="3" fill="#ECEFF4" stroke="#141923" strokeWidth="1.5" />

          {/* Support legs */}
          <line x1="68" y1="238" x2="68" y2="306" stroke="#141923" strokeWidth="1.5" />
          <line x1="170" y1="238" x2="170" y2="306" stroke="#141923" strokeWidth="1.5" />
          <line x1="308" y1="238" x2="308" y2="306" stroke="#141923" strokeWidth="1.5" />
          <line x1="402" y1="298" x2="402" y2="314" stroke="#141923" strokeWidth="1.5" />
          <line x1="464" y1="298" x2="464" y2="314" stroke="#141923" strokeWidth="1.5" />

          {/* Ground baseline */}
          <line x1="40" y1="306" x2="348" y2="306" stroke="#CBD5E1" strokeWidth="1" />
          <line x1="372" y1="314" x2="482" y2="314" stroke="#CBD5E1" strokeWidth="1" />

          {/* Brass parcel scale base on left */}
          <g>
            <rect x="52" y="218" width="28" height="10" rx="2" fill="#FFFFFF" stroke="#141923" strokeWidth="1.2" />
            <rect x="55" y="198" width="22" height="20" rx="2" fill="#C29B61" stroke="#141923" strokeWidth="1.2" />
            <line x1="55" y1="208" x2="77" y2="208" stroke="#8C6937" strokeWidth="1.2" />
            <rect x="69" y="201" width="5" height="4" fill="#FFFFFF" stroke="#141923" strokeWidth="0.8" />
          </g>

          {/* Stacked tiny kraft parcels at Porch Drop */}
          <g>
            <rect x="442" y="264" width="32" height="24" rx="2" fill="#C29B61" stroke="#141923" strokeWidth="1.2" />
            <rect x="453" y="264" width="10" height="24" fill="#DFC394" stroke="#141923" strokeWidth="1" />
            <rect x="447" y="248" width="22" height="16" rx="2" fill="#DFC394" stroke="#141923" strokeWidth="1.2" />
            <rect x="460" y="252" width="6" height="5" fill="#FFFFFF" stroke="#141923" strokeWidth="0.8" />
          </g>

          {/* Stop markers on the rail */}
          <circle cx="108" cy="233" r="3" fill={stop === 'intake' ? '#0080FF' : '#94A3B8'} />
          <circle cx="266" cy="233" r="3" fill={stop === 'rail' ? '#0080FF' : '#94A3B8'} />
          <circle cx="422" cy="293" r="3" fill={stop === 'drop' ? '#0080FF' : '#94A3B8'} />

          {/* Tiny waiting letter next to rail */}
          <g transform="translate(154, 211)">
            <rect width="26" height="17" rx="1.5" fill="#FFFFFF" stroke="#141923" strokeWidth="1.2" />
            <path d="M0 1 L13 10 L26 1" fill="none" stroke="#141923" strokeWidth="1" />
            <rect x="19" y="4" width="4" height="5" fill="#0080FF" />
          </g>

          {/* Bug Ball: strictly smooth matte #0080FF, completely faceless and limbless */}
          <g
            style={{
              transform: `translate(${current.x}px, ${current.y}px)`,
              transition: 'transform 380ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <ellipse cx="0" cy="30" rx="22" ry="4" fill="#141923" fillOpacity="0.14" />
            <circle cx="0" cy="0" r="28" fill="#0080FF" />
          </g>

          {/* Station floor labels */}
          <text x="108" y="260" textAnchor="middle" fill="#64748B" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
            CHUTE A
          </text>
          <text x="266" y="260" textAnchor="middle" fill="#64748B" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
            MAIL RAIL
          </text>
          <text x="422" y="309" textAnchor="middle" fill="#64748B" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
            PORCH DROP
          </text>
        </svg>
      </div>

      {/* Interactive rail position selector */}
      <div className="border-t border-[#D8DCE3] bg-white px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <p className="text-xs text-[#526073] leading-snug">{current.caption}</p>
        <div
          className="inline-flex items-center p-1 bg-[#F5F6F8] border border-[#D8DCE3] rounded-lg shrink-0 self-start sm:self-auto"
          role="group"
          aria-label="Move Bug Ball along sorting rail"
        >
          {(['intake', 'rail', 'drop'] as TrackStop[]).map((key) => {
            const active = stop === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setStop(key)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-white text-[#141923] shadow-xs border border-[#D8DCE3]'
                    : 'text-[#526073] hover:text-[#141923] border border-transparent'
                }`}
              >
                {TRACK_POSITIONS[key].label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
