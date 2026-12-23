import React, { useState } from 'react';
import { BugBallSvg } from './BugBallSvg';

type LightingMode = 'flat' | 'soft' | 'overcast' | 'lamp';

const LIGHTING_OPTIONS: Array<{ key: LightingMode; label: string; desc: string }> = [
  { key: 'flat', label: 'Pure Flat', desc: 'Uniform #0080FF fill across the full disc.' },
  { key: 'soft', label: 'Soft Matte', desc: 'Restrained ambient falloff with zero specular glare.' },
  { key: 'overcast', label: 'Overcast', desc: 'Whisper-low diffuse shadow under even sky light.' },
  { key: 'lamp', label: 'Drafting Lamp', desc: 'Slightly deeper underside tone, still 100% matte.' },
];

export const SpecimenChamber: React.FC = () => {
  const [scale, setScale] = useState(1);
  const [trackPos, setTrackPos] = useState(0); // -110 to +110
  const [lighting, setLighting] = useState<LightingMode>('soft');
  const [showSpecs, setShowSpecs] = useState(true);

  const activeLightingMeta = LIGHTING_OPTIONS.find((l) => l.key === lighting)!;
  const ballRadius = Math.round(52 * scale);

  return (
    <section id="specimen" className="py-20 border-t border-[#DDD8CE] bg-[#ECE8DF]/45">
      <div className="max-w-[1160px] mx-auto px-6 lg:px-10">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-mono text-[#57534E] tracking-wider uppercase mb-2">
            03 · Official Reference Specimen
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1A1917] tracking-tight leading-tight text-balance">
            Bug Ball Calibration Chamber
          </h2>
          <p className="mt-3 text-[#57534E] leading-relaxed">
            Every apparatus issued by the Department is calibrated against the official reference
            Bug Ball: a smooth matte sphere in exact color <span className="font-mono text-[#005FCC]">#0080FF</span>,
            strictly faceless and limbless.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Interactive Inspection Stage */}
          <div className="lg:col-span-8 bg-[#FFFFFF] border border-[#DDD8CE] flex flex-col">
            <div className="flex items-center justify-between gap-4 px-5 py-3 border-b border-[#DDD8CE] text-xs font-mono text-[#57534E]">
              <span>CHAMBER B · OPTICAL MATTE VERIFICATION</span>
              <span className="tabular-nums">SCALE {scale.toFixed(2)}×</span>
            </div>

            <div className="flex-1 min-h-[320px] drafting-grid-fine flex items-center justify-center p-4">
              <svg
                viewBox="0 0 560 280"
                role="img"
                aria-label="Interactive calibration chamber containing a smooth matte #0080FF Bug Ball with no face, eyes, mouth, arms, or legs."
                className="w-full h-full max-h-[340px] block"
              >
                {/* Horizontal reference ruler */}
                <line x1="60" y1="226" x2="500" y2="226" stroke="#1A1917" strokeWidth="1.6" />
                {Array.from({ length: 45 }).map((_, i) => {
                  const x = 60 + i * 10;
                  const major = i % 5 === 0;
                  return (
                    <g key={x}>
                      <line
                        x1={x}
                        y1={226}
                        x2={x}
                        y2={major ? 238 : 232}
                        stroke="#57534E"
                        strokeWidth={major ? 1.1 : 0.8}
                      />
                      {i % 10 === 0 && (
                        <text
                          x={x}
                          y={252}
                          textAnchor="middle"
                          fontSize="9"
                          fontFamily="IBM Plex Mono, monospace"
                          fill="#57534E"
                        >
                          {(i - 20) * 5}
                        </text>
                      )}
                    </g>
                  );
                })}

                {/* Center datum line */}
                {showSpecs && (
                  <g>
                    <line
                      x1="280"
                      y1="24"
                      x2="280"
                      y2="226"
                      stroke="#005FCC"
                      strokeWidth="0.9"
                      strokeDasharray="3 4"
                      opacity="0.4"
                    />
                    <text
                      x="280"
                      y="18"
                      textAnchor="middle"
                      fontSize="8.5"
                      fontFamily="IBM Plex Mono, monospace"
                      fill="#57534E"
                    >
                      0 · PLUMB LINE
                    </text>
                  </g>
                )}

                {/* Official Smooth Matte #0080FF Bug Ball — resting cleanly on the track */}
                <g
                  style={{
                    transform: `translateX(${trackPos}px)`,
                    transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                >
                  <BugBallSvg
                    cx={280}
                    cy={225 - ballRadius}
                    r={ballRadius}
                    showShadow={lighting !== 'flat'}
                    shadowOffsetY={1}
                    uid="chamber"
                    lighting={lighting}
                  />

                  {showSpecs && (
                    <g fontFamily="IBM Plex Mono, monospace" fontSize="8.5">
                      <line
                        x1={280 + ballRadius + 10}
                        y1={225 - ballRadius}
                        x2={280 + ballRadius + 38}
                        y2={225 - ballRadius}
                        stroke="#005FCC"
                        strokeWidth="0.9"
                      />
                      <text x={280 + ballRadius + 43} y={225 - ballRadius - 4} fill="#005FCC">
                        #0080FF
                      </text>
                      <text x={280 + ballRadius + 43} y={225 - ballRadius + 8} fill="#57534E">
                        MATTE · Ø {ballRadius * 2}
                      </text>
                    </g>
                  )}
                </g>
              </svg>
            </div>

            <div className="px-5 py-3 border-t border-[#DDD8CE] bg-[#FBF9F4] text-xs text-[#57534E] flex flex-wrap items-center justify-between gap-2">
              <span>{activeLightingMeta.desc}</span>
              <span className="font-mono tabular-nums text-[#1A1917]">
                Offset: {trackPos > 0 ? `+${trackPos}` : trackPos} mm
              </span>
            </div>
          </div>

          {/* Right: Controls & Compliance Ledger */}
          <div className="lg:col-span-4 bg-[#FFFFFF] border border-[#DDD8CE] p-6 flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <div>
                <label
                  htmlFor="ball-scale-slider"
                  className="flex items-center justify-between text-xs font-medium text-[#1A1917] mb-2"
                >
                  <span>Inspection Scale</span>
                  <span className="font-mono tabular-nums text-[#57534E]">{scale.toFixed(2)}×</span>
                </label>
                <input
                  id="ball-scale-slider"
                  type="range"
                  min={0.5}
                  max={1.6}
                  step={0.05}
                  value={scale}
                  onChange={(e) => setScale(Number(e.target.value))}
                  className="w-full accent-[#0080FF] cursor-pointer"
                />
              </div>

              <div>
                <label
                  htmlFor="ball-track-slider"
                  className="flex items-center justify-between text-xs font-medium text-[#1A1917] mb-2"
                >
                  <span>Track Position</span>
                  <span className="font-mono tabular-nums text-[#57534E]">{trackPos} mm</span>
                </label>
                <input
                  id="ball-track-slider"
                  type="range"
                  min={-110}
                  max={110}
                  step={5}
                  value={trackPos}
                  onChange={(e) => setTrackPos(Number(e.target.value))}
                  className="w-full accent-[#0080FF] cursor-pointer"
                />
              </div>

              <div>
                <div className="text-xs font-medium text-[#1A1917] mb-2">Matte Lighting Check</div>
                <div className="grid grid-cols-2 gap-1.5">
                  {LIGHTING_OPTIONS.map((opt) => (
                    <button
                      key={opt.key}
                      type="button"
                      onClick={() => setLighting(opt.key)}
                      className={`px-2.5 py-2 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#005FCC] ${
                        lighting === opt.key
                          ? 'bg-[#1A1917] text-[#FFFFFF] border-[#1A1917]'
                          : 'bg-[#F6F4EE] text-[#1A1917] border-[#DDD8CE] hover:border-[#1A1917]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between pt-1">
                <button
                  type="button"
                  onClick={() => setShowSpecs((v) => !v)}
                  className="text-xs font-medium text-[#005FCC] hover:underline cursor-pointer"
                >
                  {showSpecs ? 'Hide drafting callouts' : 'Show drafting callouts'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setScale(1);
                    setTrackPos(0);
                    setLighting('soft');
                  }}
                  className="text-xs font-medium text-[#57534E] hover:text-[#1A1917] cursor-pointer"
                >
                  Reset
                </button>
              </div>
            </div>

            {/* Official Compliance Checklist */}
            <dl className="pt-5 border-t border-[#DDD8CE] space-y-2 text-xs">
              <div className="flex justify-between gap-2 pb-2 border-b border-[#ECE8DF]">
                <dt className="text-[#57534E]">Exact Color</dt>
                <dd className="font-mono text-[#005FCC] font-medium">#0080FF</dd>
              </div>
              <div className="flex justify-between gap-2 pb-2 border-b border-[#ECE8DF]">
                <dt className="text-[#57534E]">Surface Finish</dt>
                <dd className="font-medium text-[#1A1917]">Smooth Matte</dd>
              </div>
              <div className="flex justify-between gap-2 pb-2 border-b border-[#ECE8DF]">
                <dt className="text-[#57534E]">Facial Features</dt>
                <dd className="font-medium text-[#1A1917]">None (0 eyes, 0 mouth)</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[#57534E]">Appendages</dt>
                <dd className="font-medium text-[#1A1917]">None (0 arms, 0 legs)</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
};
