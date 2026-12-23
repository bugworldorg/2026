import React, { useState } from 'react';
import { ARCHIVE_NEIGHBORS, SERIES_INFO, formatReleaseCode } from '../data/bandstandData';
import { BugBall } from './BugBall';

const JUMP_MARKS = [0, 1, 2, 100, 250, 500, 750, 999];
const FOLIO_SLOTS = Array.from({ length: 50 }, (_, i) => i);

export const SeriesIndex: React.FC = () => {
  const [selectedNumber, setSelectedNumber] = useState<number>(SERIES_INFO.releaseNumber);
  const selectedCode = formatReleaseCode(selectedNumber);
  const isCurrentRelease = selectedNumber === SERIES_INFO.releaseNumber;

  const progressPercent = (selectedNumber / SERIES_INFO.seriesMax) * 100;

  return (
    <section id="series" className="scroll-mt-24 py-16 sm:py-20 border-t border-[#DDD6C7]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-mono tracking-wider text-[#45544E]">
              Series Catalog · Numbers 000–999 · One Thousand Releases
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#172A24] tracking-tight">
              Place in the BUGAPP Series
            </h2>
            <p className="text-base text-[#45544E] leading-relaxed">
              <strong className="font-semibold text-[#172A24]">BUGAPP-002</strong> occupies the third slot
              (number <span className="font-mono tabular-nums text-[#172A24]">002</span>) out of one thousand
              numbered releases spanning <span className="font-mono tabular-nums text-[#172A24]">000</span> through{' '}
              <span className="font-mono tabular-nums text-[#172A24]">999</span>. Use the scale below to inspect
              its position across the full collection.
            </p>
          </div>

          <div className="flex items-center gap-4 shrink-0 border-t md:border-t-0 pt-4 md:pt-0 border-[#DDD6C7]">
            <BugBall size={30} showShadow={false} ariaLabel="Bug Ball series marker" />
            <div>
              <p className="font-mono text-2xl font-semibold text-[#172A24] tabular-nums leading-none">
                002 / 999
              </p>
              <p className="text-xs text-[#45544E] mt-1">Release 3 of 1,000</p>
            </div>
          </div>
        </div>

        {/* Full 000–999 Horizontal Scale */}
        <div className="bg-[#F0ECE3] border border-[#DDD6C7] rounded-xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="font-mono text-sm font-semibold text-[#172A24] tabular-nums">
                BUGAPP-{selectedCode}
              </p>
              <p className="text-sm text-[#45544E] mt-0.5">
                {isCurrentRelease
                  ? 'Active release — The Beetle Bandstand (you are here).'
                  : `Position ${selectedNumber + 1} of 1,000 in the 000–999 sequence.`}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              {JUMP_MARKS.map((mark) => {
                const active = selectedNumber === mark;
                return (
                  <button
                    key={mark}
                    type="button"
                    onClick={() => setSelectedNumber(mark)}
                    className={`px-2.5 py-1 rounded text-xs font-mono tabular-nums transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0080FF] ${
                      active
                        ? 'bg-[#172A24] text-[#F9F7F2]'
                        : mark === SERIES_INFO.releaseNumber
                          ? 'bg-[#0080FF]/15 text-[#0055B3] font-semibold hover:bg-[#0080FF]/25'
                          : 'bg-[#F9F7F2] text-[#45544E] hover:text-[#172A24]'
                    }`}
                  >
                    {formatReleaseCode(mark)}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive Ruler Track */}
          <div className="space-y-3 pt-2">
            <div className="relative h-6 flex items-center">
              <div className="w-full h-1.5 bg-[#DDD6C7] rounded-full relative overflow-hidden">
                <div
                  className="h-full bg-[#172A24]/35 transition-all duration-150"
                  style={{ width: `${Math.max(progressPercent, 0.4)}%` }}
                />
              </div>
              {/* Fixed BUGAPP-002 marker pin */}
              <button
                type="button"
                onClick={() => setSelectedNumber(SERIES_INFO.releaseNumber)}
                aria-label="Jump to BUGAPP-002"
                title="BUGAPP-002"
                className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0080FF] rounded-full"
                style={{ left: `${(SERIES_INFO.releaseNumber / SERIES_INFO.seriesMax) * 100}%` }}
              >
                <span className="block w-3.5 h-3.5 rounded-full bg-[#0080FF] border-2 border-[#F9F7F2] shadow-sm" />
              </button>
            </div>

            <input
              type="range"
              min={0}
              max={999}
              step={1}
              value={selectedNumber}
              onChange={(e) => setSelectedNumber(Number(e.target.value))}
              aria-label="Browse BUGAPP series numbers from 000 to 999"
              className="bandstand-slider bandstand-slider-blue w-full"
            />

            <div className="flex items-center justify-between text-xs font-mono tabular-nums text-[#45544E]">
              <span>000</span>
              <span>250</span>
              <span>500</span>
              <span>750</span>
              <span>999</span>
            </div>
          </div>

          {/* Opening Neighbor Summary */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t border-[#DDD6C7]">
            {ARCHIVE_NEIGHBORS.map((entry) => {
              const is002 = entry.code === '002';
              return (
                <button
                  key={entry.code}
                  type="button"
                  onClick={() => setSelectedNumber(Number(entry.code))}
                  className={`text-left p-4 rounded-lg transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0080FF] ${
                    is002
                      ? 'bg-[#F9F7F2] border border-[#0080FF]'
                      : 'bg-[#F9F7F2]/70 border border-transparent hover:border-[#DDD6C7]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-sm font-semibold text-[#172A24] tabular-nums">
                      BUGAPP-{entry.code}
                    </span>
                    {is002 && (
                      <span
                        aria-hidden="true"
                        className="w-2.5 h-2.5 rounded-full bg-[#0080FF] shrink-0"
                      />
                    )}
                  </div>
                  <p className={`text-xs font-medium mt-1 ${is002 ? 'text-[#0055B3]' : 'text-[#45544E]'}`}>
                    {entry.status}
                  </p>
                  <p className="text-xs text-[#45544E] mt-1.5 leading-relaxed">{entry.note}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Opening Folio Grid (000–049) */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-serif text-xl font-medium text-[#172A24]">
              Opening Folio (000–049)
            </h3>
            <p className="text-xs text-[#45544E] font-mono tabular-nums">
              Showing first 50 of 1,000 numbered slots · Slot 002 highlighted
            </p>
          </div>

          <div className="grid grid-cols-5 sm:grid-cols-10 gap-1.5">
            {FOLIO_SLOTS.map((slot) => {
              const code = formatReleaseCode(slot);
              const is002 = slot === 2;
              const isSelected = slot === selectedNumber;
              return (
                <button
                  key={slot}
                  type="button"
                  onClick={() => setSelectedNumber(slot)}
                  aria-label={is002 ? 'BUGAPP-002, The Beetle Bandstand, current release' : `BUGAPP-${code}`}
                  className={`relative h-10 rounded-md font-mono text-xs tabular-nums flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0080FF] ${
                    is002
                      ? 'bg-[#0080FF] text-[#04100D] font-bold shadow-sm'
                      : isSelected
                        ? 'bg-[#172A24] text-[#F9F7F2] font-medium'
                        : 'bg-[#F0ECE3] text-[#45544E] hover:bg-[#E5E0D5] hover:text-[#172A24]'
                  }`}
                >
                  {code}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
