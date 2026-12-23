import { useState } from 'react';
import { CheckCircle2, AlertTriangle, RotateCcw } from 'lucide-react';

export function BalanceBench() {
  const [tiltDeg, setTiltDeg] = useState<number>(10);
  const [kickstandOn, setKickstandOn] = useState<boolean>(true);
  const [legPosition, setLegPosition] = useState<number>(52); // -100 left to +100 right

  // Compute physical-ish horizontal balance offset
  const slopePush = tiltDeg * 2.1; // positive pushes right (downhill right)
  const effectiveKickstandX = kickstandOn ? legPosition * 0.72 : 0;

  // Support span without Leg IX is [-48, 48]. With Leg IX it extends toward legPosition.
  const leftSupport = Math.min(-48, kickstandOn ? Math.min(-48, effectiveKickstandX) : -48);
  const rightSupport = Math.max(48, kickstandOn ? Math.max(48, effectiveKickstandX) : 48);

  const comX = slopePush * 1.3;
  const marginLeft = comX - leftSupport;
  const marginRight = rightSupport - comX;
  const minMargin = Math.min(marginLeft, marginRight);

  const savedByNinth =
    kickstandOn && (comX < -48 || comX > 48) && minMargin >= 0;

  const isBalanced = minMargin >= 0;
  const verdict = savedByNinth
    ? {
        title: 'Saved by Leg IX',
        detail: 'Center of mass drifted past the classic 8-leg footprint, but the ninth kickstand caught the tilt.',
        tone: 'saved' as const,
      }
    : isBalanced
    ? {
        title: 'Balanced',
        detail: `Center of mass sits safely inside the support base (${Math.round(minMargin)} mm margin).`,
        tone: 'ok' as const,
      }
    : {
        title: comX > 0 ? 'Tipping Right' : 'Tipping Left',
        detail: 'Center of mass crossed past the outer foot. Try shifting Leg IX downhill or reducing the tilt.',
        tone: 'warn' as const,
      };

  // Visual coordinates inside the SVG plank frame
  const ballOffsetX = Math.max(-78, Math.min(78, slopePush * 1.35));

  return (
    <section
      id="balance"
      className="border-b border-[#DDD6C8] bg-[#FFFFFF] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#DDD6C8] pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-wide text-[#5C574E]">
              03 · Balance &amp; The Bug Ball
            </p>
            <h2 className="mt-2 font-display text-3xl font-medium tracking-tight text-[#191816] sm:text-4xl">
              Stability test on a smooth matte Bug Ball
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#5C574E]">
              Tilt the testing plank and deploy Leg IX as a counterweight beside a completely smooth, matte, faceless, and limbless <strong className="font-mono text-sm font-semibold text-[#0080FF]">#0080FF</strong> Bug Ball.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setTiltDeg(10);
              setKickstandOn(true);
              setLegPosition(52);
            }}
            className="inline-flex cursor-pointer items-center gap-1.5 self-start whitespace-nowrap shrink-0 rounded-md border border-[#DDD6C8] bg-[#F8F6F1] px-3.5 py-2 text-xs font-medium text-[#191816] transition-colors hover:border-[#0080FF] hover:text-[#0080FF] md:self-auto"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset Bench</span>
          </button>
        </div>

        <div className="mt-10 grid items-stretch gap-8 lg:grid-cols-12">
          {/* Interactive side-elevation SVG bench */}
          <div className="flex flex-col overflow-hidden rounded-lg border border-[#DDD6C8] bg-[#F8F6F1] lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DDD6C8] px-5 py-3 text-xs">
              <span className="font-mono text-[#5C574E] tabular-nums">
                Elevation Test · Slope {tiltDeg > 0 ? `+${tiltDeg}°` : `${tiltDeg}°`}
              </span>
              <span
                className={`inline-flex items-center gap-1.5 font-mono font-medium ${
                  verdict.tone === 'warn'
                    ? 'text-[#C2410C]'
                    : verdict.tone === 'saved'
                    ? 'text-[#0080FF]'
                    : 'text-[#166534]'
                }`}
              >
                {verdict.tone === 'warn' ? (
                  <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>{verdict.title}</span>
              </span>
            </div>

            <div className="drafting-grid flex flex-1 items-center justify-center p-4 sm:p-6">
              <svg
                viewBox="0 0 560 320"
                role="img"
                aria-label="Side-view balance bench showing a nine-legged spider balancing beside a smooth matte #0080FF Bug Ball that is completely faceless and limbless."
                className="w-full max-w-[560px] select-none"
              >
                {/* Background degree arc */}
                <path
                  d="M 210 230 A 70 70 0 0 1 350 230"
                  fill="none"
                  stroke="#DDD6C8"
                  strokeWidth="1"
                  strokeDasharray="3 3"
                />

                {/* Tilting plank group centered at fulcrum (280, 224) */}
                <g
                  transform={`rotate(${tiltDeg}, 280, 224)`}
                  style={{ transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)' }}
                >
                  {/* Ruler tick marks along top of plank */}
                  <rect
                    x="60"
                    y="214"
                    width="440"
                    height="14"
                    rx="2"
                    fill="#FFFFFF"
                    stroke="#191816"
                    strokeWidth="1.5"
                  />
                  {Array.from({ length: 19 }).map((_, idx) => {
                    const x = 100 + idx * 20;
                    const isCenter = idx === 9;
                    return (
                      <line
                        key={idx}
                        x1={x}
                        y1="214"
                        x2={x}
                        y2={isCenter ? '224' : '220'}
                        stroke={isCenter ? '#0080FF' : '#7A7368'}
                        strokeWidth={isCenter ? '1.5' : '1'}
                      />
                    );
                  })}

                  {/* Support span highlight bar painted onto plank surface */}
                  <line
                    x1={280 + leftSupport}
                    y1="212"
                    x2={280 + rightSupport}
                    y2="212"
                    stroke={isBalanced ? '#166534' : '#C2410C'}
                    strokeWidth="4"
                    strokeLinecap="round"
                  />

                  {/* Smooth matte Bug Ball (#0080FF) — STRICTLY faceless, limbless, pure flat matte fill */}
                  <g transform={`translate(${146 + ballOffsetX * 0.45}, 182)`}>
                    {/* External cast shadow on plank only */}
                    <ellipse cx="0" cy="31" rx="22" ry="3.5" fill="#191816" opacity="0.14" />
                    {/* Pure smooth matte #0080FF ball: zero face, zero eyes, zero mouth, zero arms, zero legs, zero sheen */}
                    <circle cx="0" cy="0" r="31" fill="#0080FF" />
                  </g>

                  {/* Spider silhouette side view positioned on the plank */}
                  <g transform={`translate(${280 + comX * 0.35}, 168)`}>
                    {/* Classic 4 visible near-side legs (representing 8-leg base) */}
                    <g fill="none" stroke="#191816" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M -12 4 L -34 -18 L -48 44" />
                      <path d="M -4 8 L -18 -14 L -26 44" />
                      <path d="M 6 8 L 20 -14 L 28 44" />
                      <path d="M 14 4 L 36 -18 L 48 44" />
                    </g>

                    {/* Far-side faint legs for depth */}
                    <g fill="none" stroke="#191816" strokeWidth="1.6" opacity="0.3" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M -8 4 L -28 -22 L -40 44" />
                      <path d="M 10 4 L 30 -22 L 40 44" />
                    </g>

                    {/* Leg IX — Deployable azure kickstand */}
                    {kickstandOn ? (
                      <g>
                        <path
                          d={`M 0 2 Q ${legPosition * 0.42} -34 ${legPosition * 0.72} 44`}
                          fill="none"
                          stroke="#0080FF"
                          strokeWidth="4.2"
                          strokeLinecap="round"
                        />
                        <circle cx={legPosition * 0.72} cy="44" r="4.5" fill="#0080FF" />
                        <text
                          x={legPosition * 0.72}
                          y="62"
                          textAnchor="middle"
                          fontFamily="IBM Plex Mono, monospace"
                          fontSize="9.5"
                          fontWeight="600"
                          fill="#0080FF"
                        >
                          IX
                        </text>
                      </g>
                    ) : (
                      /* Tucked politely overhead when disabled */
                      <path
                        d="M 0 0 Q -8 -36 16 -32 Q 28 -28 20 -14"
                        fill="none"
                        stroke="#0080FF"
                        strokeWidth="3.6"
                        strokeLinecap="round"
                        strokeDasharray="4 3"
                      />
                    )}

                    {/* Abdomen & Cephalothorax side view */}
                    <ellipse cx="-22" cy="-2" rx="18" ry="14" fill="#191816" />
                    <ellipse cx="10" cy="2" rx="14" ry="11" fill="#191816" />
                    {/* Small azure dot marking BUGAPP-009 */}
                    <circle cx="-22" cy="-2" r="3" fill="#0080FF" />
                    {/* Eyes facing right */}
                    <circle cx="20" cy="-1" r="1.8" fill="#FFFFFF" />
                    <circle cx="17" cy="-4" r="1.2" fill="#FFFFFF" />

                    {/* Vertical Center-of-Mass plumb line */}
                    <line
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="46"
                      stroke={isBalanced ? '#166534' : '#C2410C'}
                      strokeWidth="1.5"
                      strokeDasharray="3 2"
                    />
                    <circle
                      cx="0"
                      cy="0"
                      r="3.5"
                      fill={isBalanced ? '#166534' : '#C2410C'}
                      stroke="#FFFFFF"
                      strokeWidth="1.2"
                    />
                  </g>

                  {/* Tiny label identifying the Bug Ball */}
                  <text
                    x={146 + ballOffsetX * 0.45}
                    y="246"
                    textAnchor="middle"
                    fontFamily="IBM Plex Mono, monospace"
                    fontSize="9.5"
                    fill="#5C574E"
                  >
                    Bug Ball · matte #0080FF
                  </text>
                </g>

                {/* Static fulcrum triangle beneath the plank */}
                <polygon points="280,228 258,272 302,272" fill="#191816" />
                <line x1="120" y1="272" x2="440" y2="272" stroke="#191816" strokeWidth="1.5" />
                <text
                  x="280"
                  y="296"
                  textAnchor="middle"
                  fontFamily="IBM Plex Mono, monospace"
                  fontSize="10"
                  fill="#7A7368"
                >
                  Fulcrum · Horizontal Reference Plane (0°)
                </text>
              </svg>
            </div>

            <div className="border-t border-[#DDD6C8] bg-[#FFFFFF] px-5 py-3 text-xs text-[#5C574E]">
              <strong className="font-semibold text-[#191816]">{verdict.title}:</strong>{' '}
              {verdict.detail}
            </div>
          </div>

          {/* Control Panel */}
          <div className="flex flex-col justify-between rounded-lg border border-[#DDD6C8] bg-[#FFFFFF] p-6 lg:col-span-4">
            <div className="space-y-6">
              <div>
                <h3 className="font-display text-xl font-medium text-[#191816]">
                  Kickstand Controls
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5C574E]">
                  Try tipping the bench to <strong>+18°</strong> and toggling Leg IX between tucked and deployed.
                </p>
              </div>

              {/* Kickstand toggle */}
              <div
                role="group"
                aria-label="Leg IX kickstand mode"
                className="grid grid-cols-2 gap-1 rounded-lg border border-[#DDD6C8] bg-[#F8F6F1] p-1"
              >
                <button
                  type="button"
                  onClick={() => setKickstandOn(true)}
                  className={`cursor-pointer whitespace-nowrap rounded-md px-3 py-2 text-xs font-medium transition-colors ${
                    kickstandOn
                      ? 'bg-[#0080FF] text-[#FFFFFF]'
                      : 'text-[#5C574E] hover:text-[#191816]'
                  }`}
                >
                  Kickstand On
                </button>
                <button
                  type="button"
                  onClick={() => setKickstandOn(false)}
                  className={`cursor-pointer whitespace-nowrap rounded-md px-3 py-2 text-xs font-medium transition-colors ${
                    !kickstandOn
                      ? 'bg-[#191816] text-[#FFFFFF]'
                      : 'text-[#5C574E] hover:text-[#191816]'
                  }`}
                >
                  Tucked Up
                </button>
              </div>

              {/* Tilt slider */}
              <div>
                <div className="mb-2 flex items-center justify-between text-xs">
                  <label htmlFor="tilt-slider" className="font-medium text-[#191816]">
                    Plank Tilt Angle
                  </label>
                  <span className="font-mono text-[#191816] tabular-nums">
                    {tiltDeg > 0 ? `+${tiltDeg}°` : `${tiltDeg}°`}
                  </span>
                </div>
                <input
                  id="tilt-slider"
                  type="range"
                  min="-20"
                  max="20"
                  step="1"
                  value={tiltDeg}
                  onChange={(e) => setTiltDeg(Number(e.target.value))}
                  className="specimen-slider w-full"
                />
                <div className="mt-1 flex justify-between font-mono text-[10px] text-[#7A7368]">
                  <span>-20° Left</span>
                  <span>0° Level</span>
                  <span>+20° Right</span>
                </div>
              </div>

              {/* Leg IX anchor reach */}
              <div className={kickstandOn ? '' : 'opacity-50'}>
                <div className="mb-2 flex items-center justify-between text-xs">
                  <label htmlFor="anchor-slider" className="font-medium text-[#191816]">
                    Leg IX Placement
                  </label>
                  <span className="font-mono text-[#0080FF] tabular-nums">
                    {legPosition > 0 ? `+${legPosition} mm` : `${legPosition} mm`}
                  </span>
                </div>
                <input
                  id="anchor-slider"
                  type="range"
                  min="-100"
                  max="100"
                  step="4"
                  disabled={!kickstandOn}
                  value={legPosition}
                  onChange={(e) => setLegPosition(Number(e.target.value))}
                  className="specimen-slider w-full disabled:cursor-not-allowed"
                />
                <div className="mt-1 flex justify-between font-mono text-[10px] text-[#7A7368]">
                  <span>Left Flank</span>
                  <span>Center</span>
                  <span>Right Flank</span>
                </div>
              </div>
            </div>

            {/* Quiet Bug Ball spec note */}
            <div className="mt-8 flex items-center gap-3.5 border-t border-[#DDD6C8] pt-5">
              {/* Mini swatch rendered strictly as a smooth matte #0080FF ball, faceless & limbless */}
              <svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true" className="shrink-0">
                <circle cx="18" cy="18" r="16" fill="#0080FF" />
              </svg>
              <p className="text-xs leading-relaxed text-[#5C574E]">
                <strong className="font-medium text-[#191816]">The Bug Ball</strong> is a smooth matte sphere in <span className="font-mono text-[#0080FF]">#0080FF</span> — completely faceless and limbless, with zero eyes, mouth, arms, or legs.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
