import { useState } from 'react';
import { BugBall } from './BugBall';
import { DashedSlugSvg } from './DashedSlugSvg';

export function Hero() {
  const [rippleCount, setRippleCount] = useState(0);
  const [dashToggle, setDashToggle] = useState(false);

  const handleBallClick = () => {
    setRippleCount((c) => c + 1);
    setDashToggle((prev) => !prev);
  };

  return (
    <section id="top" className="mx-auto max-w-[1200px] px-6 pt-12 pb-14 lg:px-8 lg:pt-16 lg:pb-20">
      {/* Split-screen hero with matched column heights */}
      <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left column: Typographic centerpiece */}
        <div className="flex flex-col justify-center lg:col-span-6">
          <p className="text-sm font-medium text-[#58606B] flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="font-mono text-[#111315] tabular-nums">BUGAPP-001</span>
            <span aria-hidden="true">·</span>
            <span>Mia&apos;s bugapp-001</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">Edition 001 of 000–999</span>
          </p>

          <h1 className="mt-4 font-display text-[clamp(2.65rem,5.2vw,4.35rem)] font-bold leading-[1.03] tracking-tight text-[#111315] [text-wrap:balance]">
            The dashed slug
          </h1>

          {/* Prominent required exact text: Bugs are free !!! */}
          <div className="mt-6">
            <p className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold tracking-tight text-[#0080FF] leading-tight">
              Bugs are free !!!
            </p>
            <svg
              viewBox="0 0 320 12"
              className="mt-1.5 h-3 w-64 max-w-full"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M2 6 C60 2, 120 10, 180 6 C230 2, 275 9, 318 5"
                stroke="#0080FF"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray="10 8"
                className="animate-dash-march"
              />
            </svg>
          </div>

          <p className="mt-6 max-w-[52ch] text-base leading-relaxed text-[#464D57]">
            A quiet, playful web toy crafted as the first named release in the
            one-thousand-app BUGAPP sequence (<span className="font-mono tabular-nums text-[#111315]">000–999</span>).
            Guide dashed slugs across drafting paper, roll the smooth matte Bug Ball,
            and explore the series — with no tracking, no accounts, and no payments.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#playground"
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#0080FF] px-6 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#006FE0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0080FF] whitespace-nowrap shrink-0"
            >
              Open Slug Playground
            </a>
            <a
              href="#series"
              className="inline-flex min-h-[44px] items-center justify-center px-3 py-2 text-sm font-medium text-[#111315] underline underline-offset-4 decoration-dashed decoration-[#111315]/40 transition-colors hover:decoration-[#0080FF] hover:text-[#0080FF] whitespace-nowrap shrink-0"
            >
              See 000–999 Series
            </a>
          </div>
        </div>

        {/* Right column: Interactive specimen stage */}
        <div className="lg:col-span-6 flex">
          <div className="studio-grid relative flex min-h-[340px] w-full flex-col justify-between overflow-hidden rounded-2xl border border-[#DFE3E8] bg-white p-6 sm:p-8">
            {/* Quiet specimen caption */}
            <div className="flex items-center justify-between gap-4 text-xs text-[#58606B]">
              <span className="font-mono tabular-nums">Plate 001</span>
              <span>Click the Bug Ball to shift dash cadence</span>
            </div>

            {/* Central playful composition: Dashed slug + smooth matte #0080FF Bug Ball */}
            <div className="relative my-8 flex flex-col items-center justify-center sm:flex-row sm:items-end sm:justify-center sm:gap-8">
              <div className="relative w-full max-w-[300px] animate-slug-glide">
                <DashedSlugSvg
                  dashArray={dashToggle ? '18 9' : '10 7'}
                  strokeWidth={4}
                  stroke="#111315"
                  accent="#0080FF"
                  ariaLabel="Animated illustration of The dashed slug facing a smooth matte #0080FF Bug Ball"
                />
              </div>

              <div className="relative mt-4 flex items-center justify-center sm:mb-3 sm:mt-0">
                {/* Expanding dashed ring pulse on user click */}
                <span
                  key={rippleCount}
                  aria-hidden="true"
                  className={`pointer-events-none absolute h-24 w-24 rounded-full border-2 border-dashed border-[#0080FF] transition-all duration-700 ease-out ${
                    rippleCount > 0 ? 'scale-150 opacity-0' : 'scale-75 opacity-0'
                  }`}
                />
                <BugBall
                  size={76}
                  onClick={handleBallClick}
                  label="Click the smooth matte #0080FF Bug Ball to change the slug dash pattern"
                />
              </div>
            </div>

            {/* Stage footer line */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-4 dashed-border-top text-xs text-[#58606B]">
              <span>
                Dash pattern:{' '}
                <span className="font-mono font-medium text-[#111315] tabular-nums">
                  {dashToggle ? '18px / 9px (glide)' : '10px / 7px (steady)'}
                </span>
              </span>
              <span className="font-mono text-[#0080FF] tabular-nums">
                Bug Ball · #0080FF matte
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Full-width 4-column Series Strip + 000-999 Position Ruler */}
      <div className="mt-12 rounded-2xl border border-[#DFE3E8] bg-white p-6 sm:p-8">
        <div className="grid grid-cols-2 gap-6 lg:grid-cols-4 lg:gap-8">
          <div>
            <p className="font-mono text-2xl font-semibold tracking-tight text-[#111315] tabular-nums">
              001
            </p>
            <p className="mt-1 text-sm text-[#58606B]">
              Release in series 000–999
            </p>
          </div>
          <div>
            <p className="font-mono text-2xl font-semibold tracking-tight text-[#111315] tabular-nums">
              1,000
            </p>
            <p className="mt-1 text-sm text-[#58606B]">
              Total numbered BUGAPP slots
            </p>
          </div>
          <div>
            <p className="font-mono text-2xl font-semibold tracking-tight text-[#0080FF] tabular-nums">
              $0
            </p>
            <p className="mt-1 text-sm text-[#58606B]">
              Bugs are free !!!
            </p>
          </div>
          <div>
            <p className="font-mono text-2xl font-semibold tracking-tight text-[#111315] tabular-nums">
              Zero
            </p>
            <p className="mt-1 text-sm text-[#58606B]">
              Tracking, sign-ins, or billing
            </p>
          </div>
        </div>

        {/* Crisp linear 000–999 ruler marking position 001 */}
        <div className="mt-7 pt-6 dashed-border-top">
          <div className="flex items-center justify-between text-xs text-[#58606B] mb-3">
            <span className="font-medium text-[#111315]">
              Series Position Ruler (000 to 999)
            </span>
            <span className="font-mono tabular-nums">
              #001 · slot 2 of 1,000
            </span>
          </div>
          <div className="relative h-7 w-full rounded-md bg-[#F0F2F5] overflow-hidden border border-[#DFE3E8]">
            {/* Subtle dashed century ticks */}
            {[10, 20, 30, 40, 50, 60, 70, 80, 90].map((pct) => (
              <div
                key={pct}
                aria-hidden="true"
                className="absolute top-0 bottom-0 border-l border-dashed border-[#111315]/15"
                style={{ left: `${pct}%` }}
              />
            ))}
            {/* Exact marker for BUGAPP-001 near start of 000-999 */}
            <div
              className="absolute top-0 bottom-0 left-[0.2%] w-2.5 bg-[#0080FF]"
              title="BUGAPP-001 — The dashed slug"
            />
          </div>
          <div className="mt-2 flex items-center justify-between font-mono text-[11px] text-[#58606B] tabular-nums">
            <span className="font-semibold text-[#0080FF]">000 · 001 (You are here)</span>
            <span className="hidden sm:inline">250</span>
            <span>500</span>
            <span className="hidden sm:inline">750</span>
            <span>999</span>
          </div>
        </div>
      </div>
    </section>
  );
}
