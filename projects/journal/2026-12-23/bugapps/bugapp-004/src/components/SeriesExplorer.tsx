import { useState } from 'react';
import {
  NEARBY_SERIES_NOTES,
  SERIES_INDEX,
  SERIES_TOTAL,
  formatBugAppId,
} from '../data/orchestraData';

/**
 * Pure SVG interactive visualization of all 1,000 slots (000–999),
 * clearly locating release BUGAPP-004 inside the full series.
 */
export function SeriesExplorer() {
  const [inspected, setInspected] = useState<number>(SERIES_INDEX);
  const cols = 50;
  const rows = 20; // 50 * 20 = 1,000 exact slots (000–999)
  const cellW = 14;
  const cellH = 11;
  const gap = 3;
  const viewW = cols * (cellW + gap) - gap;
  const viewH = rows * (cellH + gap) - gap;

  const inspectedLabel = formatBugAppId(inspected);
  const inspectedNote =
    NEARBY_SERIES_NOTES[inspected] ??
    (inspected < SERIES_INDEX
      ? 'Earlier slot in the 000–999 series'
      : 'Upcoming slot in the 000–999 series');

  // Show a crisp 9-item neighborhood window around the inspected number
  const windowStart = Math.max(0, Math.min(SERIES_TOTAL - 9, inspected - 4));
  const neighbors = Array.from({ length: 9 }, (_, i) => windowStart + i);

  return (
    <section id="series" className="py-20 lg:py-24 border-t border-[#E0D9CE]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-10">
          <div className="lg:col-span-7">
            <p className="text-xs font-mono text-[#57534E] tracking-wide mb-2">
              04 · Series position
            </p>
            <h2 className="text-3xl sm:text-4xl font-display font-medium tracking-tight text-[#1C1917] mb-3">
              Release 004 of 1,000
            </h2>
            <p className="text-sm sm:text-base text-[#57534E] leading-relaxed max-w-xl">
              <strong className="font-semibold text-[#1C1917]">BUGAPP-004</strong> occupies
              slot <span className="font-mono text-[#1C1917]">004</span> in a numbered series
              of one thousand BUGAPPs spanning{' '}
              <span className="font-mono text-[#1C1917]">BUGAPP-000</span> through{' '}
              <span className="font-mono text-[#1C1917]">BUGAPP-999</span>. Every slot below
              is rendered as a vector cell; slot 004 is highlighted in exact matte{' '}
              <span className="font-mono text-[#1C1917]">#0080FF</span>.
            </p>
          </div>

          <div className="lg:col-span-5 bg-white border border-[#E0D9CE] rounded-xl p-5">
            <div className="flex items-baseline justify-between gap-4 pb-3 border-b border-[#E0D9CE]">
              <span className="text-xs text-[#57534E]">Selected slot</span>
              <button
                type="button"
                onClick={() => setInspected(SERIES_INDEX)}
                className="text-xs font-medium text-[#005BB5] hover:underline cursor-pointer"
              >
                Jump to 004
              </button>
            </div>
            <div className="pt-4 pb-3 flex items-baseline justify-between gap-3">
              <span className="text-2xl font-mono font-semibold text-[#1C1917] tabular-nums">
                {inspectedLabel}
              </span>
              <span className="text-xs font-mono text-[#57534E] tabular-nums">
                #{String(inspected + 1).padStart(4, '0')} / {SERIES_TOTAL}
              </span>
            </div>
            <p className="text-sm text-[#44403C] mb-4">{inspectedNote}</p>
            <label className="block">
              <span className="sr-only">Inspect series number from 000 to 999</span>
              <input
                type="range"
                min={0}
                max={999}
                value={inspected}
                onChange={(e) => setInspected(Number(e.target.value))}
                className="orchestra-slider w-full"
              />
              <div className="flex justify-between mt-2 text-[11px] font-mono text-[#78716C] tabular-nums">
                <span>000</span>
                <span>250</span>
                <span>500</span>
                <span>750</span>
                <span>999</span>
              </div>
            </label>
          </div>
        </div>

        {/* 1,000-slot SVG Grid */}
        <div className="bg-white border border-[#E0D9CE] rounded-xl p-4 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-4 text-xs text-[#57534E]">
            <div className="flex items-center gap-4">
              <span className="inline-flex items-center gap-2">
                <span className="inline-block w-3 h-3 rounded-[2px] bg-[#0080FF]" aria-hidden="true" />
                <span>BUGAPP-004 (this release)</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="inline-block w-3 h-3 rounded-[2px] bg-[#1C1917]" aria-hidden="true" />
                <span>Inspected slot</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="inline-block w-3 h-3 rounded-[2px] bg-[#EAE4D9]" aria-hidden="true" />
                <span>Other slots (000–999)</span>
              </span>
            </div>
            <span className="font-mono tabular-nums">50 × 20 = 1,000 slots</span>
          </div>

          <div className="overflow-x-auto">
            <svg
              viewBox={`0 0 ${viewW} ${viewH}`}
              className="w-full min-w-[640px] h-auto block"
              role="img"
              aria-label="Grid of 1,000 BUGAPP slots numbered 000 to 999 with BUGAPP-004 highlighted in matte #0080FF"
            >
              {Array.from({ length: SERIES_TOTAL }).map((_, idx) => {
                const col = idx % cols;
                const row = Math.floor(idx / cols);
                const x = col * (cellW + gap);
                const y = row * (cellH + gap);
                const isThisRelease = idx === SERIES_INDEX;
                const isInspected = idx === inspected;
                const fill = isThisRelease
                  ? '#0080FF'
                  : isInspected
                    ? '#1C1917'
                    : idx < SERIES_INDEX
                      ? '#CFC7B9'
                      : '#EAE4D9';

                return (
                  <rect
                    key={idx}
                    x={x}
                    y={y}
                    width={cellW}
                    height={cellH}
                    rx={2}
                    fill={fill}
                    className="cursor-pointer transition-opacity hover:opacity-80"
                    onClick={() => setInspected(idx)}
                  >
                    <title>
                      {formatBugAppId(idx)}
                      {isThisRelease ? ' — The Bug Orchestra (current release)' : ''}
                    </title>
                  </rect>
                );
              })}
            </svg>
          </div>

          {/* Neighboring release strip */}
          <div className="mt-6 pt-5 border-t border-[#E0D9CE] grid grid-cols-3 sm:grid-cols-9 gap-2">
            {neighbors.map((num) => {
              const isCurrent = num === SERIES_INDEX;
              const isSel = num === inspected;
              return (
                <button
                  key={num}
                  type="button"
                  onClick={() => setInspected(num)}
                  className={`py-2 px-2 rounded-lg border text-center transition-colors cursor-pointer ${
                    isCurrent
                      ? 'bg-[#0080FF] border-[#0080FF] text-[#0B1220]'
                      : isSel
                        ? 'bg-[#1C1917] border-[#1C1917] text-[#FBF9F5]'
                        : 'bg-[#FBF9F5] border-[#E0D9CE] text-[#57534E] hover:text-[#1C1917] hover:border-[#C7BFB2]'
                  }`}
                >
                  <span className="block text-[11px] font-mono tabular-nums font-semibold">
                    {String(num).padStart(3, '0')}
                  </span>
                  <span className="block text-[10px] truncate mt-0.5">
                    {isCurrent ? 'Orchestra' : num === 0 ? 'Start' : num === 999 ? 'End' : 'Series'}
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
