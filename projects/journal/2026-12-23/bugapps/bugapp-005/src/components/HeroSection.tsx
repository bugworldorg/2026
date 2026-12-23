import { useState } from 'react';
import { ChevronLeft, ChevronRight, Wind } from 'lucide-react';
import { Specimen, SERIES_CODE, SERIES_NUMBER, SERIES_TOTAL } from '../data/antennae';
import { BugBallSpecimen } from './BugBallSpecimen';

interface HeroSectionProps {
  specimens: Specimen[];
  onInspectSpecimen: (specimen: Specimen) => void;
  onJumpToWorkshop: () => void;
}

export function HeroSection({
  specimens,
  onInspectSpecimen,
  onJumpToWorkshop,
}: HeroSectionProps) {
  // Default hero specimen is ANT-005 (The Reluctant Question Mark) to celebrate release 005!
  const defaultIdx = Math.max(
    0,
    specimens.findIndex((s) => s.accessionNo === 'ANT-005')
  );
  const [heroIndex, setHeroIndex] = useState(defaultIdx);
  const [burstKey, setBurstKey] = useState(0);

  const current = specimens[heroIndex];

  const handlePrev = () => {
    setHeroIndex((i) => (i - 1 + specimens.length) % specimens.length);
    setBurstKey((k) => k + 1);
  };

  const handleNext = () => {
    setHeroIndex((i) => (i + 1) % specimens.length);
    setBurstKey((k) => k + 1);
  };

  const handleWobble = () => {
    setBurstKey((k) => k + 1);
  };

  return (
    <section id="top" className="border-b border-[#14181F]/10 bg-[#F8F7F4]">
      <div className="mx-auto max-w-[1200px] px-6 py-12 lg:py-16">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Institutional Proclamation */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="font-mono text-xs tracking-wide text-[#525B68]">
                {SERIES_CODE} <span aria-hidden="true">·</span> Release 005 of 000–999{' '}
                <span aria-hidden="true">·</span> Official Public Archive
              </p>

              <h1
                className="font-display mt-5 text-[clamp(2.5rem,5vw,4.25rem)] font-semibold leading-[1.06] tracking-tight text-[#14181F]"
                style={{ textWrap: 'balance' }}
              >
                The Ministry of Silly Antennae
              </h1>

              {/* Prominent exact proclamation phrase */}
              <div className="mt-7 border-y border-[#14181F]/12 py-4">
                <p className="font-display text-[clamp(1.75rem,3vw,2.6rem)] font-semibold tracking-tight text-[#0080FF]">
                  Bugs are free !!!
                </p>
              </div>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#525B68] sm:text-lg">
                An official — and entirely imaginary — civic department devoted to
                measuring, regulating, and applauding gloriously unnecessary bug
                antennae. Every specimen wears its folly atop a smooth matte{' '}
                <span className="font-mono text-[0.95em] text-[#0080FF]">#0080FF</span>{' '}
                Bug Ball.
              </p>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onJumpToWorkshop}
                className="cursor-pointer rounded-md bg-[#0080FF] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#0069D1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0080FF]"
              >
                Open Antenna Workshop
              </button>
              <a
                href="#catalogue"
                className="rounded-md border border-[#14181F]/20 bg-white px-6 py-3 text-sm font-semibold text-[#14181F] transition-colors duration-150 hover:border-[#14181F]/50 hover:bg-[#F1EFEA]"
              >
                Browse Catalogue
              </a>
            </div>
          </div>

          {/* Right column: Live Interactive SVG Specimen Plate */}
          <div className="flex flex-col lg:col-span-5">
            <div className="specimen-plate flex h-full flex-col justify-between rounded-lg border border-[#14181F]/12 p-5 sm:p-6">
              <div className="flex items-center justify-between gap-4 border-b border-[#14181F]/10 pb-3">
                <span className="font-mono text-xs text-[#525B68]">
                  Plate {current.accessionNo} <span aria-hidden="true">/</span>{' '}
                  {current.category}
                </span>
                <span className="font-mono text-xs text-[#C2362B]">
                  {current.approvalStatus}
                </span>
              </div>

              <div className="relative my-2 flex flex-1 items-center justify-center py-2">
                <BugBallSpecimen
                  config={current.config}
                  animate={true}
                  burstKey={burstKey}
                  swayPeriodSec={current.swayPeriodSec}
                  className="h-[250px] w-full max-w-[300px] sm:h-[280px]"
                  ariaLabel={`${current.name} mounted on a smooth matte #0080FF faceless limbless Bug Ball`}
                />
              </div>

              <div className="border-t border-[#14181F]/10 pt-4">
                <div className="flex items-baseline justify-between gap-3">
                  <div>
                    <h2 className="font-display text-lg font-semibold text-[#14181F]">
                      {current.name}
                    </h2>
                    <p className="text-xs italic text-[#525B68]">{current.latinName}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onInspectSpecimen(current)}
                    className="whitespace-nowrap shrink-0 cursor-pointer text-xs font-semibold text-[#0080FF] underline underline-offset-4 transition-colors hover:text-[#14181F]"
                  >
                    Inspect plate
                  </button>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous specimen"
                      className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-[#14181F]/15 bg-[#F8F7F4] text-[#14181F] transition-colors hover:border-[#14181F]/40 hover:bg-[#ECEAE4]"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next specimen"
                      className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-[#14181F]/15 bg-[#F8F7F4] text-[#14181F] transition-colors hover:border-[#14181F]/40 hover:bg-[#ECEAE4]"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleWobble}
                    className="flex h-9 cursor-pointer items-center gap-1.5 rounded-md border border-[#14181F]/15 bg-[#F8F7F4] px-3 text-xs font-medium text-[#14181F] transition-colors hover:border-[#0080FF] hover:text-[#0080FF]"
                  >
                    <Wind className="h-3.5 w-3.5" />
                    <span>Wobble</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column Institutional Utility Strip */}
        <div className="mt-10 grid grid-cols-2 border-t border-[#14181F]/12 pt-6 lg:grid-cols-4 lg:gap-8">
          <div className="pr-4">
            <p className="font-mono text-xs text-[#525B68]">Release</p>
            <p className="font-mono tabular-nums mt-1 text-base font-semibold text-[#14181F]">
              {SERIES_CODE}
            </p>
          </div>
          <div className="pr-4">
            <p className="font-mono text-xs text-[#525B68]">Series Position</p>
            <p className="font-mono tabular-nums mt-1 text-base font-semibold text-[#14181F]">
              #{String(SERIES_NUMBER).padStart(3, '0')} of {SERIES_TOTAL.toLocaleString()}
            </p>
          </div>
          <div className="mt-4 pr-4 lg:mt-0">
            <p className="font-mono text-xs text-[#525B68]">Statutory Specimens</p>
            <p className="font-mono tabular-nums mt-1 text-base font-semibold text-[#14181F]">
              {specimens.length} Catalogued
            </p>
          </div>
          <div className="mt-4 lg:mt-0">
            <p className="font-mono text-xs text-[#525B68]">Admission & Usage</p>
            <p className="mt-1 text-base font-semibold text-[#14181F]">
              Free forever
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
