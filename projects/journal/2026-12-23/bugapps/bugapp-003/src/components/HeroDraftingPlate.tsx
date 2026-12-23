import React, { useState } from 'react';
import { BugBallSvg } from './BugBallSvg';

export const HeroDraftingPlate: React.FC = () => {
  const [showGrid, setShowGrid] = useState(true);
  const [showDims, setShowDims] = useState(true);
  const [offsetX, setOffsetX] = useState(0);

  const nudgeBall = () => {
    setOffsetX((prev) => (prev === 0 ? 44 : prev === 44 ? -44 : 0));
  };

  return (
    <div className="bg-[#FFFFFF] border border-[#DDD8CE] flex flex-col h-full">
      {/* Top plate header */}
      <div className="flex items-center justify-between gap-4 px-5 py-3 border-b border-[#DDD8CE] text-xs font-mono text-[#57534E]">
        <span className="tabular-nums">PLATE 00 · SPECIMEN BENCH</span>
        <span className="tabular-nums text-[#005FCC]">#0080FF · MATTE</span>
      </div>

      {/* Main SVG Blueprint Area */}
      <div className={`relative flex-1 min-h-[300px] sm:min-h-[360px] flex items-center justify-center p-4 ${showGrid ? 'drafting-grid' : 'bg-[#FFFFFF]'}`}>
        <svg
          viewBox="0 0 420 300"
          role="img"
          aria-label="Official drafting plate displaying a smooth matte #0080FF Bug Ball, completely faceless and limbless, resting on a calibrated plinth."
          className="w-full h-full max-h-[380px] block"
        >
          {/* Outer drafting hairline border */}
          <rect x="14" y="14" width="392" height="272" fill="none" stroke="#DDD8CE" strokeWidth="1" />

          {/* Corner crop marks */}
          <g stroke="#1A1917" strokeWidth="1.2">
            <path d="M14 26 V14 H26" fill="none" />
            <path d="M394 14 H406 V26" fill="none" />
            <path d="M14 274 V286 H26" fill="none" />
            <path d="M394 286 H406 V274" fill="none" />
          </g>

          {/* Subtle vertical center datum */}
          {showDims && (
            <g>
              <line x1="210" y1="30" x2="210" y2="252" stroke="#005FCC" strokeWidth="0.9" strokeDasharray="4 4" opacity="0.55" />
              <line x1="56" y1="150" x2="364" y2="150" stroke="#005FCC" strokeWidth="0.9" strokeDasharray="4 4" opacity="0.35" />
            </g>
          )}

          {/* Concentric drafting calibration rings behind the Bug Ball */}
          <circle cx="210" cy="150" r="96" fill="none" stroke="#DDD8CE" strokeWidth="1" />
          <circle cx="210" cy="150" r="76" fill="none" stroke="#C4BEB2" strokeWidth="0.9" strokeDasharray="2 4" />

          {/* Calibrated flat plinth */}
          <rect x="78" y="212" width="264" height="10" fill="#ECE8DF" stroke="#1A1917" strokeWidth="1.6" />
          <rect x="104" y="222" width="212" height="14" fill="#F6F4EE" stroke="#1A1917" strokeWidth="1.2" />

          {/* Ruler ticks across plinth */}
          {Array.from({ length: 17 }).map((_, i) => {
            const x = 90 + i * 15;
            const isMajor = i % 4 === 0;
            return (
              <line
                key={x}
                x1={x}
                y1={212}
                x2={x}
                y2={isMajor ? 221 : 217}
                stroke="#57534E"
                strokeWidth="0.9"
              />
            );
          })}

          {/* Official Smooth Matte #0080FF Bug Ball — strictly faceless and limbless */}
          <g
            style={{
              transform: `translateX(${offsetX}px)`,
              transition: 'transform 260ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <BugBallSvg cx={210} cy={150} r={60} showShadow={true} shadowOffsetY={2} uid="hero" lighting="soft" />
          </g>

          {/* Optional technical callouts */}
          {showDims && (
            <g fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill="#1A1917">
              {/* Diameter horizontal caliper */}
              <line x1="150" y1="68" x2="270" y2="68" stroke="#1A1917" strokeWidth="0.9" />
              <line x1="150" y1="62" x2="150" y2="74" stroke="#1A1917" strokeWidth="0.9" />
              <line x1="270" y1="62" x2="270" y2="74" stroke="#1A1917" strokeWidth="0.9" />
              <rect x="180" y="59" width="60" height="14" fill="#FFFFFF" />
              <text x="210" y="69" textAnchor="middle" fill="#1A1917">
                Ø 120 px
              </text>

              {/* Spec callout top-left */}
              <text x="28" y="38" fill="#57534E">FIG. 01 — BUG BALL</text>
              <text x="28" y="50" fill="#005FCC">COLOR: #0080FF</text>
              <text x="28" y="62" fill="#57534E">FINISH: SMOOTH MATTE</text>

              {/* Spec callout top-right */}
              <text x="392" y="38" textAnchor="end" fill="#57534E">FACE: NONE</text>
              <text x="392" y="50" textAnchor="end" fill="#57534E">LIMBS: NONE</text>
              <text x="392" y="62" textAnchor="end" fill="#57534E">COST: FREE</text>

              {/* Plinth annotation */}
              <text x="210" y="256" textAnchor="middle" fill="#57534E">
                RELEASE 003 OF 000–999 · BUGAPP-003
              </text>
            </g>
          )}

          {/* Crisp Official Vector Department Seal */}
          <g transform="translate(342, 238)">
            <circle cx="0" cy="0" r="28" fill="#FFFFFF" stroke="#B42318" strokeWidth="1.5" />
            <circle cx="0" cy="0" r="23" fill="none" stroke="#B42318" strokeWidth="0.8" strokeDasharray="2 2" />
            <text
              x="0"
              y="-3"
              textAnchor="middle"
              fontSize="6.5"
              fontFamily="IBM Plex Mono, monospace"
              fontWeight="600"
              fill="#B42318"
              letterSpacing="0.06em"
            >
              CERTIFIED
            </text>
            <text
              x="0"
              y="6"
              textAnchor="middle"
              fontSize="6"
              fontFamily="IBM Plex Mono, monospace"
              fill="#B42318"
            >
              FREE
            </text>
            <text
              x="0"
              y="14"
              textAnchor="middle"
              fontSize="5"
              fontFamily="IBM Plex Mono, monospace"
              fill="#B42318"
            >
              003 / 999
            </text>
          </g>
        </svg>
      </div>

      {/* Bottom interactive controls bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-3 border-t border-[#DDD8CE] bg-[#FBF9F4]">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setShowGrid((v) => !v)}
            className={`px-3 py-1.5 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#005FCC] focus-visible:outline-offset-2 ${
              showGrid
                ? 'bg-[#1A1917] text-[#FFFFFF] border-[#1A1917]'
                : 'bg-[#FFFFFF] text-[#57534E] border-[#DDD8CE] hover:border-[#1A1917]'
            }`}
          >
            Grid
          </button>
          <button
            type="button"
            onClick={() => setShowDims((v) => !v)}
            className={`px-3 py-1.5 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#005FCC] focus-visible:outline-offset-2 ${
              showDims
                ? 'bg-[#1A1917] text-[#FFFFFF] border-[#1A1917]'
                : 'bg-[#FFFFFF] text-[#57534E] border-[#DDD8CE] hover:border-[#1A1917]'
            }`}
          >
            Dimensions
          </button>
        </div>

        <button
          type="button"
          onClick={nudgeBall}
          className="px-3 py-1.5 text-xs font-medium bg-[#FFFFFF] text-[#005FCC] border border-[#005FCC]/40 hover:bg-[#0080FF]/10 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#005FCC] focus-visible:outline-offset-2"
        >
          Roll Specimen
        </button>
      </div>
    </div>
  );
};
