import {
  COMPLETION_PERCENT,
  REMAINING_COUNT,
  RELEASED_COUNT,
  SERIES_RANGE,
  SERIES_TOTAL,
  formatBugId,
  formatBugNumber,
} from '../constants';

interface ReleaseProgressProps {
  onSelectSlot: (slotIndex: number) => void;
}

const MAJOR_TICKS = [0, 100, 200, 300, 400, 500, 600, 700, 800, 900, 999];
const FIRST_TEN = Array.from({ length: 10 }, (_, i) => i);

export function ReleaseProgress({ onSelectSlot }: ReleaseProgressProps) {
  return (
    <section
      id="progress"
      className="border-t border-[#E5E7EB] bg-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#5B6270]">
              Release tally · Range {SERIES_RANGE}
            </p>
            <h2
              className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0B0D10]"
              style={{ textWrap: 'balance' }}
            >
              Progress toward 1000
            </h2>
          </div>
          <p className="text-sm text-[#5B6270] max-w-md leading-relaxed">
            Every release takes the next sequential number from{' '}
            <span className="font-mono-tabular text-[#0B0D10]">000</span> through{' '}
            <span className="font-mono-tabular text-[#0B0D10]">999</span>.{' '}
            <span className="font-mono-tabular text-[#0B0D10]">BUGAPP-000</span> is the
            first release of the thousand.
          </p>
        </div>

        {/* Numeric Tally Row */}
        <div className="mt-12 grid grid-cols-1 gap-8 border-t border-b border-[#E5E7EB] py-8 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-[#E5E7EB]">
          <div className="sm:pr-8">
            <p className="text-xs font-medium text-[#5B6270]">Released</p>
            <div className="mt-2 flex items-baseline gap-2.5">
              <span className="font-display text-5xl font-semibold tracking-tight text-[#0B0D10] tabular-nums">
                {RELEASED_COUNT}
              </span>
              <span className="font-mono-tabular text-sm text-[#5B6270]">
                of {SERIES_TOTAL}
              </span>
            </div>
            <p className="mt-2 text-xs text-[#5B6270]">
              Currently published: <span className="font-mono-tabular text-[#0B0D10]">BUGAPP-000</span>
            </p>
          </div>

          <div className="sm:px-8">
            <p className="text-xs font-medium text-[#5B6270]">Remaining</p>
            <div className="mt-2 flex items-baseline gap-2.5">
              <span className="font-display text-5xl font-semibold tracking-tight text-[#0B0D10] tabular-nums">
                {REMAINING_COUNT}
              </span>
              <span className="font-mono-tabular text-sm text-[#5B6270]">
                open slots
              </span>
            </div>
            <p className="mt-2 text-xs text-[#5B6270]">
              Numbers <span className="font-mono-tabular text-[#0B0D10]">001-999</span> reserved in sequence
            </p>
          </div>

          <div className="sm:pl-8">
            <p className="text-xs font-medium text-[#5B6270]">Completion</p>
            <div className="mt-2 flex items-baseline gap-2.5">
              <span className="font-display text-5xl font-semibold tracking-tight text-[#0080FF] tabular-nums">
                {COMPLETION_PERCENT.toFixed(1)}%
              </span>
              <span className="font-mono-tabular text-sm text-[#5B6270]">
                {RELEASED_COUNT}/{SERIES_TOTAL}
              </span>
            </div>
            <p className="mt-2 text-xs text-[#5B6270]">
              One-tenth of one percent complete
            </p>
          </div>
        </div>

        {/* Full-Scale Progress Bar (000-999) */}
        <div className="mt-12">
          <div className="flex items-end justify-between gap-4 mb-3">
            <div className="flex flex-col">
              <span className="font-mono-tabular text-xs font-medium text-[#0080FF]">
                BUGAPP-000 · Slot 1 of 1000
              </span>
              <span
                className="mt-1 ml-1 inline-block h-2.5 w-px bg-[#0080FF]"
                aria-hidden="true"
              />
            </div>
            <span className="font-mono-tabular text-xs text-[#5B6270] pb-1">
              Target: {SERIES_TOTAL} releases ({SERIES_RANGE})
            </span>
          </div>

          <div
            role="progressbar"
            aria-label="BUGAPP release progress toward 1000"
            aria-valuemin={0}
            aria-valuemax={SERIES_TOTAL}
            aria-valuenow={RELEASED_COUNT}
            aria-valuetext={`${RELEASED_COUNT} of ${SERIES_TOTAL} (${COMPLETION_PERCENT.toFixed(1)}%), numbered ${SERIES_RANGE}`}
            className="relative h-7 w-full overflow-hidden rounded-sm border border-[#D8DCE3] bg-[#F3F4F6]"
          >
            {/* Subtle 10% century guide lines */}
            {Array.from({ length: 9 }, (_, i) => (
              <span
                key={i}
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 w-px bg-[#E1E4E8]"
                style={{ left: `${(i + 1) * 10}%` }}
              />
            ))}

            {/* Exact 0.1% fill rendered in #0080FF (min 4px strictly for visibility at 1x zoom) */}
            <div
              className="absolute inset-y-0 left-0 bg-[#0080FF]"
              style={{ width: `${COMPLETION_PERCENT}%`, minWidth: '4px' }}
            />
          </div>

          {/* Scale axis labels */}
          <div className="mt-2.5 flex items-center justify-between font-mono-tabular text-[11px] text-[#5B6270]">
            {MAJOR_TICKS.map((tick) => (
              <span
                key={tick}
                className={
                  tick === 0
                    ? 'text-[#0B0D10] font-medium'
                    : tick % 200 === 0 || tick === 999
                      ? ''
                      : 'hidden sm:inline'
                }
              >
                {formatBugNumber(tick)}
              </span>
            ))}
          </div>
          <p className="mt-3 text-xs text-[#5B6270]">
            Bar shown at true scale ({COMPLETION_PERCENT.toFixed(1)}%). A 4px minimum marker is used at index{' '}
            <span className="font-mono-tabular text-[#0B0D10]">000</span> so the first release stays visible on standard screens.
          </p>
        </div>

        {/* Magnified First Decade Strip (000-009) */}
        <div className="mt-14">
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
            <h3 className="text-sm font-semibold text-[#0B0D10]">
              Magnified view: First ten slots (000-009)
            </h3>
            <span className="text-xs text-[#5B6270]">
              Select any slot to inspect it in the catalog
            </span>
          </div>

          <div className="grid grid-cols-5 gap-2 sm:grid-cols-10">
            {FIRST_TEN.map((index) => {
              const isReleased = index === 0;
              return (
                <button
                  key={index}
                  type="button"
                  onClick={() => onSelectSlot(index)}
                  className={`group flex flex-col items-center justify-between rounded-sm border px-2 py-3.5 text-center transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0080FF] ${
                    isReleased
                      ? 'border-[#0080FF] bg-[#0080FF] text-white hover:bg-[#0070E0]'
                      : 'border-[#E5E7EB] bg-[#FAFAFB] text-[#5B6270] hover:border-[#0B0D10]/30 hover:bg-white hover:text-[#0B0D10]'
                  }`}
                  aria-label={`${formatBugId(index)}, ${isReleased ? 'Released' : 'Unreleased'}`}
                >
                  <span className="font-mono-tabular text-sm font-medium">
                    {formatBugNumber(index)}
                  </span>
                  <span
                    className={`mt-1.5 text-[11px] ${
                      isReleased ? 'text-white/95 font-medium' : 'text-[#6B7280]'
                    }`}
                  >
                    {isReleased ? 'Released' : 'Open'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
