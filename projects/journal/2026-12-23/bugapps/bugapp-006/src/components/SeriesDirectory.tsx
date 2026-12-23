import { useMemo, useState } from 'react';
import { BugBall } from './BugBall';

type ViewMode = 'all' | 'century' | 'closeup';

const TOTAL_SERIES = 1000;
const CURRENT_INDEX = 6;

function formatSlot(n: number) {
  return String(n).padStart(3, '0');
}

export function SeriesDirectory() {
  const [viewMode, setViewMode] = useState<ViewMode>('all');
  const [selectedSlot, setSelectedSlot] = useState<number>(CURRENT_INDEX);
  const [jumpValue, setJumpValue] = useState('006');

  const visibleSlots = useMemo(() => {
    if (viewMode === 'closeup') {
      return Array.from({ length: 20 }, (_, i) => i);
    }
    if (viewMode === 'century') {
      return Array.from({ length: 100 }, (_, i) => i);
    }
    return Array.from({ length: TOTAL_SERIES }, (_, i) => i);
  }, [viewMode]);

  const neighborhood = Array.from({ length: 16 }, (_, i) => i);
  const isCurrent = selectedSlot === CURRENT_INDEX;

  function handleJump(raw: string) {
    setJumpValue(raw);
    const digits = raw.replace(/\D/g, '').slice(0, 3);
    if (digits.length === 0) return;
    const parsed = Number(digits);
    if (parsed >= 0 && parsed <= 999) {
      setSelectedSlot(parsed);
    }
  }

  return (
    <section id="series" className="py-16 md:py-24 border-t border-[#D8DCE3] bg-white">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-mono text-[#526073] mb-2">04 · The 1,000-Release Series</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#141923]">
              BUGAPP-006 inside the 000–999 catalog
            </h2>
            <p className="mt-3 text-[15px] text-[#526073] leading-relaxed">
              This app is entry <span className="font-mono text-[#141923] font-medium">006</span> (the seventh numbered release) in the series of one thousand BUGAPPs numbered{' '}
              <span className="font-mono text-[#141923]">000</span> through{' '}
              <span className="font-mono text-[#141923]">999</span>.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <label htmlFor="slot-jump" className="text-xs text-[#526073] whitespace-nowrap">
              Inspect slot
            </label>
            <input
              id="slot-jump"
              type="text"
              inputMode="numeric"
              value={jumpValue}
              onChange={(e) => handleJump(e.target.value)}
              placeholder="000–999"
              maxLength={3}
              className="w-24 px-3 py-2 text-xs font-mono tabular-nums bg-[#F5F6F8] border border-[#D8DCE3] rounded-lg text-[#141923] focus:bg-white focus:border-[#005FCC] focus:outline-none"
            />
            <button
              type="button"
              onClick={() => {
                setSelectedSlot(CURRENT_INDEX);
                setJumpValue('006');
              }}
              className="px-3 py-2 text-xs font-medium rounded-lg border border-[#D8DCE3] bg-[#F5F6F8] text-[#141923] hover:bg-[#ECEFF4] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Back to 006
            </button>
          </div>
        </div>

        {/* Immediate Close-up Strip: 000–015 */}
        <div className="mb-8 p-5 rounded-xl bg-[#F5F6F8] border border-[#D8DCE3]">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <p className="text-xs font-mono text-[#526073]">
              Opening neighborhood · 000 to 015
            </p>
            <p className="text-xs text-[#526073] tabular-nums">
              Position 7 of 1,000 · 0.6% along index
            </p>
          </div>

          <div className="grid grid-cols-4 sm:grid-cols-8 lg:grid-cols-16 gap-2">
            {neighborhood.map((slot) => {
              const current = slot === CURRENT_INDEX;
              const selected = slot === selectedSlot;
              return (
                <button
                  key={slot}
                  type="button"
                  onClick={() => {
                    setSelectedSlot(slot);
                    setJumpValue(formatSlot(slot));
                  }}
                  aria-label={current ? 'BUGAPP-006 (this app)' : `Series slot ${formatSlot(slot)}`}
                  className={`py-2.5 rounded-lg font-mono text-xs tabular-nums border transition-colors cursor-pointer ${
                    current
                      ? 'bg-[#0080FF] text-white border-[#005FCC] font-semibold'
                      : selected
                      ? 'bg-white text-[#141923] border-[#0080FF] ring-1 ring-[#0080FF]'
                      : 'bg-white text-[#526073] border-[#D8DCE3] hover:border-[#94A3B8] hover:text-[#141923]'
                  }`}
                >
                  {formatSlot(slot)}
                </button>
              );
            })}
          </div>
        </div>

        {/* Full 1,000-slot Catalog Matrix + Slot Inspector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-9 p-5 rounded-xl bg-[#F5F6F8] border border-[#D8DCE3]">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div
                className="inline-flex items-center gap-1 p-1 bg-[#ECEFF4] rounded-lg"
                role="tablist"
                aria-label="Series zoom range"
              >
                {(
                  [
                    ['all', 'All 000–999 (1,000)'],
                    ['century', '000–099'],
                    ['closeup', '000–019'],
                  ] as Array<[ViewMode, string]>
                ).map(([mode, label]) => (
                  <button
                    key={mode}
                    type="button"
                    role="tab"
                    aria-selected={viewMode === mode}
                    onClick={() => setViewMode(mode)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      viewMode === mode
                        ? 'bg-white text-[#141923] shadow-xs'
                        : 'text-[#526073] hover:text-[#141923]'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <p className="text-xs text-[#526073]">
                Blue square marks <span className="font-mono text-[#141923] font-medium">BUGAPP-006</span>
              </p>
            </div>

            {viewMode === 'all' ? (
              <div className="overflow-x-auto">
                <svg
                  viewBox="0 0 800 500"
                  className="w-full h-auto min-w-[520px]"
                  role="img"
                  aria-label="Grid of all 1,000 BUGAPP series slots numbered 000 through 999 with slot 006 highlighted in #0080FF"
                >
                  {visibleSlots.map((slot) => {
                    const col = slot % 40;
                    const row = Math.floor(slot / 40);
                    const x = col * 20 + 2;
                    const y = row * 20 + 2;
                    const current = slot === CURRENT_INDEX;
                    const selected = slot === selectedSlot;
                    return (
                      <rect
                        key={slot}
                        x={x}
                        y={y}
                        width="16"
                        height="16"
                        rx="2"
                        fill={current ? '#0080FF' : selected ? '#141923' : '#FFFFFF'}
                        stroke={current ? '#005FCC' : selected ? '#141923' : '#D8DCE3'}
                        strokeWidth={current ? 1.5 : 0.8}
                        className="cursor-pointer transition-colors"
                        onClick={() => {
                          setSelectedSlot(slot);
                          setJumpValue(formatSlot(slot));
                        }}
                      >
                        <title>
                          {`BUGAPP-${formatSlot(slot)}${current ? ' — Department of Tiny Deliveries (Current)' : ''}`}
                        </title>
                      </rect>
                    );
                  })}
                </svg>
              </div>
            ) : (
              <div
                className={`grid gap-2 ${
                  viewMode === 'century'
                    ? 'grid-cols-5 sm:grid-cols-10'
                    : 'grid-cols-4 sm:grid-cols-5'
                }`}
              >
                {visibleSlots.map((slot) => {
                  const current = slot === CURRENT_INDEX;
                  const selected = slot === selectedSlot;
                  return (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => {
                        setSelectedSlot(slot);
                        setJumpValue(formatSlot(slot));
                      }}
                      className={`py-2.5 px-2 rounded-lg font-mono text-xs tabular-nums border transition-colors cursor-pointer ${
                        current
                          ? 'bg-[#0080FF] text-white border-[#005FCC] font-semibold'
                          : selected
                          ? 'bg-[#141923] text-white border-[#141923]'
                          : 'bg-white text-[#526073] border-[#D8DCE3] hover:border-[#94A3B8] hover:text-[#141923]'
                      }`}
                    >
                      {formatSlot(slot)}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Slot Details Card */}
          <aside className="lg:col-span-3 p-6 rounded-xl bg-white border border-[#D8DCE3]">
            <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#ECEFF4]">
              <div>
                <p className="text-xs font-mono text-[#526073]">Selected Slot</p>
                <h3 className="font-mono text-2xl font-semibold text-[#141923] tabular-nums mt-0.5">
                  BUGAPP-{formatSlot(selectedSlot)}
                </h3>
              </div>
              {isCurrent && <BugBall size={30} />}
            </div>

            <dl className="divide-y divide-[#ECEFF4] text-sm mt-2">
              <div className="py-2.5 flex justify-between gap-3">
                <dt className="text-[#526073]">Ordinal</dt>
                <dd className="font-mono tabular-nums text-[#141923]">
                  {selectedSlot + 1} of 1,000
                </dd>
              </div>
              <div className="py-2.5 flex justify-between gap-3">
                <dt className="text-[#526073]">Century</dt>
                <dd className="font-mono tabular-nums text-[#141923]">
                  {formatSlot(Math.floor(selectedSlot / 100) * 100)}–
                  {formatSlot(Math.floor(selectedSlot / 100) * 100 + 99)}
                </dd>
              </div>
              <div className="py-2.5 flex justify-between gap-3">
                <dt className="text-[#526073]">Before / After</dt>
                <dd className="font-mono tabular-nums text-[#141923]">
                  {selectedSlot > 0 ? formatSlot(selectedSlot - 1) : '—'} /{' '}
                  {selectedSlot < 999 ? formatSlot(selectedSlot + 1) : '—'}
                </dd>
              </div>
              <div className="py-2.5 flex justify-between gap-3">
                <dt className="text-[#526073]">Entry</dt>
                <dd className={`font-medium text-right ${isCurrent ? 'text-[#005FCC]' : 'text-[#526073]'}`}>
                  {isCurrent ? 'This release' : 'Series number'}
                </dd>
              </div>
            </dl>

            <p className="mt-4 pt-4 border-t border-[#ECEFF4] text-xs text-[#526073] leading-relaxed">
              {isCurrent
                ? 'Department of Tiny Deliveries — parcels, sorting chutes, routes, and smooth matte blue couriers. Bugs are free !!!'
                : `Numbered slot ${formatSlot(selectedSlot)} in the 000–999 BUGAPP collection. You are currently viewing BUGAPP-006.`}
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
