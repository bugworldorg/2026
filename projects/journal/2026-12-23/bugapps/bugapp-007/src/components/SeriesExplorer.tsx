import React, { useState } from 'react';
import {
  CURRENT_RELEASE,
  SERIES_NEIGHBORS,
  SERIES_TOTAL,
  formatBugappCode,
} from '../data/bugappData';

const CENTURIES = Array.from({ length: 10 }, (_, idx) => ({
  index: idx,
  start: idx * 100,
  end: idx * 100 + 99,
  label: `${String(idx * 100).padStart(3, '0')}–${String(idx * 100 + 99).padStart(3, '0')}`,
}));

export const SeriesExplorer: React.FC = () => {
  const [centuryIndex, setCenturyIndex] = useState<number>(0);
  const [selectedNum, setSelectedNum] = useState<number>(CURRENT_RELEASE);
  const [jumpInput, setJumpInput] = useState<string>('007');
  const [inputError, setInputError] = useState<string | null>(null);

  const rangeStart = centuryIndex * 100;
  const cells = Array.from({ length: 100 }, (_, i) => rangeStart + i);

  const handleSelectNumber = (num: number) => {
    setSelectedNum(num);
    setCenturyIndex(Math.floor(num / 100));
    setJumpInput(String(num).padStart(3, '0'));
    setInputError(null);
  };

  const handleJumpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = jumpInput.trim();
    if (!/^\d{1,3}$/.test(cleaned)) {
      setInputError('Enter a number from 000 to 999.');
      return;
    }
    const parsed = Number.parseInt(cleaned, 10);
    if (Number.isNaN(parsed) || parsed < 0 || parsed > 999) {
      setInputError('Enter a number from 000 to 999.');
      return;
    }
    handleSelectNumber(parsed);
  };

  const isCurrentRelease = selectedNum === CURRENT_RELEASE;

  return (
    <section id="series" className="py-20 md:py-24 border-t border-white/10">
      <div className="max-w-[1160px] mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-mono text-brass mb-2 tabular-nums">
              04. Complete Catalog · BUGAPP-000 through BUGAPP-999
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-ink-100 tracking-tight text-balance">
              Series Placement: 007 of 1,000
            </h2>
            <p className="mt-2.5 text-sm md:text-base text-ink-300 max-w-xl leading-relaxed">
              This app is release <span className="font-mono text-ink-100">BUGAPP-007</span> in the thousand-part sequence numbered <span className="font-mono text-ink-100">000–999</span> — the eighth release overall counting from zero.
            </p>
          </div>

          <form onSubmit={handleJumpSubmit} className="flex flex-wrap items-start gap-2.5" noValidate>
            <div>
              <label htmlFor="series-jump" className="sr-only">
                Jump to release number 000 to 999
              </label>
              <input
                id="series-jump"
                type="text"
                inputMode="numeric"
                maxLength={3}
                value={jumpInput}
                onChange={(e) => {
                  setJumpInput(e.target.value);
                  if (inputError) setInputError(null);
                }}
                placeholder="007"
                className="w-24 px-3 py-2 text-sm font-mono tabular-nums rounded-lg bg-noir-900 border border-white/15 text-ink-100 placeholder:text-ink-400"
              />
              {inputError && (
                <p className="mt-1.5 text-xs text-brass-soft">{inputError}</p>
              )}
            </div>
            <button
              type="submit"
              className="px-4 py-2 text-sm font-medium rounded-lg border border-white/15 text-ink-100 hover:bg-white/5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Locate
            </button>
            <button
              type="button"
              onClick={() => handleSelectNumber(CURRENT_RELEASE)}
              className="px-4 py-2 text-sm font-semibold rounded-lg bg-bugball text-[#07111f] hover:brightness-110 transition whitespace-nowrap shrink-0 cursor-pointer"
            >
              Go to 007
            </button>
          </form>
        </div>

        {/* Neighbor sequence bar */}
        <div className="mb-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {SERIES_NEIGHBORS.map((item) => {
            const is007 = item.num === CURRENT_RELEASE;
            const isSelected = item.num === selectedNum;
            return (
              <button
                key={item.num}
                type="button"
                onClick={() => handleSelectNumber(item.num)}
                className={`p-3.5 rounded-xl border text-left transition-colors cursor-pointer ${
                  is007
                    ? 'bg-bugball text-[#07111f] border-bugball'
                    : isSelected
                      ? 'bg-noir-850 border-brass/70 text-ink-100'
                      : 'bg-noir-900 border-white/10 text-ink-300 hover:border-white/25 hover:text-ink-100'
                }`}
              >
                <p className={`text-xs font-mono font-semibold tabular-nums ${is007 ? 'text-[#07111f]' : 'text-ink-100'}`}>
                  {formatBugappCode(item.num)}
                </p>
                <p className={`mt-1 text-xs truncate ${is007 ? 'text-[#07111f]/85 font-medium' : 'text-ink-400'}`}>
                  {is007 ? 'This Release' : item.label}
                </p>
              </button>
            );
          })}
        </div>

        {/* Century ruler (000–999) */}
        <div className="rounded-2xl bg-noir-900 border border-white/10 p-5 md:p-7">
          <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-1.5 mb-6">
            {CENTURIES.map((century) => {
              const isActive = century.index === centuryIndex;
              const contains007 = century.index === 0;
              return (
                <button
                  key={century.label}
                  type="button"
                  onClick={() => setCenturyIndex(century.index)}
                  className={`px-2 py-2 rounded-md text-xs font-mono tabular-nums transition-colors whitespace-nowrap cursor-pointer border ${
                    isActive
                      ? 'bg-noir-800 border-brass/70 text-ink-100'
                      : 'bg-noir-950/60 border-white/8 text-ink-400 hover:text-ink-100 hover:border-white/20'
                  }`}
                >
                  {century.label}
                  {contains007 ? ' *' : ''}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* 100-slot grid */}
            <div className="lg:col-span-8">
              <div
                className="grid grid-cols-10 gap-1.5"
                role="grid"
                aria-label={`Series slots ${CENTURIES[centuryIndex].label}`}
              >
                {cells.map((num) => {
                  const is007 = num === CURRENT_RELEASE;
                  const isPicked = num === selectedNum;
                  return (
                    <button
                      key={num}
                      type="button"
                      onClick={() => handleSelectNumber(num)}
                      className={`aspect-square rounded text-[11px] font-mono tabular-nums flex items-center justify-center transition-colors cursor-pointer ${
                        is007
                          ? 'bg-bugball text-[#07111f] font-semibold'
                          : isPicked
                            ? 'bg-brass text-[#12100a] font-semibold'
                            : 'bg-noir-950/75 text-ink-400 border border-white/6 hover:border-white/25 hover:text-ink-100'
                      }`}
                      aria-label={`${formatBugappCode(num)}${is007 ? ' — Current release' : ''}`}
                      aria-pressed={isPicked}
                    >
                      {String(num).padStart(3, '0')}
                    </button>
                  );
                })}
              </div>
              <p className="mt-3 text-xs text-ink-400 font-mono">
                * Range 000–099 contains active release BUGAPP-007.
              </p>
            </div>

            {/* Selected slot inspector */}
            <div className="lg:col-span-4 rounded-xl bg-noir-950/80 border border-white/10 p-5">
              <p className="text-xs font-mono text-ink-400">
                {isCurrentRelease ? 'Active Release' : 'Catalog Slot'}
              </p>
              <p className="mt-1.5 font-serif text-3xl font-semibold text-ink-100 tabular-nums">
                {formatBugappCode(selectedNum)}
              </p>
              <p className="mt-1 text-sm text-ink-300">
                {isCurrentRelease
                  ? 'Licence to Crawl — this exact web app.'
                  : `Series position ${selectedNum + 1} of ${SERIES_TOTAL.toLocaleString()}.`}
              </p>

              <dl className="mt-5 pt-4 border-t border-white/10 space-y-3 text-sm">
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-ink-400">Sequence Index</dt>
                  <dd className="font-mono text-ink-100 tabular-nums">
                    {selectedNum + 1} / {SERIES_TOTAL}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-ink-400">Century Block</dt>
                  <dd className="font-mono text-ink-100 tabular-nums">
                    {CENTURIES[centuryIndex].label}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-ink-400">Distance from 007</dt>
                  <dd className="font-mono text-ink-100 tabular-nums">
                    {selectedNum === CURRENT_RELEASE
                      ? '0 slots'
                      : `${selectedNum > CURRENT_RELEASE ? '+' : ''}${selectedNum - CURRENT_RELEASE} slots`}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-ink-400">Price</dt>
                  <dd className="font-mono text-brass-soft">Free</dd>
                </div>
              </dl>

              {isCurrentRelease && (
                <div className="mt-5 pt-4 border-t border-white/10 flex items-center gap-3">
                  <span
                    className="w-6 h-6 rounded-full bg-bugball shrink-0"
                    aria-hidden="true"
                  />
                  <span className="text-xs text-ink-300">
                    Matte #0080FF Bug Ball · Bugs are free !!!
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
