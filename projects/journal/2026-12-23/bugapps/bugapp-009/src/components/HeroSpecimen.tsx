import { useState, useEffect } from 'react';
import { ArrowRight, Eye, EyeOff, RotateCw } from 'lucide-react';
import { SPIDER_LEGS, type LegSpec } from '../data/specimenData';
import { computeLegChain } from '../utils/spiderGeometry';

interface HeroSpecimenProps {
  onJumpToGait: () => void;
}

export function HeroSpecimen({ onJumpToGait }: HeroSpecimenProps) {
  const [highlightNinth, setHighlightNinth] = useState(true);
  const [hoveredLeg, setHoveredLeg] = useState<LegSpec | null>(null);
  const [pokeTick, setPokeTick] = useState(0);
  const [wigglePhase, setWigglePhase] = useState(0);

  // Subtle ambient twitch for Leg IX so the specimen feels alive without being distracting
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const elapsed = (now - start) / 1000;
      setWigglePhase(elapsed);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  const pokeBoost = pokeTick > 0 ? Math.sin(wigglePhase * 12) * 10 : 0;

  useEffect(() => {
    if (pokeTick === 0) return;
    const timer = window.setTimeout(() => setPokeTick(0), 650);
    return () => window.clearTimeout(timer);
  }, [pokeTick]);

  const activeCaptionLeg = hoveredLeg ?? SPIDER_LEGS[8];

  return (
    <section
      id="top"
      className="relative border-b border-[#DDD6C8] bg-[#F8F6F1]"
    >
      <div className="mx-auto max-w-6xl px-6 pt-12 pb-12 lg:px-8 lg:pt-16 lg:pb-16">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left editorial column */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="font-mono text-xs tracking-wide text-[#5C574E] tabular-nums">
                Series 000–999 · Release 009 · 10th of 1,000
              </p>

              <h1 className="mt-4 font-display text-5xl font-medium tracking-tight text-[#191816] sm:text-6xl lg:text-[4.25rem] lg:leading-[1.03]">
                The Ninth Leg
              </h1>

              <p className="mt-5 max-w-md text-base leading-relaxed text-[#5C574E] sm:text-[17px]">
                An illustrated field monograph for <strong className="font-semibold text-[#191816]">BUGAPP-009</strong> — the playful corner spider who woke up on a Tuesday with one unscheduled, remarkably handy extra limb.
              </p>

              {/* Prominent required statement — crisp framed typographic stamp, not a pill */}
              <div className="mt-7 inline-flex flex-col border border-[#191816] bg-[#FFFFFF] px-5 py-3.5">
                <span className="font-display text-2xl font-semibold tracking-tight text-[#191816] sm:text-[1.75rem]">
                  Bugs are free !!!
                </span>
                <span className="mt-1 font-mono text-[11px] tracking-wide text-[#0080FF]">
                  No sign-in · No ads · No fees · No tracking
                </span>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onJumpToGait}
                className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap shrink-0 rounded-md bg-[#191816] px-5 py-3 text-sm font-medium text-[#FFFFFF] transition-colors duration-150 hover:bg-[#0080FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0080FF]"
              >
                <span>Open Gait Lab</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <a
                href="#legend"
                className="inline-flex items-center whitespace-nowrap shrink-0 border-b border-[#191816]/40 py-1 text-sm font-medium text-[#191816] transition-colors duration-150 hover:border-[#0080FF] hover:text-[#0080FF] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0080FF]"
              >
                Read the Legend
              </a>
            </div>
          </div>

          {/* Right interactive SVG Specimen Plate */}
          <div className="flex flex-col lg:col-span-7">
            <div className="flex h-full flex-col overflow-hidden rounded-lg border border-[#DDD6C8] bg-[#FFFFFF]">
              {/* Plate header strip */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DDD6C8] px-5 py-3">
                <span className="font-mono text-xs text-[#5C574E] tabular-nums">
                  Plate I · Aranea novempedis (BUGAPP-009)
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setHighlightNinth((prev) => !prev)}
                    className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap shrink-0 rounded border border-[#DDD6C8] bg-[#F8F6F1] px-2.5 py-1 text-xs font-medium text-[#191816] transition-colors hover:border-[#0080FF] hover:text-[#0080FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0080FF]"
                  >
                    {highlightNinth ? (
                      <>
                        <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Blend Leg IX</span>
                      </>
                    ) : (
                      <>
                        <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Highlight Leg IX</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setPokeTick((c) => c + 1)}
                    className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap shrink-0 rounded border border-[#DDD6C8] bg-[#F8F6F1] px-2.5 py-1 text-xs font-medium text-[#191816] transition-colors hover:border-[#0080FF] hover:text-[#0080FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0080FF]"
                  >
                    <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Tap Specimen</span>
                  </button>
                </div>
              </div>

              {/* Main drafting SVG viewport */}
              <div className="drafting-paper relative flex flex-1 items-center justify-center p-4 sm:p-6">
                <svg
                  viewBox="0 0 440 360"
                  role="img"
                  aria-label="Interactive illustration of BUGAPP-009, a nine-legged spider with its ninth leg highlighted, resting beside a smooth matte blue Bug Ball."
                  className="h-full max-h-[370px] w-full select-none"
                >
                  {/* Compass hairlines and radial measurement rings */}
                  <g stroke="#DDD6C8" strokeWidth="1" fill="none">
                    <circle cx="220" cy="180" r="142" strokeDasharray="3 5" />
                    <circle cx="220" cy="180" r="96" />
                    <line x1="56" y1="180" x2="384" y2="180" />
                    <line x1="220" y1="24" x2="220" y2="336" />
                  </g>

                  {/* Tiny degree ticks around outer plate */}
                  <g fontFamily="IBM Plex Mono, monospace" fontSize="9" fill="#7A7368" textAnchor="middle">
                    <text x="220" y="18">0°</text>
                    <text x="400" y="183">90°</text>
                    <text x="220" y="350">180°</text>
                    <text x="40" y="183">270°</text>
                  </g>

                  {/* Subtle silk dragline descending from top */}
                  <line x1="220" y1="24" x2="220" y2="122" stroke="#BDB4A4" strokeWidth="1" strokeDasharray="2 3" />

                  {/* Smooth matte Bug Ball (#0080FF) — strictly faceless and limbless, zero shine/gradients */}
                  <g transform="translate(342, 266)">
                    {/* External cast shadow on the drafting sheet only (not on the ball) */}
                    <ellipse cx="0" cy="36" rx="28" ry="6" fill="#191816" opacity="0.1" />
                    <circle cx="0" cy="4" r="28" fill="#0080FF" />
                    <text
                      x="0"
                      y="54"
                      fontFamily="IBM Plex Mono, monospace"
                      fontSize="9"
                      fill="#5C574E"
                      textAnchor="middle"
                    >
                      Bug Ball (#0080FF)
                    </text>
                  </g>

                  {/* Spider group shifted to center around (220, 180) */}
                  <g
                    transform="translate(20, -14)"
                    className="cursor-pointer"
                    onClick={() => setPokeTick((c) => c + 1)}
                  >
                    {/* Soft floor shadow directly beneath body */}
                    <ellipse cx="204" cy="212" rx="34" ry="50" fill="#191816" opacity="0.06" />

                    {/* Draw all 9 articulated legs */}
                    {SPIDER_LEGS.map((leg, idx) => {
                      const isNinth = Boolean(leg.isNinth);
                      const isHovered = hoveredLeg?.id === leg.id;
                      const sway = isNinth
                        ? Math.sin(wigglePhase * 2.4) * 6 + pokeBoost * 1.3
                        : Math.sin(wigglePhase * 1.3 + idx * 0.9) * 1.2 + pokeBoost * (leg.side === 'left' ? -0.3 : 0.3);

                      const chain = computeLegChain(leg, {
                        angleOffsetDeg: sway,
                      });

                      const strokeColor =
                        isNinth && highlightNinth
                          ? '#0080FF'
                          : isHovered
                          ? '#0080FF'
                          : '#191816';

                      const strokeWidth = isNinth
                        ? highlightNinth
                          ? 4.2
                          : 3.2
                        : isHovered
                        ? 3.8
                        : 2.8;

                      return (
                        <g
                          key={leg.id}
                          onMouseEnter={() => setHoveredLeg(leg)}
                          onMouseLeave={() => setHoveredLeg(null)}
                          className="transition-opacity duration-150"
                          opacity={hoveredLeg && !isHovered ? 0.45 : 1}
                        >
                          {/* Wide invisible hit target for easy hover */}
                          <path
                            d={chain.pathD}
                            fill="none"
                            stroke="transparent"
                            strokeWidth="18"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          {/* Soft drafting halo behind Leg IX when highlighted */}
                          {isNinth && highlightNinth && (
                            <path
                              d={chain.pathD}
                              fill="none"
                              stroke="#0080FF"
                              strokeWidth="11"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              opacity="0.14"
                            />
                          )}
                          {/* Primary articulated leg stroke */}
                          <path
                            d={chain.pathD}
                            fill="none"
                            stroke={strokeColor}
                            strokeWidth={strokeWidth}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          {/* Joint pins */}
                          <circle cx={chain.hip.x} cy={chain.hip.y} r="2.8" fill="#FFFFFF" stroke={strokeColor} strokeWidth="1.6" />
                          <circle cx={chain.knee.x} cy={chain.knee.y} r="2.6" fill="#FFFFFF" stroke={strokeColor} strokeWidth="1.5" />
                          <circle cx={chain.ankle.x} cy={chain.ankle.y} r="2.2" fill="#FFFFFF" stroke={strokeColor} strokeWidth="1.4" />
                          <circle cx={chain.foot.x} cy={chain.foot.y} r="2.5" fill={strokeColor} />

                          {/* Leg roman numeral label near foot */}
                          <text
                            x={chain.foot.x + (leg.side === 'left' ? -13 : leg.side === 'right' ? 13 : 16)}
                            y={chain.foot.y + (leg.angleDeg > 40 ? 12 : -5)}
                            fontFamily="IBM Plex Mono, monospace"
                            fontSize={isNinth ? '11' : '9.5'}
                            fontWeight={isNinth ? '600' : '400'}
                            fill={isNinth && highlightNinth ? '#0080FF' : '#5C574E'}
                            textAnchor="middle"
                          >
                            {leg.code}
                          </text>
                        </g>
                      );
                    })}

                    {/* Pedipalps */}
                    <path d="M 190 150 Q 182 132 187 124" fill="none" stroke="#191816" strokeWidth="2.4" strokeLinecap="round" />
                    <path d="M 210 150 Q 218 132 213 124" fill="none" stroke="#191816" strokeWidth="2.4" strokeLinecap="round" />

                    {/* Abdomen (opisthosoma) */}
                    <g transform="rotate(-2, 200, 248)">
                      <ellipse cx="200" cy="248" rx="28" ry="36" fill="#191816" />
                      {/* Fine engraved naturalist lines on abdomen */}
                      <path d="M 186 232 Q 200 226 214 232" fill="none" stroke="#F8F6F1" strokeWidth="1" opacity="0.45" />
                      <path d="M 182 246 Q 200 239 218 246" fill="none" stroke="#F8F6F1" strokeWidth="1" opacity="0.45" />
                      <path d="M 186 260 Q 200 254 214 260" fill="none" stroke="#F8F6F1" strokeWidth="1" opacity="0.45" />
                      {/* Small azure mark hinting at release 009 */}
                      <circle cx="200" cy="244" r="3.5" fill={highlightNinth ? '#0080FF' : '#F8F6F1'} opacity={highlightNinth ? '1' : '0.45'} />
                      {/* Spinnerets */}
                      <path d="M 195 282 L 192 290 M 205 282 L 208 290" stroke="#191816" strokeWidth="2.2" strokeLinecap="round" />
                    </g>

                    {/* Cephalothorax (prosoma) */}
                    <ellipse cx="200" cy="180" rx="22" ry="28" fill="#191816" />
                    <ellipse cx="200" cy="176" rx="16" ry="21" fill="none" stroke="#F8F6F1" strokeWidth="0.9" opacity="0.3" />

                    {/* Auxiliary ninth socket collar on rear-right rim */}
                    {highlightNinth && (
                      <circle cx="200" cy="214" r="6" fill="none" stroke="#0080FF" strokeWidth="1.8" strokeDasharray="2 2" />
                    )}

                    {/* Eight eyes (two tidy rows) */}
                    <g fill="#FFFFFF">
                      <circle cx="195" cy="158" r="2.2" />
                      <circle cx="205" cy="158" r="2.2" />
                      <circle cx="189" cy="161" r="1.4" />
                      <circle cx="211" cy="161" r="1.4" />
                      <circle cx="193" cy="153" r="1.2" />
                      <circle cx="207" cy="153" r="1.2" />
                      <circle cx="188" cy="156" r="1.1" />
                      <circle cx="212" cy="156" r="1.1" />
                    </g>
                  </g>
                </svg>
              </div>

              {/* Dynamic caption bar for hovered leg */}
              <div className="flex flex-col justify-between gap-2 border-t border-[#DDD6C8] bg-[#F8F6F1]/70 px-5 py-3.5 sm:flex-row sm:items-center">
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#191816]">
                    <span className={activeCaptionLeg.isNinth ? 'text-[#0080FF]' : ''}>
                      {activeCaptionLeg.label}
                    </span>
                    <span className="mx-2 text-[#7A7368]" aria-hidden="true">·</span>
                    <span className="font-normal text-[#5C574E]">{activeCaptionLeg.role}</span>
                  </p>
                  <p className="mt-0.5 text-xs text-[#5C574E]">
                    {activeCaptionLeg.note}
                  </p>
                </div>
                <span className="whitespace-nowrap shrink-0 font-mono text-[11px] text-[#7A7368] tabular-nums">
                  Hover any leg
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column unboxed specimen figures below the hero split */}
        <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-[#DDD6C8] pt-8 md:grid-cols-4">
          <div>
            <p className="font-mono text-2xl font-medium tracking-tight text-[#191816] tabular-nums sm:text-3xl">
              009 <span className="text-base text-[#7A7368]">/ 999</span>
            </p>
            <p className="mt-1 text-xs text-[#5C574E]">Release position · 10th of 1,000</p>
          </div>
          <div>
            <p className="font-mono text-2xl font-medium tracking-tight text-[#0080FF] tabular-nums sm:text-3xl">
              9
            </p>
            <p className="mt-1 text-xs text-[#5C574E]">Articulated limbs · 8 + 1 unscheduled</p>
          </div>
          <div>
            <p className="font-mono text-2xl font-medium tracking-tight text-[#191816] tabular-nums sm:text-3xl">
              52.5°
            </p>
            <p className="mt-1 text-xs text-[#5C574E]">Rebalanced radial spacing · from 45°</p>
          </div>
          <div>
            <p className="font-mono text-2xl font-medium tracking-tight text-[#191816] tabular-nums sm:text-3xl">
              $0.00
            </p>
            <p className="mt-1 text-xs text-[#5C574E]">Always free · Bugs are free !!!</p>
          </div>
        </div>
      </div>
    </section>
  );
}
