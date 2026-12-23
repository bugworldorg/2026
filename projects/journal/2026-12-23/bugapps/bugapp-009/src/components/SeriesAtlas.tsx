import { useState, useMemo } from 'react';
import { ArrowLeft } from 'lucide-react';
import { SERIES_NEIGHBORS, formatBugappCode } from '../data/specimenData';

const TOTAL_APPS = 1000;
const CURRENT_INDEX = 9;
const COLS = 50;
const ROWS = 20;

export function SeriesAtlas() {
  const [selectedIndex, setSelectedIndex] = useState<number>(CURRENT_INDEX);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const inspectedIndex = hoveredIndex ?? selectedIndex;
  const inspectedCode = formatBugappCode(inspectedIndex);
  const inspectedRow = Math.floor(inspectedIndex / COLS);
  const inspectedCol = inspectedIndex % COLS;
  const deltaFromNine = inspectedIndex - CURRENT_INDEX;
  const neighborInfo = SERIES_NEIGHBORS[inspectedIndex];

  const firstTwenty = useMemo(
    () => Array.from({ length: 20 }, (_, i) => i),
    []
  );

  return (
    <section
      id="series"
      className="border-b border-[#DDD6C8] bg-[#FFFFFF] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#DDD6C8] pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-wide text-[#5C574E] tabular-nums">
              05 · Series Index (000–999)
            </p>
            <h2 className="mt-2 font-display text-3xl font-medium tracking-tight text-[#191816] sm:text-4xl">
              One slot out of one thousand
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#5C574E]">
              <strong className="font-semibold text-[#191816]">BUGAPP-009</strong> is the tenth release in the complete thousand-app catalog numbered <span className="font-mono text-sm">000</span> through <span className="font-mono text-sm">999</span>. Hover or click any cell below to locate its coordinates.
            </p>
          </div>

          {selectedIndex !== CURRENT_INDEX && (
            <button
              type="button"
              onClick={() => setSelectedIndex(CURRENT_INDEX)}
              className="inline-flex cursor-pointer items-center gap-1.5 self-start whitespace-nowrap shrink-0 rounded-md border border-[#DDD6C8] bg-[#F8F6F1] px-3.5 py-2 text-xs font-medium text-[#191816] transition-colors hover:border-[#0080FF] hover:text-[#0080FF] md:self-auto"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Return to BUGAPP-009</span>
            </button>
          )}
        </div>

        {/* Zoomed Neighbor Strip: 000 - 019 */}
        <div className="mt-8">
          <div className="mb-3 flex items-center justify-between text-xs">
            <span className="font-mono text-[#5C574E]">
              Opening Shelf · BUGAPP-000 to BUGAPP-019
            </span>
            <span className="font-mono text-[#0080FF] tabular-nums">
              Highlighted: 009 (The Ninth Leg)
            </span>
          </div>

          <div className="grid grid-cols-5 gap-1.5 sm:grid-cols-10 lg:grid-cols-20">
            {firstTwenty.map((num) => {
              const isCurrent = num === CURRENT_INDEX;
              const isSelected = num === inspectedIndex;
              return (
                <button
                  key={num}
                  type="button"
                  onClick={() => setSelectedIndex(num)}
                  onMouseEnter={() => setHoveredIndex(num)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  className={`flex cursor-pointer flex-col items-center justify-center rounded border py-2.5 font-mono text-xs tabular-nums transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0080FF] ${
                    isCurrent
                      ? 'border-[#0080FF] bg-[#0080FF] font-semibold text-[#FFFFFF]'
                      : isSelected
                      ? 'border-[#191816] bg-[#191816] text-[#FFFFFF]'
                      : 'border-[#DDD6C8] bg-[#F8F6F1] text-[#5C574E] hover:border-[#0080FF] hover:text-[#191816]'
                  }`}
                >
                  <span>{String(num).padStart(3, '0')}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Full 1,000-slot SVG Matrix (50 columns x 20 rows) */}
        <div className="mt-8 overflow-hidden rounded-lg border border-[#DDD6C8] bg-[#F8F6F1]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DDD6C8] bg-[#FFFFFF] px-5 py-3.5 text-xs">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono tabular-nums">
              <span className={inspectedIndex === CURRENT_INDEX ? 'font-semibold text-[#0080FF]' : 'font-semibold text-[#191816]'}>
                {inspectedCode}
              </span>
              <span className="text-[#BDB4A4]" aria-hidden="true">·</span>
              <span className="text-[#5C574E]">
                {neighborInfo?.title ?? (inspectedIndex < CURRENT_INDEX ? 'Earlier Series Slot' : 'Future Series Slot')}
              </span>
              <span className="text-[#BDB4A4]" aria-hidden="true">·</span>
              <span className="text-[#7A7368]">
                Row {String(inspectedRow).padStart(2, '0')}, Col {String(inspectedCol).padStart(2, '0')}
              </span>
            </div>

            <span className="font-mono text-[#5C574E] tabular-nums">
              {deltaFromNine === 0
                ? 'Active release · #10 of 1,000'
                : deltaFromNine > 0
                ? `+${deltaFromNine} after 009`
                : `${deltaFromNine} before 009`}
            </span>
          </div>

          <div className="overflow-x-auto p-4 sm:p-6">
            <svg
              viewBox={`0 0 ${COLS * 16 + 34} ${ROWS * 14 + 26}`}
              role="img"
              aria-label="Interactive grid of all 1,000 BUGAPP releases from 000 to 999 with slot 009 highlighted in azure #0080FF."
              className="mx-auto min-w-[680px] w-full max-w-[920px] select-none"
            >
              {/* Row labels (000, 050, 100, ..., 950) */}
              {Array.from({ length: ROWS }).map((_, r) => (
                <text
                  key={`row-${r}`}
                  x="26"
                  y={22 + r * 14}
                  textAnchor="end"
                  fontFamily="IBM Plex Mono, monospace"
                  fontSize="7.5"
                  fill="#7A7368"
                >
                  {String(r * COLS).padStart(3, '0')}
                </text>
              ))}

              {/* All 1,000 slots */}
              {Array.from({ length: TOTAL_APPS }).map((_, idx) => {
                const r = Math.floor(idx / COLS);
                const c = idx % COLS;
                const x = 34 + c * 16;
                const y = 14 + r * 14;
                const isCurrent = idx === CURRENT_INDEX;
                const isSelected = idx === inspectedIndex;
                const isMilestone = idx === 0 || idx === 500 || idx === 999 || idx % 100 === 0;

                const fill = isCurrent
                  ? '#0080FF'
                  : isSelected
                  ? '#191816'
                  : idx < CURRENT_INDEX
                  ? '#191816'
                  : isMilestone
                  ? '#C4BBA9'
                  : '#DDD6C8';

                const opacity = isCurrent || isSelected ? 1 : idx < CURRENT_INDEX ? 0.48 : 0.85;

                return (
                  <rect
                    key={idx}
                    x={x}
                    y={y}
                    width={isCurrent ? 12 : 11}
                    height={isCurrent ? 10 : 9}
                    rx="1.5"
                    fill={fill}
                    opacity={opacity}
                    className="cursor-pointer transition-opacity duration-100 hover:opacity-100"
                    onMouseEnter={() => setHoveredIndex(idx)}
                    onMouseLeave={() => setHoveredIndex(null)}
                    onClick={() => setSelectedIndex(idx)}
                  >
                    <title>{formatBugappCode(idx)}</title>
                  </rect>
                );
              })}

              {/* Small callout bracket pointing directly at slot 009 */}
              <g pointerEvents="none">
                <line
                  x1={34 + 9 * 16 + 6}
                  y1={12}
                  x2={34 + 9 * 16 + 6}
                  y2={3}
                  stroke="#0080FF"
                  strokeWidth="1.5"
                />
                <text
                  x={34 + 9 * 16 + 12}
                  y={8}
                  fontFamily="IBM Plex Mono, monospace"
                  fontSize="8"
                  fontWeight="600"
                  fill="#0080FF"
                >
                  BUGAPP-009 (10th of 1,000)
                </text>
              </g>
            </svg>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#DDD6C8] bg-[#FFFFFF] px-5 py-3 text-xs text-[#5C574E]">
            <div className="flex flex-wrap items-center gap-5 font-mono text-[11px]">
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-2.5 w-2.5 rounded-[2px] bg-[#0080FF]" />
                <span>BUGAPP-009 (current)</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-2.5 w-2.5 rounded-[2px] bg-[#191816]/50" />
                <span>Earlier slots (000–008)</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-2.5 w-2.5 rounded-[2px] bg-[#DDD6C8]" />
                <span>Remaining slots (010–999)</span>
              </span>
            </div>
            <span className="font-mono text-[11px] tabular-nums text-[#7A7368]">
              0.9% mark · 990 slots ahead
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
