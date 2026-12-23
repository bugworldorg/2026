import React, { useMemo, useState } from 'react';
import { CURRENT_RELEASE_NUM, SERIES_MILESTONES } from '../data/inventions';

const pad3 = (n: number) => String(n).padStart(3, '0');

export const SeriesIndexMap: React.FC = () => {
  const [selectedCentury, setSelectedCentury] = useState(0); // 0 => 000–099
  const [inspectedNum, setInspectedNum] = useState(CURRENT_RELEASE_NUM);

  const centuryStart = selectedCentury * 100;
  const centuryEnd = centuryStart + 99;

  const centuryNumbers = useMemo(
    () => Array.from({ length: 100 }, (_, i) => centuryStart + i),
    [centuryStart]
  );

  const handleJump = (num: number) => {
    setInspectedNum(num);
    setSelectedCentury(Math.floor(num / 100));
  };

  return (
    <section id="series" className="py-20 border-t border-[#DDD8CE] bg-[#ECE8DF]/45">
      <div className="max-w-[1160px] mx-auto px-6 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-mono text-[#57534E] tracking-wider uppercase mb-2">
              01 · Millennium Archive Index
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1A1917] tracking-tight leading-tight text-balance">
              Release 003 in the 000–999 Series
            </h2>
            <p className="mt-3 text-[#57534E] leading-relaxed">
              BUGAPP-003 occupies the fourth numbered slot in the complete sequence of one thousand
              BUGAPPs (numbered 000 through 999). Select any century band or individual slot below
              to inspect its coordinates in the archive.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-sm font-mono tabular-nums text-[#1A1917] border-t lg:border-t-0 lg:border-l border-[#DDD8CE] pt-4 lg:pt-0 lg:pl-6">
            <div>
              <div className="text-xs text-[#57534E]">Current Slot</div>
              <div className="text-xl font-semibold text-[#005FCC]">003</div>
            </div>
            <span className="text-[#C4BEB2]" aria-hidden="true">/</span>
            <div>
              <div className="text-xs text-[#57534E]">Total Slots</div>
              <div className="text-xl font-semibold">1,000</div>
            </div>
            <span className="text-[#C4BEB2]" aria-hidden="true">/</span>
            <div>
              <div className="text-xs text-[#57534E]">Remaining</div>
              <div className="text-xl font-semibold">996</div>
            </div>
          </div>
        </div>

        {/* Full 1,000-slot SVG horizon map */}
        <div className="bg-[#FFFFFF] border border-[#DDD8CE] p-5 sm:p-6 mb-8">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4 text-xs font-mono text-[#57534E]">
            <span>ALL 1,000 RELEASES (000–999 · 50 COLUMNS × 20 ROWS)</span>
            <span className="tabular-nums text-[#1A1917]">
              Inspecting: <strong className="text-[#005FCC]">BUGAPP-{pad3(inspectedNum)}</strong>
              {inspectedNum === CURRENT_RELEASE_NUM ? ' (You are here)' : ''}
            </span>
          </div>

          <svg
            viewBox="0 0 1000 166"
            className="w-full h-auto block"
            role="img"
            aria-label="Grid showing all 1,000 releases from 000 to 999 with BUGAPP-003 highlighted in #0080FF"
          >
            {Array.from({ length: 1000 }).map((_, n) => {
              const col = n % 50;
              const row = Math.floor(n / 50);
              const x = col * 20 + 2;
              const y = row * 8 + 4;
              const isCurrent = n === CURRENT_RELEASE_NUM;
              const isInspected = n === inspectedNum;
              const inSelectedCentury = n >= centuryStart && n <= centuryEnd;

              let fill = inSelectedCentury ? '#C4BEB2' : '#E7E3DA';
              if (n < CURRENT_RELEASE_NUM) fill = '#8F8A80';
              if (isInspected && !isCurrent) fill = '#1A1917';
              if (isCurrent) fill = '#0080FF';

              return (
                <rect
                  key={n}
                  x={x}
                  y={y}
                  width={isCurrent ? 16 : 15}
                  height={isCurrent ? 6 : 5}
                  rx="0.5"
                  fill={fill}
                  onClick={() => handleJump(n)}
                  className="cursor-pointer transition-opacity hover:opacity-75"
                >
                  <title>{`BUGAPP-${pad3(n)}${isCurrent ? ' — Current Release' : ''}`}</title>
                </rect>
              );
            })}
          </svg>

          {/* Scale labels */}
          <div className="flex items-center justify-between text-[11px] font-mono tabular-nums text-[#57534E] mt-2">
            <span>000</span>
            <span>250</span>
            <span>500</span>
            <span>750</span>
            <span>999</span>
          </div>
        </div>

        {/* Immediate Neighborhood Strip + Century Zoom */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Neighborhood timeline */}
          <div className="lg:col-span-5 bg-[#FFFFFF] border border-[#DDD8CE] p-5 sm:p-6">
            <h3 className="font-serif text-lg font-semibold text-[#1A1917] mb-1">
              Immediate Neighbors
            </h3>
            <p className="text-xs text-[#57534E] mb-4">
              Slot position inside the opening decade (000–009) and milestone coordinates.
            </p>

            <div className="flex items-center gap-1.5 overflow-x-auto pb-2">
              {Array.from({ length: 8 }).map((_, n) => {
                const isCurrent = n === CURRENT_RELEASE_NUM;
                return (
                  <button
                    key={n}
                    type="button"
                    onClick={() => handleJump(n)}
                    className={`px-2.5 py-2 text-xs font-mono tabular-nums border transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#005FCC] focus-visible:outline-offset-2 ${
                      isCurrent
                        ? 'bg-[#0080FF] text-[#FFFFFF] border-[#0080FF] font-semibold'
                        : inspectedNum === n
                        ? 'bg-[#1A1917] text-[#FFFFFF] border-[#1A1917]'
                        : 'bg-[#F6F4EE] text-[#1A1917] border-[#DDD8CE] hover:border-[#1A1917]'
                    }`}
                  >
                    {pad3(n)}
                  </button>
                );
              })}
            </div>

            <div className="mt-5 pt-4 border-t border-[#DDD8CE] space-y-2.5">
              {SERIES_MILESTONES.map((m) => (
                <button
                  key={m.num}
                  type="button"
                  onClick={() => handleJump(m.num)}
                  className="w-full flex items-baseline justify-between gap-4 text-left py-1 border-b border-[#ECE8DF] last:border-b-0 hover:text-[#005FCC] transition-colors cursor-pointer group"
                >
                  <span
                    className={`font-mono text-xs tabular-nums shrink-0 ${
                      m.num === CURRENT_RELEASE_NUM
                        ? 'text-[#005FCC] font-semibold'
                        : 'text-[#1A1917] group-hover:text-[#005FCC]'
                    }`}
                  >
                    {m.label}
                  </span>
                  <span className="text-xs text-[#57534E] text-right">{m.note}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Right: Century band selector + 100-slot detail grid */}
          <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#DDD8CE] p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div>
                <h3 className="font-serif text-lg font-semibold text-[#1A1917]">
                  Band {pad3(centuryStart)}–{pad3(centuryEnd)}
                </h3>
                <p className="text-xs text-[#57534E]">
                  {selectedCentury === 0
                    ? 'Opening century containing BUGAPP-003.'
                    : `Future archival block (${pad3(centuryStart)}–${pad3(centuryEnd)}).`}
                </p>
              </div>
              <span className="font-mono text-xs tabular-nums text-[#57534E]">
                Selected: BUGAPP-{pad3(inspectedNum)}
              </span>
            </div>

            {/* Century tabs */}
            <div className="flex flex-wrap gap-1 mb-4 pb-3 border-b border-[#ECE8DF]">
              {Array.from({ length: 10 }).map((_, c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setSelectedCentury(c)}
                  className={`px-2 py-1 text-[11px] font-mono tabular-nums border transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#005FCC] ${
                    selectedCentury === c
                      ? 'bg-[#1A1917] text-[#FFFFFF] border-[#1A1917]'
                      : 'bg-[#F6F4EE] text-[#57534E] border-[#DDD8CE] hover:border-[#1A1917] hover:text-[#1A1917]'
                  }`}
                >
                  {pad3(c * 100)}
                </button>
              ))}
            </div>

            {/* 100 slots in 20 × 5 grid */}
            <div className="grid grid-cols-10 gap-1">
              {centuryNumbers.map((num) => {
                const isCurrent = num === CURRENT_RELEASE_NUM;
                const isInspected = num === inspectedNum;
                return (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setInspectedNum(num)}
                    className={`py-1.5 text-[10px] sm:text-[11px] font-mono tabular-nums border transition-colors cursor-pointer text-center focus-visible:outline-2 focus-visible:outline-[#005FCC] ${
                      isCurrent
                        ? 'bg-[#0080FF] text-[#FFFFFF] border-[#0080FF] font-semibold'
                        : isInspected
                        ? 'bg-[#1A1917] text-[#FFFFFF] border-[#1A1917]'
                        : num < CURRENT_RELEASE_NUM
                        ? 'bg-[#ECE8DF] text-[#1A1917] border-[#D6D0C4] hover:border-[#1A1917]'
                        : 'bg-[#FBF9F4] text-[#57534E] border-[#ECE8DF] hover:border-[#1A1917] hover:text-[#1A1917]'
                    }`}
                  >
                    {pad3(num)}
                  </button>
                );
              })}
            </div>

            {/* Selection note */}
            <div className="mt-4 pt-3 border-t border-[#ECE8DF] text-xs text-[#57534E] flex flex-wrap items-center justify-between gap-2">
              {inspectedNum === CURRENT_RELEASE_NUM ? (
                <span className="text-[#1A1917]">
                  <strong className="font-mono text-[#005FCC]">BUGAPP-003</strong> is this exact
                  application — The Department of Unnecessary Bug Inventions.
                </span>
              ) : inspectedNum < CURRENT_RELEASE_NUM ? (
                <span>
                  <strong className="font-mono text-[#1A1917]">BUGAPP-{pad3(inspectedNum)}</strong>{' '}
                  precedes BUGAPP-003 in the opening 000–999 catalog.
                </span>
              ) : (
                <span>
                  <strong className="font-mono text-[#1A1917]">BUGAPP-{pad3(inspectedNum)}</strong>{' '}
                  follows BUGAPP-003 by{' '}
                  <span className="font-mono tabular-nums text-[#1A1917]">
                    {inspectedNum - CURRENT_RELEASE_NUM}
                  </span>{' '}
                  {inspectedNum - CURRENT_RELEASE_NUM === 1 ? 'release' : 'releases'}.
                </span>
              )}
              {inspectedNum !== CURRENT_RELEASE_NUM && (
                <button
                  type="button"
                  onClick={() => handleJump(CURRENT_RELEASE_NUM)}
                  className="text-xs font-medium text-[#005FCC] hover:underline cursor-pointer whitespace-nowrap"
                >
                  Return to 003
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
