import { useMemo, useState } from 'react';
import { ArrowRight, Check, RotateCcw, Search, X } from 'lucide-react';
import { CHUTES, FORMAT_META, getChuteById, getCourierById } from '../data/department';
import type { ChuteId, ParcelStatus, TinyParcel } from '../types/delivery';
import { BugBall } from './BugBall';
import { ParcelGlyph, PostmarkStamp } from './ParcelArtwork';

interface SortingOfficeProps {
  parcels: TinyParcel[];
  selectedParcelId: string | null;
  onSelectParcel: (id: string | null) => void;
  onAdvanceParcel: (id: string) => void;
  onAssignChute: (id: string, chuteId: ChuteId) => void;
  onAutoSortAll: () => void;
  onResetDemo: () => void;
  onRemoveParcel: (id: string) => void;
}

const STATUS_LABEL: Record<ParcelStatus, string> = {
  ready: 'Ready to sort',
  sorted: 'Sorted in chute',
  transit: 'In transit',
  delivered: 'Delivered',
};

const NEXT_ACTION_LABEL: Record<ParcelStatus, string | null> = {
  ready: 'Sort to chute',
  sorted: 'Dispatch',
  transit: 'Mark delivered',
  delivered: null,
};

type FilterTab = 'all' | ParcelStatus;

export function SortingOffice({
  parcels,
  selectedParcelId,
  onSelectParcel,
  onAdvanceParcel,
  onAssignChute,
  onAutoSortAll,
  onResetDemo,
  onRemoveParcel,
}: SortingOfficeProps) {
  const [activeFilter, setActiveFilter] = useState<FilterTab>('all');
  const [activeChuteFilter, setActiveChuteFilter] = useState<ChuteId | 'all'>('all');
  const [query, setQuery] = useState('');

  const filteredParcels = useMemo(() => {
    const q = query.trim().toLowerCase();
    return parcels.filter((p) => {
      if (activeFilter !== 'all' && p.status !== activeFilter) return false;
      if (activeChuteFilter !== 'all' && p.chuteId !== activeChuteFilter) return false;
      if (!q) return true;
      return (
        p.id.toLowerCase().includes(q) ||
        p.item.toLowerCase().includes(q) ||
        p.sender.toLowerCase().includes(q) ||
        p.recipient.toLowerCase().includes(q)
      );
    });
  }, [parcels, activeFilter, activeChuteFilter, query]);

  const readyCount = parcels.filter((p) => p.status === 'ready').length;
  const inspectedParcel = parcels.find((p) => p.id === selectedParcelId) ?? null;

  return (
    <section id="sorting-office" className="py-16 md:py-24 border-t border-[#D8DCE3]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-mono text-[#526073] mb-2">01 · Sorting Office</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#141923]">
              Sort incoming parcels into the four chutes
            </h2>
            <p className="mt-3 text-[15px] text-[#526073] leading-relaxed">
              Every tiny package arrives at the central desk free of charge. Assign a chute, dispatch a smooth matte courier, or inspect the stamped manifest.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onAutoSortAll}
              disabled={readyCount === 0}
              className="px-4 py-2 text-sm font-medium rounded-lg bg-[#005FCC] text-white hover:bg-[#004CA3] disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Auto-sort ready ({readyCount})
            </button>
            <button
              type="button"
              onClick={onResetDemo}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium rounded-lg border border-[#D8DCE3] bg-white text-[#141923] hover:bg-[#ECEFF4] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              Reset
            </button>
          </div>
        </div>

        {/* Four Interactive Chute Bins */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {CHUTES.map((chute) => {
            const count = parcels.filter((p) => p.chuteId === chute.id).length;
            const queued = parcels.filter(
              (p) => p.chuteId === chute.id && (p.status === 'sorted' || p.status === 'transit')
            ).length;
            const selected = activeChuteFilter === chute.id;
            return (
              <button
                key={chute.id}
                type="button"
                onClick={() =>
                  setActiveChuteFilter((prev) => (prev === chute.id ? 'all' : chute.id))
                }
                className={`text-left p-5 rounded-xl border transition-colors cursor-pointer ${
                  selected
                    ? 'bg-white border-[#0080FF] ring-1 ring-[#0080FF]'
                    : 'bg-white border-[#D8DCE3] hover:border-[#94A3B8]'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="font-mono text-xs text-[#526073]">Chute {chute.code}</span>
                  <span className="font-mono text-xs tabular-nums text-[#005FCC] font-medium">
                    {count} {count === 1 ? 'parcel' : 'parcels'}
                  </span>
                </div>
                <p className="font-display text-lg font-semibold text-[#141923]">{chute.name}</p>
                <p className="text-xs text-[#526073] mt-1">{chute.zone} · {queued} active</p>
                {/* Visual SVG parcel slot indicator */}
                <div className="mt-4 flex items-center gap-1.5" aria-hidden="true">
                  {Array.from({ length: Math.min(Math.max(count, 1), 6) }).map((_, idx) => (
                    <span
                      key={idx}
                      className={`h-2.5 flex-1 rounded-[2px] ${
                        idx < count ? 'bg-[#C29B61]' : 'bg-[#ECEFF4]'
                      }`}
                    />
                  ))}
                </div>
              </button>
            );
          })}
        </div>

        {/* Toolbar: Segmented Filter + Search */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-[#D8DCE3]">
          <div
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#ECEFF4] rounded-lg self-start"
            role="tablist"
            aria-label="Filter parcels by stage"
          >
            {(
              [
                ['all', 'All'],
                ['ready', 'Ready'],
                ['sorted', 'Sorted'],
                ['transit', 'In transit'],
                ['delivered', 'Delivered'],
              ] as Array<[FilterTab, string]>
            ).map(([key, label]) => {
              const active = activeFilter === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(key)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white text-[#141923] shadow-xs'
                      : 'text-[#526073] hover:text-[#141923]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72">
            <Search
              className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search ID, item, or station"
              aria-label="Search parcels"
              className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-[#D8DCE3] rounded-lg text-[#141923] placeholder:text-[#64748B] focus:border-[#005FCC] focus:outline-none"
            />
          </div>
        </div>

        {/* Queue + Optional Manifest Inspector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-6 items-start">
          <div className={inspectedParcel ? 'lg:col-span-8' : 'lg:col-span-12'}>
            {filteredParcels.length === 0 ? (
              <div className="bg-white border border-[#D8DCE3] rounded-xl p-10 text-center">
                <div className="flex justify-center mb-3">
                  <BugBall size={36} />
                </div>
                <p className="font-display text-lg font-medium text-[#141923]">
                  No parcels match this view
                </p>
                <p className="text-sm text-[#526073] mt-1">
                  Try clearing your search or switching chute filters to inspect the rest of the desk.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setActiveFilter('all');
                    setActiveChuteFilter('all');
                    setQuery('');
                  }}
                  className="mt-4 px-4 py-2 text-xs font-medium rounded-lg border border-[#D8DCE3] bg-[#F5F6F8] text-[#141923] hover:bg-[#ECEFF4] cursor-pointer"
                >
                  Clear filters
                </button>
              </div>
            ) : (
              <div className="divide-y divide-[#D8DCE3] bg-white border border-[#D8DCE3] rounded-xl overflow-hidden">
                {filteredParcels.map((parcel) => {
                  const chute = getChuteById(parcel.chuteId);
                  const nextLabel = NEXT_ACTION_LABEL[parcel.status];
                  const isSelected = parcel.id === selectedParcelId;
                  return (
                    <div
                      key={parcel.id}
                      className={`p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-4 transition-colors animate-parcel-slide ${
                        isSelected ? 'bg-[#F0F7FF]' : 'hover:bg-[#FAFBFD]'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => onSelectParcel(isSelected ? null : parcel.id)}
                        className="flex items-center gap-4 text-left flex-1 min-w-0 cursor-pointer"
                      >
                        <div className="shrink-0 w-14 h-12 flex items-center justify-center rounded-lg bg-[#F5F6F8] border border-[#E5E9F0]">
                          <ParcelGlyph format={parcel.format} className="w-11 h-9" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#526073]">
                            <span className="font-mono tabular-nums text-[#141923] font-medium">
                              {parcel.id}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{STATUS_LABEL[parcel.status]}</span>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono tabular-nums">{parcel.weightMg} mg</span>
                          </div>
                          <p className="font-medium text-[#141923] truncate mt-0.5">
                            {parcel.item}
                          </p>
                          <p className="text-xs text-[#526073] mt-0.5 truncate">
                            {parcel.sender} to {parcel.recipient} · Chute {chute.code} ({chute.name})
                          </p>
                        </div>
                      </button>

                      <div className="flex items-center gap-2 sm:shrink-0">
                        <label className="sr-only" htmlFor={`chute-${parcel.id}`}>
                          Assign chute for {parcel.id}
                        </label>
                        <select
                          id={`chute-${parcel.id}`}
                          value={parcel.chuteId}
                          onChange={(e) => onAssignChute(parcel.id, e.target.value as ChuteId)}
                          className="text-xs py-2 px-2.5 bg-[#F5F6F8] border border-[#D8DCE3] rounded-lg text-[#141923] cursor-pointer"
                        >
                          {CHUTES.map((c) => (
                            <option key={c.id} value={c.id}>
                              {c.code} · {c.name}
                            </option>
                          ))}
                        </select>

                        {nextLabel ? (
                          <button
                            type="button"
                            onClick={() => onAdvanceParcel(parcel.id)}
                            className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium rounded-lg bg-[#141923] text-white hover:bg-[#005FCC] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            {nextLabel}
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium text-[#005FCC] whitespace-nowrap shrink-0">
                            <Check className="w-3.5 h-3.5" aria-hidden="true" />
                            Done
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Inline Manifest Inspector */}
          {inspectedParcel && (
            <aside className="lg:col-span-4 bg-white border border-[#D8DCE3] rounded-xl p-6">
              <div className="flex items-start justify-between gap-3 pb-4 border-b border-[#D8DCE3]">
                <div>
                  <p className="text-xs font-mono text-[#526073]">Parcel Manifest</p>
                  <h3 className="font-mono text-lg font-semibold text-[#141923] mt-0.5 tabular-nums">
                    {inspectedParcel.id}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectParcel(null)}
                  aria-label="Close manifest"
                  className="p-1.5 rounded-lg text-[#526073] hover:text-[#141923] hover:bg-[#F5F6F8] cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <div className="flex items-center justify-between gap-4 py-5 border-b border-[#ECEFF4]">
                <div className="flex items-center gap-3">
                  <BugBall size={38} withShadow />
                  <div>
                    <p className="text-sm font-medium text-[#141923]">
                      {getCourierById(inspectedParcel.courierId).name}
                    </p>
                    <p className="text-xs text-[#526073]">
                      Assigned courier · Free run
                    </p>
                  </div>
                </div>
                <PostmarkStamp code="006" size={66} />
              </div>

              <dl className="divide-y divide-[#ECEFF4] text-sm">
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#526073]">Contents</dt>
                  <dd className="text-[#141923] font-medium text-right">{inspectedParcel.item}</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#526073]">Format</dt>
                  <dd className="text-[#141923] text-right">
                    {FORMAT_META[inspectedParcel.format].label}
                  </dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#526073]">Dimensions</dt>
                  <dd className="text-[#141923] font-mono text-xs text-right tabular-nums">
                    {FORMAT_META[inspectedParcel.format].dimensions}
                  </dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#526073]">Mass</dt>
                  <dd className="text-[#141923] font-mono tabular-nums text-right">
                    {inspectedParcel.weightMg} mg
                  </dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#526073]">Handling</dt>
                  <dd className="text-[#141923] text-right">
                    {[
                      inspectedParcel.fragile ? 'Fragile' : null,
                      inspectedParcel.keepDry ? 'Keep dry' : null,
                    ]
                      .filter(Boolean)
                      .join(' · ') || 'Standard'}
                  </dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#526073]">Postage</dt>
                  <dd className="text-[#005FCC] font-medium text-right">Bugs are free !!!</dd>
                </div>
              </dl>

              <div className="mt-5 pt-4 border-t border-[#D8DCE3]">
                <p className="text-xs font-mono text-[#526073] mb-3">Routing Log</p>
                <ol className="space-y-2.5">
                  {inspectedParcel.history.map((ev, index) => (
                    <li key={`${ev.stage}-${index}`} className="text-xs leading-relaxed">
                      <span className="font-medium text-[#141923]">{ev.stage}</span>
                      <span className="text-[#64748B]"> · {ev.location}</span>
                      <p className="text-[#526073]">{ev.note}</p>
                    </li>
                  ))}
                </ol>
              </div>

              <button
                type="button"
                onClick={() => onRemoveParcel(inspectedParcel.id)}
                className="mt-6 w-full py-2 text-xs font-medium text-[#526073] border border-[#D8DCE3] rounded-lg hover:text-[#141923] hover:bg-[#F5F6F8] transition-colors cursor-pointer"
              >
                Remove from local desk
              </button>
            </aside>
          )}
        </div>
      </div>
    </section>
  );
}
