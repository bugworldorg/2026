import React, { useId } from 'react';
import type { Gadget } from '../data/bugappData';

export type LightingAngle = 'overhead' | 'side' | 'rim';
export type ReticleMode = 'clean' | 'crosshair' | 'grid';

interface MatteBugBallProps {
  size?: number;
  lighting?: LightingAngle;
  className?: string;
}

/**
 * Pure smooth matte #0080FF Bug Ball — strictly faceless and limbless.
 * No specular glossy highlight, no eyes, no mouth, no arms, no legs, no decals.
 */
export const MatteBugBall: React.FC<MatteBugBallProps> = ({
  size = 160,
  lighting = 'overhead',
  className = '',
}) => {
  const gradId = useId();
  const shadowId = useId();

  const lightMap: Record<LightingAngle, { cx: string; cy: string; r: string; sx: number }> = {
    overhead: { cx: '48%', cy: '38%', r: '68%', sx: 0 },
    side: { cx: '34%', cy: '46%', r: '72%', sx: 10 },
    rim: { cx: '52%', cy: '54%', r: '66%', sx: -4 },
  };

  const cfg = lightMap[lighting];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      className={className}
      role="img"
      aria-label="Smooth matte Bug Ball in color #0080FF, completely faceless and limbless"
    >
      <defs>
        <radialGradient id={gradId} cx={cfg.cx} cy={cfg.cy} r={cfg.r}>
          <stop offset="0%" stopColor="#0080FF" />
          <stop offset="68%" stopColor="#0080FF" />
          <stop offset="90%" stopColor="#0073E6" />
          <stop offset="100%" stopColor="#0060C4" />
        </radialGradient>
        <radialGradient id={shadowId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(0,0,0,0.52)" />
          <stop offset="55%" stopColor="rgba(0,0,0,0.22)" />
          <stop offset="100%" stopColor="rgba(0,0,0,0)" />
        </radialGradient>
      </defs>

      {/* Soft grounded shadow */}
      <ellipse
        cx={100 + cfg.sx}
        cy={172}
        rx={56}
        ry={11}
        fill={`url(#${shadowId})`}
        className="transition-transform duration-300"
      />

      {/* Smooth matte #0080FF sphere — zero face, zero eyes, zero mouth, zero limbs, zero gloss */}
      <circle cx={100} cy={98} r={66} fill={`url(#${gradId})`} />
    </svg>
  );
};

interface GunbarrelHeroStageProps {
  apertureOpen: boolean;
  lighting: LightingAngle;
  reticle: ReticleMode;
}

export const GunbarrelHeroStage: React.FC<GunbarrelHeroStageProps> = ({
  apertureOpen,
  lighting,
  reticle,
}) => {
  const riflingId = useId();
  const backdropId = useId();
  const ringRadii = [104, 118, 134, 152, 172, 194, 218];

  // Spiral rifling curves purely outside the Bug Ball aperture
  const grooves = Array.from({ length: 12 }, (_, idx) => {
    const startAngle = (idx * 30 * Math.PI) / 180;
    const endAngle = startAngle + 0.52;
    const r1 = apertureOpen ? 112 : 76;
    const r2 = 248;
    const midR = (r1 + r2) * 0.5;
    const midAngle = (startAngle + endAngle) * 0.5 + 0.12;

    const x1 = 220 + Math.cos(startAngle) * r1;
    const y1 = 220 + Math.sin(startAngle) * r1;
    const cx = 220 + Math.cos(midAngle) * midR;
    const cy = 220 + Math.sin(midAngle) * midR;
    const x2 = 220 + Math.cos(endAngle) * r2;
    const y2 = 220 + Math.sin(endAngle) * r2;

    return `M ${x1.toFixed(1)} ${y1.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`;
  });

  return (
    <div className="relative w-full aspect-square max-w-[440px] mx-auto select-none">
      <svg
        viewBox="0 0 440 440"
        className="w-full h-full block"
        role="img"
        aria-label="Gunbarrel aperture showcasing the smooth matte #0080FF Bug Ball for BUGAPP-007"
      >
        <defs>
          <radialGradient id={backdropId} cx="50%" cy="46%" r="54%">
            <stop offset="0%" stopColor="#1B2433" />
            <stop offset="68%" stopColor="#121823" />
            <stop offset="100%" stopColor="#0A0D12" />
          </radialGradient>
          <radialGradient id={riflingId} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#0080FF" />
            <stop offset="72%" stopColor="#0080FF" />
            <stop offset="91%" stopColor="#0071E3" />
            <stop offset="100%" stopColor="#005FC2" />
          </radialGradient>
          <radialGradient id={`${backdropId}-sh`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(0,0,0,0.52)" />
            <stop offset="62%" stopColor="rgba(0,0,0,0.18)" />
            <stop offset="100%" stopColor="rgba(0,0,0,0)" />
          </radialGradient>
          <clipPath id={`${backdropId}-clip`}>
            <circle
              cx="220"
              cy="220"
              r={apertureOpen ? 196 : 108}
              style={{ transition: 'r 320ms cubic-bezier(0.16, 1, 0.3, 1)' }}
            />
          </clipPath>
        </defs>

        {/* Outer casing frame */}
        <circle cx="220" cy="220" r="214" fill="#0E131B" stroke="rgba(243,245,248,0.14)" strokeWidth="1" />

        {/* Spiral gunbarrel grooves */}
        <g clipPath={`url(#${backdropId}-clip)`}>
          <circle cx="220" cy="220" r="210" fill={`url(#${backdropId})`} />

          {reticle === 'grid' && (
            <g stroke="rgba(243,245,248,0.08)" strokeWidth="1">
              {Array.from({ length: 11 }, (_, i) => {
                const pos = 20 + i * 40;
                return (
                  <React.Fragment key={i}>
                    <line x1={pos} y1="0" x2={pos} y2="440" />
                    <line x1="0" y1={pos} x2="440" y2={pos} />
                  </React.Fragment>
                );
              })}
            </g>
          )}

          <g
            stroke="rgba(243,245,248,0.11)"
            strokeWidth="1.25"
            fill="none"
            className="transition-transform duration-500 ease-out origin-center"
            style={{
              transform: apertureOpen ? 'rotate(0deg)' : 'rotate(-14deg)',
              transformOrigin: '220px 220px',
            }}
          >
            {grooves.map((d, i) => (
              <path key={i} d={d} stroke={i % 3 === 0 ? 'rgba(201,169,110,0.22)' : 'rgba(243,245,248,0.11)'} />
            ))}
          </g>

          {/* Subtle concentric rings */}
          <g fill="none" stroke="rgba(243,245,248,0.07)" strokeWidth="1">
            {ringRadii.map((r) => (
              <circle key={r} cx="220" cy="220" r={r} />
            ))}
          </g>

          {/* Inner chamber disk */}
          <circle
            cx="220"
            cy="220"
            r={apertureOpen ? 108 : 74}
            fill="#0C1119"
            stroke="rgba(201,169,110,0.36)"
            strokeWidth="1"
            style={{ transition: 'r 320ms cubic-bezier(0.16, 1, 0.3, 1)' }}
          />

          {/* Crosshair ticks strictly OUTSIDE the Bug Ball surface */}
          {reticle === 'crosshair' && (
            <g stroke="rgba(201,169,110,0.65)" strokeWidth="1.2">
              <line x1="220" y1="30" x2="220" y2="128" />
              <line x1="220" y1="312" x2="220" y2="410" />
              <line x1="30" y1="220" x2="128" y2="220" />
              <line x1="312" y1="220" x2="410" y2="220" />
              <circle cx="220" cy="220" r="98" fill="none" strokeDasharray="4 6" stroke="rgba(201,169,110,0.38)" />
            </g>
          )}

          {/* Ground shadow for the Bug Ball */}
          <ellipse
            cx={lighting === 'side' ? 232 : lighting === 'rim' ? 216 : 220}
            cy={apertureOpen ? 290 : 272}
            rx={apertureOpen ? 56 : 42}
            ry={apertureOpen ? 10 : 8}
            fill={`url(#${backdropId}-sh)`}
            style={{ transition: 'all 280ms cubic-bezier(0.16, 1, 0.3, 1)' }}
          />

          {/* Smooth matte #0080FF Bug Ball — faceless, limbless, no shine */}
          <circle
            cx="220"
            cy="218"
            r={apertureOpen ? 68 : 50}
            fill={`url(#${riflingId})`}
            style={{ transition: 'r 320ms cubic-bezier(0.16, 1, 0.3, 1)' }}
          />
        </g>

        {/* Outer calibration bezel ticks */}
        <g stroke="rgba(243,245,248,0.22)" strokeWidth="1">
          {Array.from({ length: 36 }, (_, i) => {
            const angle = (i * 10 * Math.PI) / 180;
            const inner = i % 3 === 0 ? 202 : 207;
            const outer = 213;
            return (
              <line
                key={i}
                x1={220 + Math.cos(angle) * inner}
                y1={220 + Math.sin(angle) * inner}
                x2={220 + Math.cos(angle) * outer}
                y2={220 + Math.sin(angle) * outer}
                stroke={i % 9 === 0 ? '#C9A96E' : 'rgba(243,245,248,0.18)'}
              />
            );
          })}
        </g>

        {/* Subtle brass index markings */}
        <text
          x="220"
          y="26"
          textAnchor="middle"
          fill="#C9A96E"
          fontSize="10"
          fontFamily="IBM Plex Mono, monospace"
          letterSpacing="2"
        >
          007
        </text>
        <text
          x="220"
          y="424"
          textAnchor="middle"
          fill="#8795A8"
          fontSize="9"
          fontFamily="IBM Plex Mono, monospace"
          letterSpacing="1.6"
        >
          #0080FF
        </text>
      </svg>
    </div>
  );
};

interface MissionRouteSvgProps {
  points: Array<{ x: number; y: number }>;
  activeNodeIndex: number;
  completed?: boolean;
}

export const MissionRouteSvg: React.FC<MissionRouteSvgProps> = ({
  points,
  activeNodeIndex,
  completed = false,
}) => {
  const pathData = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
  const active = points[activeNodeIndex] ?? points[0];

  return (
    <svg
      viewBox="0 0 280 136"
      className="w-full h-auto block rounded-md bg-[#0C1118] border border-white/8"
      aria-hidden="true"
    >
      {/* Subtle tactical grid */}
      <g stroke="rgba(243,245,248,0.06)" strokeWidth="0.75">
        {[40, 80, 120, 160, 200, 240].map((x) => (
          <line key={`v-${x}`} x1={x} y1="0" x2={x} y2="136" />
        ))}
        {[34, 68, 102].map((y) => (
          <line key={`h-${y}`} x1="0" y1={y} x2="280" y2={y} />
        ))}
      </g>

      {/* Route path */}
      <path
        d={pathData}
        fill="none"
        stroke={completed ? '#C9A96E' : 'rgba(243,245,248,0.45)'}
        strokeWidth="1.5"
        strokeDasharray="4 4"
      />

      {/* Waypoint nodes */}
      {points.map((p, i) => (
        <circle
          key={i}
          cx={p.x}
          cy={p.y}
          r={i === points.length - 1 ? 4.5 : 2.75}
          fill={i === points.length - 1 ? '#C9A96E' : '#161D28'}
          stroke={i === points.length - 1 ? '#C9A96E' : 'rgba(243,245,248,0.55)'}
          strokeWidth="1.25"
        />
      ))}

      {/* Active Bug Ball marker — flat smooth matte #0080FF circle, no face/limbs */}
      <circle cx={active.x} cy={active.y} r="13" fill="none" stroke="rgba(0,128,255,0.28)" strokeWidth="1" />
      <circle cx={active.x} cy={active.y} r="7.5" fill="#0080FF" />
    </svg>
  );
};

interface GadgetSchematicSvgProps {
  type: Gadget['schematicType'];
}

export const GadgetSchematicSvg: React.FC<GadgetSchematicSvgProps> = ({ type }) => {
  return (
    <svg
      viewBox="0 0 320 148"
      className="w-full h-full block rounded-md bg-[#0C1118] border border-white/8 blueprint-grid"
      aria-hidden="true"
    >
      {/* Drafting border marks */}
      <g stroke="rgba(201,169,110,0.45)" strokeWidth="1">
        <path d="M 10 18 L 10 10 L 18 10" fill="none" />
        <path d="M 302 10 L 310 10 L 310 18" fill="none" />
        <path d="M 10 130 L 10 138 L 18 138" fill="none" />
        <path d="M 302 138 L 310 138 L 310 130" fill="none" />
      </g>

      {type === 'chassis' && (
        <g>
          {/* Reference axis */}
          <line x1="36" y1="74" x2="284" y2="74" stroke="rgba(243,245,248,0.18)" strokeDasharray="4 4" />
          <line x1="160" y1="20" x2="160" y2="128" stroke="rgba(243,245,248,0.18)" strokeDasharray="4 4" />
          {/* Outer cutaway housing */}
          <circle cx="160" cy="74" r="46" fill="#0080FF" />
          {/* Dimension arrows outside ball */}
          <line x1="94" y1="74" x2="108" y2="74" stroke="#C9A96E" strokeWidth="1.25" />
          <line x1="212" y1="74" x2="226" y2="74" stroke="#C9A96E" strokeWidth="1.25" />
          <circle cx="160" cy="74" r="54" fill="none" stroke="rgba(243,245,248,0.34)" strokeDasharray="3 5" />
          <path d="M 74 96 Q 160 138 246 96" fill="none" stroke="#C9A96E" strokeWidth="1" strokeDasharray="3 3" />
          <text x="234" y="34" fill="#A6B2C2" fontSize="9" fontFamily="IBM Plex Mono, monospace">R 1.00</text>
          <text x="36" y="124" fill="#A6B2C2" fontSize="9" fontFamily="IBM Plex Mono, monospace">LIMBS: 0</text>
        </g>
      )}

      {type === 'shield' && (
        <g>
          <line x1="56" y1="30" x2="112" y2="56" stroke="#C9A96E" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="264" y1="30" x2="208" y2="56" stroke="#C9A96E" strokeWidth="1" strokeDasharray="3 3" />
          <circle cx="160" cy="78" r="42" fill="#0080FF" />
          <circle cx="160" cy="78" r="50" fill="none" stroke="rgba(0,128,255,0.28)" strokeWidth="1" />
          <text x="24" y="126" fill="#A6B2C2" fontSize="9" fontFamily="IBM Plex Mono, monospace">MATTE #0080FF</text>
          <text x="220" y="126" fill="#A6B2C2" fontSize="9" fontFamily="IBM Plex Mono, monospace">GLARE: 0%</text>
        </g>
      )}

      {type === 'ring' && (
        <g>
          <ellipse cx="160" cy="74" rx="88" ry="28" fill="none" stroke="rgba(243,245,248,0.26)" strokeWidth="1" />
          <ellipse cx="160" cy="74" rx="68" ry="20" fill="none" stroke="#C9A96E" strokeWidth="1.25" strokeDasharray="5 3" />
          <circle cx="160" cy="74" r="32" fill="#0080FF" />
          <text x="28" y="34" fill="#A6B2C2" fontSize="9" fontFamily="IBM Plex Mono, monospace">40–280 HZ</text>
          <text x="224" y="126" fill="#A6B2C2" fontSize="9" fontFamily="IBM Plex Mono, monospace">DAMPED</text>
        </g>
      )}

      {type === 'anchor' && (
        <g>
          <rect x="64" y="106" width="192" height="14" rx="2" fill="none" stroke="rgba(243,245,248,0.35)" strokeWidth="1" />
          <path d="M 110 106 L 118 96 M 136 106 L 142 96 M 184 106 L 178 96 M 210 106 L 202 96" stroke="#C9A96E" strokeWidth="1" />
          <circle cx="160" cy="64" r="36" fill="#0080FF" />
          <text x="24" y="34" fill="#A6B2C2" fontSize="9" fontFamily="IBM Plex Mono, monospace">FLUX LOCK</text>
          <text x="222" y="34" fill="#A6B2C2" fontSize="9" fontFamily="IBM Plex Mono, monospace">NO SCUFF</text>
        </g>
      )}

      {type === 'lens' && (
        <g>
          <circle cx="128" cy="72" r="38" fill="none" stroke="#C9A96E" strokeWidth="2" />
          <circle cx="128" cy="72" r="30" fill="none" stroke="rgba(243,245,248,0.28)" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="156" y1="98" x2="194" y2="128" stroke="#C9A96E" strokeWidth="4" strokeLinecap="round" />
          <line x1="186" y1="72" x2="226" y2="72" stroke="rgba(243,245,248,0.25)" strokeDasharray="3 3" />
          <circle cx="250" cy="72" r="22" fill="#0080FF" />
          <text x="26" y="30" fill="#A6B2C2" fontSize="9" fontFamily="IBM Plex Mono, monospace">3X LOUPE</text>
          <text x="222" y="124" fill="#A6B2C2" fontSize="9" fontFamily="IBM Plex Mono, monospace">STANDALONE</text>
        </g>
      )}
    </svg>
  );
};

interface DossierStampSvgProps {
  label: string;
}

export const DossierStampSvg: React.FC<DossierStampSvgProps> = ({ label }) => (
  <svg
    width="104"
    height="104"
    viewBox="0 0 104 104"
    className="shrink-0 opacity-85"
    aria-hidden="true"
  >
    <circle cx="52" cy="52" r="46" fill="none" stroke="#C9A96E" strokeWidth="1.5" strokeDasharray="4 2" />
    <circle cx="52" cy="52" r="38" fill="none" stroke="rgba(201,169,110,0.6)" strokeWidth="1" />
    <text
      x="52"
      y="43"
      textAnchor="middle"
      fill="#C9A96E"
      fontSize="8.5"
      fontFamily="IBM Plex Mono, monospace"
      fontWeight="600"
      letterSpacing="1.2"
    >
      BUGAPP-007
    </text>
    <line x1="22" y1="50" x2="82" y2="50" stroke="rgba(201,169,110,0.5)" strokeWidth="0.75" />
    <text
      x="52"
      y="62"
      textAnchor="middle"
      fill="#E2C896"
      fontSize="7"
      fontFamily="IBM Plex Mono, monospace"
      letterSpacing="0.8"
    >
      {label}
    </text>
    <text
      x="52"
      y="74"
      textAnchor="middle"
      fill="#A6B2C2"
      fontSize="6.5"
      fontFamily="IBM Plex Mono, monospace"
      letterSpacing="1"
    >
      000-999
    </text>
  </svg>
);
