import { useState } from 'react';
import { SERIES_CODE, SERIES_NUMBER, SERIES_TOTAL } from '../data/antennae';

export function SeriesIndexSection() {
  const [selectedSlot, setSelectedSlot] = useState<number>(SERIES_NUMBER);
  const formatted = (n: number) => String(n).padStart(3, '0');
  const isCurrent = selectedSlot === SERIES_NUMBER;
  const percentThrough = (((selectedSlot + 1) / SERIES_TOTAL) * 100).toFixed(1);

  // Neighbour window around 000–014 so slot 005 is vividly contextualized
  const windowSlots = Array.from({ length: 15 }, (_, i) => i);

  // Compute SVG marker X coordinate on 0..999 scale (width 960, padding 20)
  const scaleWidth = 960;
  const padX = 20;
  const slotToX = (n: number) => padX + (n / 999) * scaleWidth;

  return (
    <section id="series" className="border-b border-[#14181F]/10 bg-[#FFFFFF]">
      <div className="mx-auto max-w-[1200px] px-6 py-16">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-wide text-[#525B68]">
              Archive Scale <span aria-hidden="true">·</span> BUGAPP-000 through BUGAPP-999
            </p>
            <h2
              className="font-display mt-2 text-[clamp(1.75rem,3vw,2.35rem)] font-semibold tracking-tight text-[#14181F]"
              style={{ textWrap: 'balance' }}
            >
              One release in a thousand
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#525B68] sm:text-base">
              {SERIES_CODE} occupies slot <span className="font-mono font-semibold text-[#0080FF]">005</span>{' '}
              in the complete series of 1,000 numbered BUGAPPs (000–999). Five releases precede
              it and 994 slots stretch ahead.
            </p>
          </div>

          <div className="flex items-baseline gap-6 font-mono tabular-nums">
            <div>
              <p className="text-xs text-[#525B68]">Selected</p>
              <p className="text-2xl font-semibold text-[#14181F]">
                BUGAPP-{formatted(selectedSlot)}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#525B68]">Position</p>
              <p className="text-2xl font-semibold text-[#0080FF]">{percentThrough}%</p>
            </div>
          </div>
        </div>

        {/* Full 000–999 Precision SVG Ruler */}
        <div className="mt-10 rounded-lg border border-[#14181F]/12 bg-[#F8F7F4] p-5 sm:p-6">
          <svg
            viewBox="0 0 1000 104"
            className="h-auto w-full"
            role="img"
            aria-label="Scale ruler showing BUGAPP-005 inside the 000 to 999 release series"
          >
            {/* Base track */}
            <line
              x1={padX}
              y1="56"
              x2={padX + scaleWidth}
              y2="56"
              stroke="#14181F"
              strokeOpacity="0.18"
              strokeWidth="2"
            />
            {/* Highlighted progress bar up to 005 */}
            <line
              x1={padX}
              y1="56"
              x2={Math.max(padX + 6, slotToX(SERIES_NUMBER))}
              y2="56"
              stroke="#0080FF"
              strokeWidth="4"
              strokeLinecap="round"
            />

            {/* Major ticks every 100 and minor ticks every 20 */}
            {Array.from({ length: 51 }, (_, i) => {
              const n = Math.min(999, i * 20);
              const x = slotToX(n);
              const isMajor = i % 5 === 0 || i === 50;
              const label = i === 50 ? '999' : formatted(i * 20);
              return (
                <g key={i}>
                  <line
                    x1={x}
                    y1={isMajor ? 42 : 49}
                    x2={x}
                    y2={isMajor ? 70 : 63}
                    stroke="#14181F"
                    strokeOpacity={isMajor ? 0.45 : 0.16}
                    strokeWidth={isMajor ? 1.5 : 1}
                  />
                  {isMajor && (
                    <text
                      x={x}
                      y="88"
                      textAnchor={i === 0 ? 'start' : i === 50 ? 'end' : 'middle'}
                      fontFamily="IBM Plex Mono, monospace"
                      fontSize="11"
                      fill="#525B68"
                    >
                      {label}
                    </text>
                  )}
                </g>
              );
            })}

            {/* Currently selected slot hairline */}
            {!isCurrent && (
              <g>
                <line
                  x1={slotToX(selectedSlot)}
                  y1="26"
                  x2={slotToX(selectedSlot)}
                  y2="72"
                  stroke="#14181F"
                  strokeWidth="1.5"
                  strokeDasharray="3 3"
                />
                <circle cx={slotToX(selectedSlot)} cy="56" r="4" fill="#14181F" />
              </g>
            )}

            {/* Fixed marker for THIS release: BUGAPP-005 */}
            <g>
              <line
                x1={slotToX(SERIES_NUMBER)}
                y1="24"
                x2={slotToX(SERIES_NUMBER)}
                y2="68"
                stroke="#0080FF"
                strokeWidth="2.5"
              />
              <circle cx={slotToX(SERIES_NUMBER)} cy="56" r="6" fill="#0080FF" />
              <text
                x={slotToX(SERIES_NUMBER)}
                y="16"
                textAnchor="start"
                fontFamily="IBM Plex Mono, monospace"
                fontSize="11.5"
                fontWeight="600"
                fill="#0080FF"
              >
                005 (Here)
              </text>
            </g>
          </svg>

          {/* Range scrubber for all 1,000 slots */}
          <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
            <label htmlFor="series-scrub" className="font-mono text-xs whitespace-nowrap text-[#525B68]">
              Inspect slot 000–999
            </label>
            <input
              id="series-scrub"
              type="range"
              min={0}
              max={999}
              step={1}
              value={selectedSlot}
              onChange={(e) => setSelectedSlot(Number(e.target.value))}
              className="ministry-slider flex-1"
            />
            {!isCurrent && (
              <button
                type="button"
                onClick={() => setSelectedSlot(SERIES_NUMBER)}
                className="cursor-pointer whitespace-nowrap text-xs font-semibold text-[#0080FF] underline underline-offset-4 hover:text-[#14181F]"
              >
                Return to 005
              </button>
            )}
          </div>
        </div>

        {/* Opening Sequence Magnifier (000–014) */}
        <div className="mt-6">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#525B68]">
            <span className="font-mono">Opening slots: 000–014</span>
            <span>
              {selectedSlot < SERIES_NUMBER
                ? `BUGAPP-${formatted(selectedSlot)} · Earlier slot in the series`
                : selectedSlot === SERIES_NUMBER
                  ? 'BUGAPP-005 · This release — The Ministry of Silly Antennae'
                  : `BUGAPP-${formatted(selectedSlot)} · Remaining slot in the 000–999 series`}
            </span>
          </div>

          <div className="grid grid-cols-5 gap-2 sm:grid-cols-15">
            {windowSlots.map((slot) => {
              const active = slot === SERIES_NUMBER;
              const inspected = slot === selectedSlot;
              return (
                <button
                  key={slot}
                  type="button"
                  onClick={() => setSelectedSlot(slot)}
                  aria-label={`Inspect series slot BUGAPP-${formatted(slot)}`}
                  className={`flex h-11 cursor-pointer flex-col items-center justify-center rounded-md border font-mono text-xs tabular-nums transition-colors duration-150 ${
                    active
                      ? 'border-[#0080FF] bg-[#0080FF] font-semibold text-white'
                      : inspected
                        ? 'border-[#14181F] bg-[#14181F] text-white'
                        : slot < SERIES_NUMBER
                          ? 'border-[#14181F]/15 bg-[#F1EFEA] text-[#525B68] hover:border-[#14181F]/40 hover:text-[#14181F]'
                          : 'border-[#14181F]/10 bg-white text-[#525B68] hover:border-[#0080FF]/60 hover:text-[#14181F]'
                  }`}
                >
                  {formatted(slot)}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
