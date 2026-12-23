import { useState } from 'react';
import { BugBall } from './RacerGraphic';

function padSeries(n: number): string {
  return String(Math.max(0, Math.min(999, n))).padStart(3, '0');
}

export function SeriesIndex() {
  const [inspectedNumber, setInspectedNumber] = useState<number>(8);
  const [selectedCentury, setSelectedCentury] = useState<number>(0);

  const centuryStart = selectedCentury * 100;
  const centuryEnd = centuryStart + 99;
  const isCurrentRelease = inspectedNumber === 8;

  const handleJump = (value: string) => {
    const parsed = Number.parseInt(value, 10);
    if (!Number.isNaN(parsed)) {
      const clamped = Math.max(0, Math.min(999, parsed));
      setInspectedNumber(clamped);
      setSelectedCentury(Math.floor(clamped / 100));
    }
  };

  return (
    <section id="series" className="border-t border-[#D6DBD3] bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        {/* Heading row */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#525D57]">
              BUGAPP Collection · Series 000–999 · 1,000 Releases
            </p>
            <h2
              className="font-display mt-1 text-3xl font-bold tracking-tight text-[#141A17] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Release 008 in the 1,000-App Series
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#525D57] sm:text-base">
              BUGAPP-008 is the 9th entry in the numbered series running from{' '}
              <span className="font-mono-num font-medium text-[#141A17]">000</span> through{' '}
              <span className="font-mono-num font-medium text-[#141A17]">999</span>. Every app in
              the sequence is independent, playful, and open to play —{' '}
              <strong className="font-semibold text-[#141A17]">Bugs are free !!!</strong>
            </p>
          </div>

          {/* Interactive jump-to-slot control */}
          <div className="flex items-center gap-3">
            <label htmlFor="series-jump" className="text-xs font-medium text-[#525D57]">
              Inspect slot
            </label>
            <input
              id="series-jump"
              type="number"
              min={0}
              max={999}
              value={inspectedNumber}
              onChange={(e) => handleJump(e.target.value)}
              className="font-mono-num w-24 rounded-lg border border-[#CBD2C7] bg-[#F8F9F7] px-3 py-2 text-sm font-semibold text-[#141A17]"
            />
            <button
              type="button"
              onClick={() => handleJump('8')}
              className="whitespace-nowrap shrink-0 rounded-lg border border-[#141A17] bg-[#141A17] px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-[#0080FF] hover:border-[#0080FF]"
            >
              Go to 008
            </button>
          </div>
        </div>

        {/* Highlighted position summary bar */}
        <div className="mt-8 grid gap-4 border-y border-[#E5E9E2] py-5 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="text-xs text-[#525D57]">Active release</div>
            <div className="font-mono-num mt-1 text-2xl font-bold text-[#0080FF]">BUGAPP-008</div>
          </div>
          <div>
            <div className="text-xs text-[#525D57]">Ordinal position</div>
            <div className="font-mono-num mt-1 text-2xl font-bold text-[#141A17]">9 / 1,000</div>
          </div>
          <div>
            <div className="text-xs text-[#525D57]">Series range</div>
            <div className="font-mono-num mt-1 text-2xl font-bold text-[#141A17]">000 – 999</div>
          </div>
          <div>
            <div className="text-xs text-[#525D57]">Direct neighbors</div>
            <div className="font-mono-num mt-1 flex items-center gap-2 text-lg font-semibold text-[#141A17]">
              <button
                type="button"
                onClick={() => handleJump('7')}
                className="hover:text-[#0080FF] underline-offset-4 hover:underline"
              >
                007
              </button>
              <span className="text-[#9AA39C]" aria-hidden="true">/</span>
              <span className="text-[#0080FF]">008</span>
              <span className="text-[#9AA39C]" aria-hidden="true">/</span>
              <button
                type="button"
                onClick={() => handleJump('9')}
                className="hover:text-[#0080FF] underline-offset-4 hover:underline"
              >
                009
              </button>
            </div>
          </div>
        </div>

        {/* Complete 000–999 scale bar (10 century blocks) */}
        <div className="mt-8">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-[#141A17]">
              Full Series Overview (000–999)
            </h3>
            <span className="font-mono-num text-xs text-[#525D57]">
              Viewing block {padSeries(centuryStart)}–{padSeries(centuryEnd)}
            </span>
          </div>

          <div className="grid grid-cols-5 gap-2 sm:grid-cols-10">
            {Array.from({ length: 10 }).map((_, c) => {
              const start = c * 100;
              const end = start + 99;
              const has008 = c === 0;
              const active = selectedCentury === c;
              return (
                <button
                  key={c}
                  type="button"
                  onClick={() => setSelectedCentury(c)}
                  className={`relative rounded-lg border px-2 py-3 text-left transition-colors ${
                    active
                      ? 'border-[#141A17] bg-[#141A17] text-white'
                      : 'border-[#D6DBD3] bg-[#F8F9F7] text-[#141A17] hover:border-[#0080FF]'
                  }`}
                >
                  <div className="font-mono-num text-xs font-semibold">
                    {padSeries(start)}
                  </div>
                  <div
                    className={`font-mono-num text-[11px] ${
                      active ? 'text-[#C6CFC9]' : 'text-[#525D57]'
                    }`}
                  >
                    –{padSeries(end)}
                  </div>
                  {/* Tiny SVG position tick showing where 008 lives inside block 000-099 */}
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-black/10">
                    {has008 && (
                      <div
                        className="h-full w-[12%] rounded-full bg-[#0080FF]"
                        style={{ marginLeft: '6%' }}
                      />
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* 100-slot detail matrix + selected slot inspector */}
        <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-stretch">
          <div className="rounded-xl border border-[#D6DBD3] bg-[#F8F9F7] p-4">
            <div className="mb-3 flex items-center justify-between text-xs text-[#525D57]">
              <span className="font-medium text-[#141A17]">
                Century Block {padSeries(centuryStart)}–{padSeries(centuryEnd)}
              </span>
              <span className="font-mono-num">100 slots</span>
            </div>
            <div className="grid grid-cols-10 gap-1 sm:gap-1.5">
              {Array.from({ length: 100 }).map((_, offset) => {
                const num = centuryStart + offset;
                const isEight = num === 8;
                const isInspected = num === inspectedNumber;
                return (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setInspectedNumber(num)}
                    aria-label={`BUGAPP-${padSeries(num)}${isEight ? ' (This app: The Infinity Grand Prix)' : ''}`}
                    className={`font-mono-num flex h-8 items-center justify-center rounded text-[11px] font-medium transition-colors sm:h-9 ${
                      isEight
                        ? 'bg-[#0080FF] font-bold text-white ring-2 ring-[#0080FF]/35'
                        : isInspected
                          ? 'bg-[#141A17] text-white'
                          : num < 8
                            ? 'bg-white text-[#141A17] border border-[#D6DBD3] hover:border-[#0080FF]'
                            : 'bg-white/75 text-[#66726C] border border-[#E2E6DF] hover:border-[#0080FF] hover:text-[#141A17]'
                    }`}
                  >
                    {padSeries(num)}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Slot inspector panel */}
          <div className="flex flex-col justify-between rounded-xl border border-[#D6DBD3] bg-white p-5">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono-num text-xs font-medium text-[#525D57]">
                  Slot #{inspectedNumber + 1} of 1,000
                </span>
                {isCurrentRelease && (
                  <BugBall size={24} label="BUGAPP-008 Bug Ball" />
                )}
              </div>

              <h3 className="font-display mt-2 text-3xl font-bold tracking-tight text-[#141A17]">
                BUGAPP-{padSeries(inspectedNumber)}
              </h3>

              {isCurrentRelease ? (
                <>
                  <p className="mt-2 text-sm font-semibold text-[#0080FF]">
                    The Infinity Grand Prix
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#525D57]">
                    You are playing this release right now. Endless figure-eight circuit, eight
                    racers, live timing tower, and the smooth matt #0080FF Bug Ball.
                  </p>
                </>
              ) : inspectedNumber < 8 ? (
                <p className="mt-2 text-sm leading-relaxed text-[#525D57]">
                  Earlier release slot in the 000–999 series, numbered{' '}
                  {8 - inspectedNumber} step{8 - inspectedNumber === 1 ? '' : 's'} ahead of
                  BUGAPP-008.
                </p>
              ) : (
                <p className="mt-2 text-sm leading-relaxed text-[#525D57]">
                  Subsequent slot in the 000–999 series, numbered{' '}
                  {inspectedNumber - 8} step{inspectedNumber - 8 === 1 ? '' : 's'} after
                  BUGAPP-008.
                </p>
              )}
            </div>

            <div className="mt-6 border-t border-[#E5E9E2] pt-4 text-xs text-[#525D57]">
              <p className="font-semibold text-[#141A17]">Bugs are free !!!</p>
              <p className="mt-1">
                No accounts · No tracking · No analytics · No payments · Free tier only.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
