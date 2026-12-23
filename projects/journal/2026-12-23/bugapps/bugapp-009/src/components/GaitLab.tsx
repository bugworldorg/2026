import { useState, useEffect, useRef } from 'react';
import { Play, Pause, SkipForward, RotateCcw, CheckCircle2, AlertTriangle } from 'lucide-react';
import { GAIT_MODES, SPIDER_LEGS, type GaitId } from '../data/specimenData';
import { computeLegChain } from '../utils/spiderGeometry';

interface GaitLabProps {
  externalStartSignal: number;
}

export function GaitLab({ externalStartSignal }: GaitLabProps) {
  const [gaitId, setGaitId] = useState<GaitId>('waltz9');
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [speed, setSpeed] = useState<number>(1.0);
  const [ninthOffsetDeg, setNinthOffsetDeg] = useState<number>(0);
  const [ninthLengthPct, setNinthLengthPct] = useState<number>(100);
  const [cycle, setCycle] = useState<number>(0.12);

  const lastTimeRef = useRef<number | null>(null);
  const cycleRef = useRef<number>(cycle);
  cycleRef.current = cycle;

  const activeGait = GAIT_MODES.find((g) => g.id === gaitId) ?? GAIT_MODES[0];

  // Respond when the user clicks "Open Gait Lab" / "Walk Demo" from header or hero
  useEffect(() => {
    if (externalStartSignal > 0) {
      setIsPlaying(true);
    }
  }, [externalStartSignal]);

  // Respect prefers-reduced-motion on initial load
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setIsPlaying(false);
    }
  }, []);

  useEffect(() => {
    if (!isPlaying) {
      lastTimeRef.current = null;
      return;
    }

    let rafId = 0;
    const step = (now: number) => {
      if (lastTimeRef.current === null) {
        lastTimeRef.current = now;
      }
      const dt = Math.min((now - lastTimeRef.current) / 1000, 0.05);
      lastTimeRef.current = now;
      setCycle((prev) => (prev + dt * speed * 0.65) % 1);
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, speed]);

  const handleReset = () => {
    setGaitId('waltz9');
    setSpeed(1.0);
    setNinthOffsetDeg(0);
    setNinthLengthPct(100);
    setCycle(0.12);
    setIsPlaying(true);
  };

  const handleStep = () => {
    setIsPlaying(false);
    setCycle((prev) => (prev + 0.08) % 1);
  };

  // Compute stance/swing status for each leg at current cycle position
  const legStates = SPIDER_LEGS.map((leg) => {
    const isNinth = Boolean(leg.isNinth);
    const rawPhase = activeGait.phases[leg.id] ?? 0;
    const adjustedPhase = isNinth
      ? (rawPhase + ninthOffsetDeg / 360) % 1
      : rawPhase;
    const localT = (cycle - adjustedPhase + 1) % 1;
    const isStance =
      isNinth && !activeGait.ninthGrounded
        ? false
        : localT < activeGait.dutyCycle;

    // Normalized sweep (-1 back to +1 forward)
    let sweep = 0;
    let lift = 0;
    if (isNinth && !activeGait.ninthGrounded) {
      sweep = Math.sin(cycle * Math.PI * 2 + (ninthOffsetDeg * Math.PI) / 180) * 18;
      lift = 14 + Math.cos(cycle * Math.PI * 4) * 5;
    } else if (isStance) {
      // Foot moves backward relative to advancing body
      const p = localT / activeGait.dutyCycle;
      sweep = (0.5 - p) * (isNinth ? 22 : 18);
      lift = 0;
    } else {
      // Swing phase: foot lifts and swings forward
      const p = (localT - activeGait.dutyCycle) / (1 - activeGait.dutyCycle);
      sweep = (-0.5 + p) * (isNinth ? 22 : 18);
      lift = Math.sin(p * Math.PI) * 14;
    }

    return {
      leg,
      isStance,
      sweep,
      lift,
      adjustedPhase,
    };
  });

  const groundedCount = legStates.filter((s) => s.isStance).length;
  const bodyBobY = Math.sin(cycle * Math.PI * 6) * (gaitId === 'waltz9' ? 2.4 : 1.1);
  const bodyTilt = Math.sin(cycle * Math.PI * 2) * (gaitId === 'prog54' ? 3.2 : 1.4);
  const trackShiftY = (cycle * 72) % 36;

  // Dual-coded stability verdict (never hue alone)
  const balanceVerdict =
    groundedCount >= 4
      ? { label: 'Nominal', detail: 'Stable support', isStable: true }
      : groundedCount === 3
      ? { label: 'Tripod', detail: 'Minimum tripod', isStable: true }
      : { label: 'Wobbly', detail: 'Needs extra leg', isStable: false };

  return (
    <section
      id="gait"
      className="border-b border-[#DDD6C8] bg-[#F8F6F1] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#DDD6C8] pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-wide text-[#5C574E]">
              02 · Gait Lab &amp; Phase Simulator
            </p>
            <h2 className="mt-2 font-display text-3xl font-medium tracking-tight text-[#191816] sm:text-4xl">
              How do you walk on nine legs?
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#5C574E]">
              Compare classic eight-leg alternating steps against a three-beat waltz, a 5/4 shuffle, or a polite hovering baton. Adjust speed, phase offset, and limb length in real time.
            </p>
          </div>

          {/* Segmented Gait Selector */}
          <div
            role="group"
            aria-label="Walking gait mode"
            className="inline-flex flex-wrap gap-1 rounded-lg border border-[#DDD6C8] bg-[#FFFFFF] p-1"
          >
            {GAIT_MODES.map((mode) => {
              const active = mode.id === gaitId;
              return (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => setGaitId(mode.id)}
                  className={`cursor-pointer whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0080FF] ${
                    active
                      ? 'bg-[#191816] text-[#FFFFFF]'
                      : 'text-[#5C574E] hover:bg-[#F8F6F1] hover:text-[#191816]'
                  }`}
                >
                  {mode.shortLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Two-zone interactive sandbox: Stage (65%) + Control Deck (35%) */}
        <div className="mt-10 grid items-stretch gap-8 lg:grid-cols-12">
          {/* Left: Live SVG walking stage + 9-row phase strip */}
          <div className="flex flex-col gap-5 lg:col-span-8">
            <div className="overflow-hidden rounded-lg border border-[#DDD6C8] bg-[#FFFFFF]">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DDD6C8] px-5 py-3 text-xs">
                <span className="font-mono text-[#5C574E] tabular-nums">
                  Stage · {activeGait.label}
                </span>
                <div className="flex items-center gap-4 font-mono tabular-nums">
                  <span className="text-[#191816]">
                    Grounded: <strong>{groundedCount}/9</strong>
                  </span>
                  <span
                    className={`inline-flex items-center gap-1.5 font-medium ${
                      balanceVerdict.isStable ? 'text-[#166534]' : 'text-[#C2410C]'
                    }`}
                  >
                    {balanceVerdict.isStable ? (
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    <span>{balanceVerdict.label}</span>
                  </span>
                </div>
              </div>

              {/* Animated walking canvas */}
              <div className="relative flex items-center justify-center bg-[#F8F6F1] p-3 sm:p-5">
                <svg
                  viewBox="0 0 460 340"
                  role="img"
                  aria-label="Animated top-down simulation of the nine-legged spider walking across a scrolling grid."
                  className="w-full max-w-[540px] select-none"
                >
                  <defs>
                    <clipPath id="gait-stage-clip">
                      <rect x="0" y="0" width="460" height="340" rx="4" />
                    </clipPath>
                  </defs>

                  <g clipPath="url(#gait-stage-clip)">
                    {/* Scrolling drafting floor lines conveying forward motion */}
                    <g stroke="#DDD6C8" strokeWidth="1">
                      {Array.from({ length: 12 }).map((_, idx) => (
                        <line
                          key={`v-${idx}`}
                          x1={idx * 42}
                          y1="0"
                          x2={idx * 42}
                          y2="340"
                          opacity="0.55"
                        />
                      ))}
                      {Array.from({ length: 12 }).map((_, idx) => {
                        const y = idx * 36 + trackShiftY - 36;
                        return (
                          <line
                            key={`h-${idx}`}
                            x1="0"
                            y1={y}
                            x2="460"
                            y2={y}
                            opacity="0.8"
                          />
                        );
                      })}
                    </g>

                    {/* Center forward heading guide */}
                    <line x1="230" y1="16" x2="230" y2="324" stroke="#BDB4A4" strokeWidth="1" strokeDasharray="3 5" />
                    <polygon points="230,12 225,22 235,22" fill="#BDB4A4" />

                    {/* Articulated Spider */}
                    <g transform={`translate(30, ${-22 + bodyBobY}) rotate(${bodyTilt}, 200, 195)`}>
                      {/* Draw stance contact footprints first */}
                      {legStates.map(({ leg, isStance, sweep, lift }) => {
                        const isNinth = Boolean(leg.isNinth);
                        const angleAdjust = leg.side === 'left' ? -sweep : sweep;
                        const chain = computeLegChain(leg, {
                          angleOffsetDeg: angleAdjust,
                          lengthScale: isNinth ? ninthLengthPct / 100 : 1,
                          liftOffset: lift,
                        });
                        if (!isStance) return null;
                        return (
                          <g key={`pad-${leg.id}`}>
                            <circle
                              cx={chain.foot.x}
                              cy={chain.foot.y}
                              r={isNinth ? 9 : 7}
                              fill={isNinth ? '#0080FF' : '#191816'}
                              opacity="0.14"
                            />
                            <circle
                              cx={chain.foot.x}
                              cy={chain.foot.y}
                              r={isNinth ? 12 : 9}
                              fill="none"
                              stroke={isNinth ? '#0080FF' : '#191816'}
                              strokeWidth="1"
                              opacity="0.35"
                            />
                          </g>
                        );
                      })}

                      {/* Draw legs */}
                      {legStates.map(({ leg, isStance, sweep, lift }) => {
                        const isNinth = Boolean(leg.isNinth);
                        const angleAdjust = leg.side === 'left' ? -sweep : sweep;
                        const chain = computeLegChain(leg, {
                          angleOffsetDeg: angleAdjust,
                          lengthScale: isNinth ? ninthLengthPct / 100 : 1,
                          liftOffset: lift,
                        });
                        const color = isNinth ? '#0080FF' : '#191816';
                        return (
                          <g key={leg.id} opacity={isStance ? 1 : 0.62}>
                            <path
                              d={chain.pathD}
                              fill="none"
                              stroke={color}
                              strokeWidth={isNinth ? 4.2 : 2.9}
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeDasharray={isStance ? undefined : isNinth ? '4 2' : undefined}
                            />
                            <circle cx={chain.knee.x} cy={chain.knee.y} r="2.4" fill="#FFFFFF" stroke={color} strokeWidth="1.4" />
                            <circle cx={chain.foot.x} cy={chain.foot.y} r={isStance ? 3.2 : 2.2} fill={isStance ? color : '#FFFFFF'} stroke={color} strokeWidth="1.4" />
                          </g>
                        );
                      })}

                      {/* Body */}
                      <ellipse cx="200" cy="246" rx="25" ry="34" fill="#191816" />
                      <circle cx="200" cy="244" r="3.5" fill="#0080FF" />
                      <ellipse cx="200" cy="180" rx="20" ry="26" fill="#191816" />
                      {/* Eight tiny eyes */}
                      <g fill="#FFFFFF">
                        <circle cx="195" cy="159" r="2" />
                        <circle cx="205" cy="159" r="2" />
                        <circle cx="190" cy="162" r="1.3" />
                        <circle cx="210" cy="162" r="1.3" />
                      </g>
                    </g>

                    {/* Tiny legend in corner */}
                    <g transform="translate(14, 316)" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fill="#5C574E">
                      <circle cx="6" cy="-3" r="4" fill="#191816" />
                      <text x="15" y="0">Stance (planted)</text>
                      <circle cx="122" cy="-3" r="4" fill="#FFFFFF" stroke="#191816" strokeWidth="1.4" />
                      <text x="131" y="0">Swing (lifted)</text>
                      <circle cx="222" cy="-3" r="4" fill="#0080FF" />
                      <text x="231" y="0" fill="#0080FF">Leg IX</text>
                    </g>
                  </g>
                </svg>
              </div>
            </div>

            {/* Live 9-Row Phase Diagram */}
            <div className="rounded-lg border border-[#DDD6C8] bg-[#FFFFFF] p-4 sm:p-5">
              <div className="mb-3 flex items-center justify-between text-xs">
                <span className="font-medium text-[#191816]">
                  Live Stance / Swing Phase Diagram
                </span>
                <span className="font-mono text-[#7A7368] tabular-nums">
                  Cycle {Math.round(cycle * 100)}%
                </span>
              </div>

              <div className="relative space-y-1.5">
                {legStates.map(({ leg, isStance, adjustedPhase }) => {
                  const isNinth = Boolean(leg.isNinth);
                  const groundedThisMode = !isNinth || activeGait.ninthGrounded;
                  const startPct = adjustedPhase * 100;
                  const widthPct = activeGait.dutyCycle * 100;
                  const overflowPct = Math.max(0, startPct + widthPct - 100);
                  const mainWidthPct = widthPct - overflowPct;

                  return (
                    <div key={leg.id} className="grid grid-cols-[54px_1fr_54px] items-center gap-3">
                      <span
                        className={`font-mono text-[11px] tabular-nums ${
                          isNinth ? 'font-semibold text-[#0080FF]' : 'text-[#5C574E]'
                        }`}
                      >
                        {isNinth ? 'Leg IX' : leg.id}
                      </span>

                      <div className="relative h-3.5 w-full overflow-hidden rounded-sm bg-[#F0ECE3]">
                        {groundedThisMode ? (
                          <>
                            <div
                              className={`absolute top-0 bottom-0 rounded-sm ${
                                isNinth ? 'bg-[#0080FF]' : 'bg-[#191816]/85'
                              }`}
                              style={{
                                left: `${startPct}%`,
                                width: `${mainWidthPct}%`,
                              }}
                            />
                            {overflowPct > 0 && (
                              <div
                                className={`absolute top-0 bottom-0 rounded-sm ${
                                  isNinth ? 'bg-[#0080FF]' : 'bg-[#191816]/85'
                                }`}
                                style={{
                                  left: '0%',
                                  width: `${overflowPct}%`,
                                }}
                              />
                            )}
                          </>
                        ) : (
                          <div className="absolute inset-x-0 top-1/2 border-t border-dashed border-[#0080FF]" />
                        )}

                        {/* Playhead */}
                        <div
                          className="absolute top-0 bottom-0 w-0.5 bg-[#C2410C]"
                          style={{ left: `${cycle * 100}%` }}
                        />
                      </div>

                      <span className="text-right font-mono text-[10px] text-[#7A7368]">
                        {!groundedThisMode ? 'Hover' : isStance ? 'Down' : 'Up'}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Control Deck */}
          <div className="flex flex-col justify-between rounded-lg border border-[#DDD6C8] bg-[#FFFFFF] p-6 lg:col-span-4">
            <div className="space-y-6">
              <div>
                <h3 className="font-display text-xl font-medium text-[#191816]">
                  {activeGait.label}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5C574E]">
                  {activeGait.summary}
                </p>
              </div>

              {/* Playback controls */}
              <div className="flex items-center gap-2 border-y border-[#DDD6C8] py-4">
                <button
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[#191816] px-4 py-2.5 text-xs font-medium text-[#FFFFFF] transition-colors hover:bg-[#0080FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0080FF]"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Pause</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Play</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleStep}
                  aria-label="Step forward"
                  className="inline-flex cursor-pointer items-center justify-center rounded-md border border-[#DDD6C8] bg-[#F8F6F1] p-2.5 text-[#191816] transition-colors hover:border-[#0080FF] hover:text-[#0080FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0080FF]"
                >
                  <SkipForward className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  aria-label="Reset gait controls"
                  className="inline-flex cursor-pointer items-center justify-center rounded-md border border-[#DDD6C8] bg-[#F8F6F1] p-2.5 text-[#191816] transition-colors hover:border-[#0080FF] hover:text-[#0080FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0080FF]"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>

              {/* Parameter sliders (all labeled with units) */}
              <div className="space-y-5">
                <div>
                  <div className="mb-2 flex items-center justify-between text-xs">
                    <label htmlFor="speed-slider" className="font-medium text-[#191816]">
                      Stride Speed
                    </label>
                    <span className="font-mono text-[#5C574E] tabular-nums">
                      {speed.toFixed(1)}×
                    </span>
                  </div>
                  <input
                    id="speed-slider"
                    type="range"
                    min="0.2"
                    max="2.4"
                    step="0.1"
                    value={speed}
                    onChange={(e) => setSpeed(Number(e.target.value))}
                    className="specimen-slider w-full"
                  />
                  <div className="mt-1 flex justify-between font-mono text-[10px] text-[#7A7368]">
                    <span>0.2×</span>
                    <span>1.0×</span>
                    <span>2.4×</span>
                  </div>
                </div>

                <div>
                  <div className="mb-2 flex items-center justify-between text-xs">
                    <label htmlFor="phase-slider" className="font-medium text-[#191816]">
                      Leg IX Phase Offset
                    </label>
                    <span className="font-mono text-[#0080FF] tabular-nums">
                      {ninthOffsetDeg}°
                    </span>
                  </div>
                  <input
                    id="phase-slider"
                    type="range"
                    min="0"
                    max="360"
                    step="15"
                    value={ninthOffsetDeg}
                    onChange={(e) => setNinthOffsetDeg(Number(e.target.value))}
                    className="specimen-slider w-full"
                  />
                  <div className="mt-1 flex justify-between font-mono text-[10px] text-[#7A7368]">
                    <span>0°</span>
                    <span>180°</span>
                    <span>360°</span>
                  </div>
                </div>

                <div>
                  <div className="mb-2 flex items-center justify-between text-xs">
                    <label htmlFor="length-slider" className="font-medium text-[#191816]">
                      Leg IX Length
                    </label>
                    <span className="font-mono text-[#0080FF] tabular-nums">
                      {ninthLengthPct}%
                    </span>
                  </div>
                  <input
                    id="length-slider"
                    type="range"
                    min="50"
                    max="150"
                    step="5"
                    value={ninthLengthPct}
                    onChange={(e) => setNinthLengthPct(Number(e.target.value))}
                    className="specimen-slider w-full"
                  />
                  <div className="mt-1 flex justify-between font-mono text-[10px] text-[#7A7368]">
                    <span>50%</span>
                    <span>100%</span>
                    <span>150%</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 border-t border-[#DDD6C8] pt-4 text-xs leading-relaxed text-[#5C574E]">
              <strong className="font-medium text-[#191816]">Did you notice?</strong> In the{' '}
              <span className="text-[#191816]">3/4 Waltz</span>, nine legs divide cleanly into three tripods of three — something an eight-legged spider can never quite pull off.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
