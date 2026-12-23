import { useMemo, useState } from 'react';
import {
  CURRENT_EDITION_INDEX,
  TOTAL_EDITIONS,
  formatBugAppCode,
  getSeriesItem,
} from '../data/series';
import { DashedSlugMini } from './DashedSlugSvg';

const CENTURIES = Array.from({ length: 10 }, (_, idx) => ({
  id: idx,
  start: idx * 100,
  label: `${formatBugAppCode(idx * 100)}–${formatBugAppCode(idx * 100 + 99)}`,
}));

export function SeriesExplorer() {
  const [century, setCentury] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState(CURRENT_EDITION_INDEX);
  const [jumpInput, setJumpInput] = useState('001');

  const selectedItem = useMemo(() => getSeriesItem(selectedIndex), [selectedIndex]);

  const gridNumbers = useMemo(() => {
    const start = century * 100;
    return Array.from({ length: 100 }, (_, i) => start + i);
  }, [century]);

  const handleJump = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = Number.parseInt(jumpInput.trim(), 10);
    if (!Number.isNaN(parsed)) {
      const clamped = Math.max(0, Math.min(999, parsed));
      setCentury(Math.floor(clamped / 100));
      setSelectedIndex(clamped);
      setJumpInput(formatBugAppCode(clamped));
    }
  };

  const handleFocusCurrent = () => {
    setCentury(0);
    setSelectedIndex(CURRENT_EDITION_INDEX);
    setJumpInput('001');
  };

  return (
    <section
      id="series"
      className="mx-auto max-w-[1200px] px-6 py-16 lg:px-8 lg:py-20 dashed-border-top"
    >
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-medium text-[#58606B]">
            Archive Index · {TOTAL_EDITIONS.toLocaleString()} Editions
          </p>
          <h2 className="mt-2 font-display text-[clamp(1.85rem,3vw,2.5rem)] font-bold tracking-tight text-[#111315]">
            BUGAPP-001 in series 000–999
          </h2>
          <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-[#58606B]">
            Browse all one thousand numbered slots from <span className="font-mono text-[#111315]">000</span> to{' '}
            <span className="font-mono text-[#111315]">999</span>. This release sits right at the
            opening edge: <span className="font-mono font-semibold text-[#0080FF]">BUGAPP-001</span>.
          </p>
        </div>

        {/* Direct number jump form */}
        <form onSubmit={handleJump} className="flex flex-wrap items-center gap-2">
          <label htmlFor="series-jump" className="text-xs font-medium text-[#58606B]">
            Go to slot
          </label>
          <input
            id="series-jump"
            type="text"
            inputMode="numeric"
            maxLength={3}
            value={jumpInput}
            onChange={(e) => setJumpInput(e.target.value.replace(/[^0-9]/g, '').slice(0, 3))}
            placeholder="001"
            className="min-h-[40px] w-20 rounded-lg border border-[#DFE3E8] bg-white px-3 py-1.5 font-mono text-sm text-[#111315] tabular-nums focus:border-[#0080FF] focus:outline-none"
          />
          <button
            type="submit"
            className="min-h-[40px] rounded-lg border border-[#DFE3E8] bg-white px-3.5 py-1.5 text-sm font-medium text-[#111315] transition-colors hover:border-[#111315] cursor-pointer whitespace-nowrap shrink-0"
          >
            Inspect
          </button>
          <button
            type="button"
            onClick={handleFocusCurrent}
            className="min-h-[40px] rounded-lg bg-[#0080FF] px-3.5 py-1.5 text-sm font-medium text-white transition-colors hover:bg-[#006FE0] cursor-pointer whitespace-nowrap shrink-0"
          >
            Find #001
          </button>
        </form>
      </div>

      {/* Century range selector */}
      <div
        role="tablist"
        aria-label="Series hundred blocks"
        className="mt-8 flex items-center gap-1.5 overflow-x-auto pb-2"
      >
        {CENTURIES.map((block) => {
          const active = century === block.id;
          return (
            <button
              key={block.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setCentury(block.id)}
              className={`min-h-[38px] rounded-lg px-3 py-1.5 font-mono text-xs font-medium tabular-nums transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'bg-[#111315] text-white'
                  : 'border border-[#DFE3E8] bg-white text-[#58606B] hover:border-[#111315] hover:text-[#111315]'
              }`}
            >
              {block.label}
            </button>
          );
        })}
      </div>

      {/* Grid + Detail panel */}
      <div className="mt-4 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* 10x10 interactive number matrix */}
        <div className="rounded-2xl border border-[#DFE3E8] bg-white p-4 sm:p-5 lg:col-span-8">
          <div className="grid grid-cols-5 gap-1.5 sm:grid-cols-10">
            {gridNumbers.map((num) => {
              const isCurrentRelease = num === CURRENT_EDITION_INDEX;
              const isSelected = num === selectedIndex;
              const code = formatBugAppCode(num);

              return (
                <button
                  key={num}
                  type="button"
                  onClick={() => {
                    setSelectedIndex(num);
                    setJumpInput(code);
                  }}
                  aria-label={`BUGAPP-${code}${isCurrentRelease ? ' (current release: The dashed slug)' : ''}`}
                  aria-pressed={isSelected}
                  className={`relative flex min-h-[42px] flex-col items-center justify-center rounded-lg font-mono text-xs tabular-nums transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#0080FF] ${
                    isCurrentRelease
                      ? 'bg-[#0080FF] font-semibold text-white ring-2 ring-[#0080FF]/35'
                      : isSelected
                        ? 'bg-[#111315] font-semibold text-white'
                        : 'bg-[#F6F7F9] text-[#464D57] hover:bg-[#E7EBEF] hover:text-[#111315]'
                  }`}
                >
                  <span>{code}</span>
                </button>
              );
            })}
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 pt-3 dashed-border-top text-xs text-[#58606B]">
            <span className="font-mono tabular-nums">
              Showing {formatBugAppCode(century * 100)}–{formatBugAppCode(century * 100 + 99)} of 000–999
            </span>
            <span>Blue tile marks released edition #001</span>
          </div>
        </div>

        {/* Selected Edition Detail Panel */}
        <aside className="flex flex-col justify-between rounded-2xl border border-[#DFE3E8] bg-white p-6 lg:col-span-4">
          <div>
            <div className="flex items-center justify-between gap-3">
              <span className="font-mono text-xs font-medium text-[#58606B] tabular-nums">
                Slot {selectedItem.index + 1} of {TOTAL_EDITIONS.toLocaleString()}
              </span>
              {selectedItem.status === 'released' && (
                <DashedSlugMini className="h-5 w-10 text-[#0080FF]" />
              )}
            </div>

            <h3 className="mt-3 font-mono text-3xl font-bold tracking-tight text-[#111315] tabular-nums">
              {selectedItem.code}
            </h3>

            <p
              className={`mt-2 text-sm font-semibold ${
                selectedItem.status === 'released' ? 'text-[#0080FF]' : 'text-[#464D57]'
              }`}
            >
              {selectedItem.title}
            </p>

            <p className="mt-3 text-sm leading-relaxed text-[#58606B]">
              {selectedItem.authorNote}
            </p>
          </div>

          <div className="mt-6 pt-5 dashed-border-top space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="text-[#58606B]">Series progress</span>
              <span className="font-mono font-medium text-[#111315] tabular-nums">
                {((selectedItem.index / 999) * 100).toFixed(1)}%
              </span>
            </div>
            <div className="h-2 w-full rounded-full bg-[#ECEFF3] overflow-hidden">
              <div
                className="h-full rounded-full bg-[#0080FF] transition-all duration-200"
                style={{
                  width: `${Math.max(0.8, (selectedItem.index / 999) * 100)}%`,
                }}
              />
            </div>

            {selectedItem.status === 'released' ? (
              <a
                href="#playground"
                className="mt-2 inline-flex min-h-[42px] w-full items-center justify-center rounded-lg bg-[#0080FF] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#006FE0]"
              >
                Open BUGAPP-001 Playground
              </a>
            ) : (
              <button
                type="button"
                onClick={handleFocusCurrent}
                className="mt-2 min-h-[42px] w-full rounded-lg border border-[#DFE3E8] bg-white px-4 py-2 text-sm font-medium text-[#111315] transition-colors hover:border-[#0080FF] hover:text-[#0080FF] cursor-pointer"
              >
                Jump back to BUGAPP-001
              </button>
            )}
          </div>
        </aside>
      </div>
    </section>
  );
}
