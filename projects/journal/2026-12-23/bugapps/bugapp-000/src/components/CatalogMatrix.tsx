import { FormEvent, useEffect, useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  BUG_BALL_HEX,
  EXACT_MOTTO,
  SERIES_RANGE,
  SERIES_TOTAL,
  formatBugId,
  formatBugNumber,
} from '../constants';
import { BugBallSpecimen } from './BugBall';

interface CatalogMatrixProps {
  selectedSlot: number;
  onSelectSlot: (slotIndex: number) => void;
}

type ViewMode = 'century' | 'all';

const CENTURIES = Array.from({ length: 10 }, (_, idx) => ({
  index: idx,
  start: idx * 100,
  end: idx * 100 + 99,
  label: `${formatBugNumber(idx * 100)}-${formatBugNumber(idx * 100 + 99)}`,
}));

export function CatalogMatrix({ selectedSlot, onSelectSlot }: CatalogMatrixProps) {
  const [viewMode, setViewMode] = useState<ViewMode>('century');
  const [activeCentury, setActiveCentury] = useState<number>(Math.floor(selectedSlot / 100));
  const [jumpValue, setJumpValue] = useState<string>('');
  const [jumpError, setJumpError] = useState<string>('');

  useEffect(() => {
    setActiveCentury(Math.floor(selectedSlot / 100));
  }, [selectedSlot]);

  const centuryIndex = Math.floor(selectedSlot / 100);
  const displayedCentury = viewMode === 'century' ? activeCentury : centuryIndex;

  const centurySlots = useMemo(() => {
    const start = displayedCentury * 100;
    return Array.from({ length: 100 }, (_, i) => start + i);
  }, [displayedCentury]);

  const allSlots = useMemo(
    () => Array.from({ length: SERIES_TOTAL }, (_, i) => i),
    []
  );

  const handleSelect = (slot: number) => {
    onSelectSlot(slot);
    setActiveCentury(Math.floor(slot / 100));
    setJumpError('');
  };

  const handleJumpSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = jumpValue.trim();
    if (!/^\d{1,3}$/.test(trimmed)) {
      setJumpError('Enter a number from 000 to 999.');
      return;
    }
    const parsed = Number.parseInt(trimmed, 10);
    if (parsed < 0 || parsed > 999) {
      setJumpError('Number must be between 000 and 999.');
      return;
    }
    setJumpError('');
    handleSelect(parsed);
    setJumpValue(formatBugNumber(parsed));
  };

  const isSelectedReleased = selectedSlot === 0;
  const selectedId = formatBugId(selectedSlot);
  const selectedPosition = selectedSlot + 1;

  return (
    <section
      id="catalog"
      className="border-t border-[#E5E7EB] bg-[#FAFAFB] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#5B6270]">
              Numbering catalog · {SERIES_RANGE}
            </p>
            <h2
              className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0B0D10]"
              style={{ textWrap: 'balance' }}
            >
              One thousand numbered slots
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* View Mode Segmented Control */}
            <div
              className="inline-flex items-center rounded-sm border border-[#E5E7EB] bg-white p-1"
              role="tablist"
              aria-label="Catalog display mode"
            >
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'century'}
                onClick={() => setViewMode('century')}
                className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#0080FF] ${
                  viewMode === 'century'
                    ? 'bg-[#0B0D10] text-white'
                    : 'text-[#4B5563] hover:text-[#0B0D10]'
                }`}
              >
                100-slot view
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'all'}
                onClick={() => setViewMode('all')}
                className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#0080FF] ${
                  viewMode === 'all'
                    ? 'bg-[#0B0D10] text-white'
                    : 'text-[#4B5563] hover:text-[#0B0D10]'
                }`}
              >
                All 1000 map
              </button>
            </div>

            {/* Jump to number form */}
            <form
              onSubmit={handleJumpSubmit}
              className="flex items-center gap-1.5"
              noValidate
            >
              <label htmlFor="bug-jump-input" className="sr-only">
                Jump to BUGAPP number (000 to 999)
              </label>
              <input
                id="bug-jump-input"
                type="text"
                inputMode="numeric"
                maxLength={3}
                placeholder="000-999"
                value={jumpValue}
                onChange={(e) => {
                  setJumpValue(e.target.value);
                  if (jumpError) setJumpError('');
                }}
                className="w-24 rounded-sm border border-[#D8DCE3] bg-white px-2.5 py-2 font-mono-tabular text-xs text-[#0B0D10] placeholder:text-[#8A92A0] focus:border-[#0080FF] focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1 rounded-sm border border-[#0B0D10] bg-[#0B0D10] px-3 py-2 text-xs font-medium text-white hover:bg-[#1F242D] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0080FF]"
              >
                <span>Go</span>
                <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </button>
            </form>
          </div>
        </div>

        {jumpError && (
          <p className="mt-2 text-xs text-[#B91C1C] lg:text-right" role="alert">
            {jumpError}
          </p>
        )}

        {/* Century Selector Tabs */}
        {viewMode === 'century' && (
          <div className="mt-8 overflow-x-auto pb-1">
            <div
              className="inline-flex items-center gap-1 border-b border-[#E5E7EB] min-w-full"
              role="tablist"
              aria-label="Number range blocks"
            >
              {CENTURIES.map((c) => {
                const isActive = displayedCentury === c.index;
                const hasSelected = Math.floor(selectedSlot / 100) === c.index;
                return (
                  <button
                    key={c.index}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCentury(c.index)}
                    className={`relative px-3.5 py-2.5 font-mono-tabular text-xs transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#0080FF] ${
                      isActive
                        ? 'text-[#0B0D10] font-semibold'
                        : hasSelected
                          ? 'text-[#0080FF] font-medium hover:text-[#0B0D10]'
                          : 'text-[#5B6270] hover:text-[#0B0D10]'
                    }`}
                  >
                    {c.label}
                    {isActive && (
                      <span
                        className="absolute inset-x-0 bottom-[-1px] h-[2px] bg-[#0080FF]"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Grid + Inspector Split */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Matrix Column */}
          <div className="lg:col-span-8">
            {viewMode === 'century' ? (
              <div className="rounded-sm border border-[#E5E7EB] bg-white p-4 sm:p-5">
                <div className="mb-4 flex items-center justify-between text-xs text-[#5B6270]">
                  <span className="font-mono-tabular">
                    Showing {CENTURIES[displayedCentury].label}
                  </span>
                  <span>
                    {displayedCentury === 0 ? '1 released · 99 open' : '0 released · 100 open'}
                  </span>
                </div>
                <div className="grid grid-cols-5 gap-1.5 sm:grid-cols-10">
                  {centurySlots.map((slot) => {
                    const isReleased = slot === 0;
                    const isSelected = slot === selectedSlot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => handleSelect(slot)}
                        aria-pressed={isSelected}
                        aria-label={`${formatBugId(slot)}, ${isReleased ? 'Released' : 'Unreleased'}`}
                        className={`flex h-10 items-center justify-center rounded-sm border font-mono-tabular text-xs transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#0080FF] ${
                          isReleased
                            ? isSelected
                              ? 'border-[#0B0D10] bg-[#0080FF] text-white font-semibold ring-2 ring-[#0080FF]/30'
                              : 'border-[#0080FF] bg-[#0080FF] text-white font-semibold hover:bg-[#0070E0]'
                            : isSelected
                              ? 'border-[#0B0D10] bg-[#0B0D10] text-white font-semibold'
                              : 'border-[#EAECF0] bg-[#FAFAFB] text-[#5B6270] hover:border-[#9CA3AF] hover:bg-white hover:text-[#0B0D10]'
                        }`}
                      >
                        {formatBugNumber(slot)}
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="rounded-sm border border-[#E5E7EB] bg-white p-4 sm:p-5">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#5B6270]">
                  <span className="font-mono-tabular">
                    Full sequence 000-999 (50 columns × 20 rows)
                  </span>
                  <div className="flex items-center gap-4">
                    <span className="inline-flex items-center gap-1.5">
                      <span
                        className="inline-block h-2.5 w-2.5 rounded-[1px] bg-[#0080FF]"
                        aria-hidden="true"
                      />
                      <span>Released (1)</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span
                        className="inline-block h-2.5 w-2.5 rounded-[1px] border border-[#D1D5DB] bg-[#F3F4F6]"
                        aria-hidden="true"
                      />
                      <span>Open (999)</span>
                    </span>
                  </div>
                </div>

                <div className="overflow-x-auto pb-1">
                  <div
                    className="grid gap-[3px] min-w-[520px]"
                    style={{ gridTemplateColumns: 'repeat(50, minmax(0, 1fr))' }}
                    role="grid"
                    aria-label="All 1000 BUGAPP slots numbered 000 to 999"
                  >
                    {allSlots.map((slot) => {
                      const isReleased = slot === 0;
                      const isSelected = slot === selectedSlot;
                      return (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => handleSelect(slot)}
                          title={`${formatBugId(slot)} — ${isReleased ? 'Released' : 'Unreleased'}`}
                          aria-label={`${formatBugId(slot)}, ${isReleased ? 'Released' : 'Unreleased'}`}
                          className={`aspect-square w-full rounded-[1px] transition-transform duration-100 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0080FF] ${
                            isReleased
                              ? isSelected
                                ? 'bg-[#0080FF] ring-2 ring-[#0B0D10]'
                                : 'bg-[#0080FF] hover:scale-125'
                              : isSelected
                                ? 'bg-[#0B0D10]'
                                : 'bg-[#ECEEF2] hover:bg-[#9CA3AF]'
                          }`}
                        />
                      );
                    })}
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-between font-mono-tabular text-[11px] text-[#5B6270]">
                  <span>000</span>
                  <span>499</span>
                  <span>999</span>
                </div>
              </div>
            )}
          </div>

          {/* Selected Slot Inspector */}
          <aside
            className="lg:col-span-4 rounded-sm border border-[#E5E7EB] bg-white p-6"
            aria-live="polite"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#E5E7EB] pb-5">
              <div>
                <p className="text-xs font-medium text-[#5B6270]">
                  {isSelectedReleased ? 'Released' : 'Unreleased'} · Slot {selectedPosition} of{' '}
                  {SERIES_TOTAL}
                </p>
                <h3 className="mt-1 font-display text-2xl font-semibold tracking-tight text-[#0B0D10] tabular-nums">
                  {selectedId}
                </h3>
              </div>
            </div>

            <div className="flex flex-col items-center justify-center py-7 border-b border-[#E5E7EB] bg-[#FAFAFB] -mx-6 px-6">
              {isSelectedReleased ? (
                <>
                  <BugBallSpecimen size={88} />
                  <p className="mt-4 font-mono-tabular text-xs text-[#5B6270]">
                    Matte Bug Ball · {BUG_BALL_HEX}
                  </p>
                </>
              ) : (
                <>
                  <div
                    className="h-[88px] w-[88px] rounded-full border border-dashed border-[#C5CAD3] bg-white"
                    aria-hidden="true"
                  />
                  <p className="mt-4 font-mono-tabular text-xs text-[#5B6270]">
                    Unassigned slot in {SERIES_RANGE}
                  </p>
                </>
              )}
            </div>

            <dl className="divide-y divide-[#EEF0F3] text-sm">
              <div className="flex items-baseline justify-between gap-4 py-3">
                <dt className="text-[#5B6270]">Identifier</dt>
                <dd className="font-mono-tabular text-[#0B0D10] font-medium">
                  {selectedId}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-3">
                <dt className="text-[#5B6270]">Sequence</dt>
                <dd className="font-mono-tabular text-[#0B0D10]">
                  {selectedPosition} of {SERIES_TOTAL}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-3">
                <dt className="text-[#5B6270]">Status</dt>
                <dd
                  className={
                    isSelectedReleased
                      ? 'font-medium text-[#0080FF]'
                      : 'text-[#5B6270]'
                  }
                >
                  {isSelectedReleased ? 'Released' : 'Not yet released'}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-3">
                <dt className="text-[#5B6270]">Access</dt>
                <dd className="text-[#0B0D10]">Free, no sign-in</dd>
              </div>
            </dl>

            <p className="mt-4 text-xs leading-relaxed text-[#5B6270]">
              {isSelectedReleased
                ? `The first bug in the ${SERIES_RANGE} series. ${EXACT_MOTTO}`
                : `${selectedId} is reserved in the ${SERIES_RANGE} numbering range and has not been released yet.`}
            </p>

            {!isSelectedReleased && (
              <button
                type="button"
                onClick={() => handleSelect(0)}
                className="mt-5 w-full rounded-sm border border-[#E5E7EB] bg-[#FAFAFB] px-4 py-2.5 text-xs font-medium text-[#0B0D10] hover:border-[#0080FF] hover:text-[#0080FF] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0080FF]"
              >
                Return to BUGAPP-000
              </button>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
}
