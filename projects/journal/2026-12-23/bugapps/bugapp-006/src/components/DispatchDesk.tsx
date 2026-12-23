import { type FormEvent, useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import {
  CHUTES,
  FORMAT_META,
  QUICK_PARCEL_PRESETS,
  getChuteById,
} from '../data/department';
import type { ChuteId, ParcelFormat, TinyParcel } from '../types/delivery';
import { BugBall } from './BugBall';
import { ParcelGlyph, PostmarkStamp } from './ParcelArtwork';

interface DispatchDeskProps {
  preselectedRecipient?: string;
  onCreateParcel: (input: {
    item: string;
    format: ParcelFormat;
    weightMg: number;
    sender: string;
    recipient: string;
    chuteId: ChuteId;
    fragile: boolean;
    keepDry: boolean;
  }) => TinyParcel;
  onInspectCreated: (id: string) => void;
}

export function DispatchDesk({
  preselectedRecipient,
  onCreateParcel,
  onInspectCreated,
}: DispatchDeskProps) {
  const [item, setItem] = useState('Half a toasted sesame seed');
  const [format, setFormat] = useState<ParcelFormat>('matchbox');
  const [weightMg, setWeightMg] = useState(64);
  const [sender, setSender] = useState('North Bookshelf');
  const [recipient, setRecipient] = useState('Moss Floor Depot');
  const [chuteId, setChuteId] = useState<ChuteId>('moss-floor');
  const [fragile, setFragile] = useState(false);
  const [keepDry, setKeepDry] = useState(true);
  const [error, setError] = useState('');
  const [lastCreated, setLastCreated] = useState<TinyParcel | null>(null);
  const [stampKey, setStampKey] = useState(0);

  useEffect(() => {
    if (preselectedRecipient) {
      setRecipient(preselectedRecipient);
    }
  }, [preselectedRecipient]);

  const chute = getChuteById(chuteId);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const cleanItem = item.trim();
    const cleanSender = sender.trim();
    const cleanRecipient = recipient.trim();

    if (!cleanItem) {
      setError('Please describe what is inside the tiny parcel.');
      return;
    }
    if (!cleanSender || !cleanRecipient) {
      setError('Please enter both a sender and a recipient station.');
      return;
    }

    setError('');
    const created = onCreateParcel({
      item: cleanItem,
      format,
      weightMg,
      sender: cleanSender,
      recipient: cleanRecipient,
      chuteId,
      fragile,
      keepDry,
    });
    setLastCreated(created);
    setStampKey((k) => k + 1);
  }

  return (
    <section id="dispatch" className="py-16 md:py-24 border-t border-[#D8DCE3] bg-white">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-mono text-[#526073] mb-2">02 · Dispatch Desk</p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#141923]">
            Pack and stamp a free tiny parcel
          </h2>
          <p className="mt-3 text-[15px] text-[#526073] leading-relaxed">
            Fill out the shipping slip below to preview a live vector postmark and add your parcel to the local sorting desk. No accounts, no checkout, zero postage.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Form */}
          <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-6" noValidate>
            {/* Quick presets */}
            <div>
              <p className="text-xs font-medium text-[#526073] mb-2">Quick-fill examples</p>
              <div className="flex flex-wrap gap-2">
                {QUICK_PARCEL_PRESETS.map((preset) => (
                  <button
                    key={preset.item}
                    type="button"
                    onClick={() => {
                      setItem(preset.item);
                      setFormat(preset.format);
                      setWeightMg(preset.weightMg);
                      setChuteId(preset.chuteId);
                      setFragile(preset.fragile);
                      setKeepDry(preset.keepDry);
                      setError('');
                    }}
                    className="px-3 py-1.5 text-xs font-medium rounded-lg border border-[#D8DCE3] bg-[#F5F6F8] text-[#141923] hover:bg-[#ECEFF4] transition-colors cursor-pointer"
                  >
                    {preset.item}
                  </button>
                ))}
              </div>
            </div>

            {/* Item */}
            <div>
              <label htmlFor="parcel-item" className="block text-sm font-medium text-[#141923] mb-1.5">
                Parcel contents
              </label>
              <input
                id="parcel-item"
                type="text"
                maxLength={64}
                value={item}
                onChange={(e) => {
                  setItem(e.target.value);
                  if (error) setError('');
                }}
                placeholder="e.g. Folded clover map"
                className="w-full px-3.5 py-2.5 text-sm bg-[#F5F6F8] border border-[#D8DCE3] rounded-lg text-[#141923] placeholder:text-[#64748B] focus:bg-white focus:border-[#005FCC] focus:outline-none"
              />
            </div>

            {/* Format selector */}
            <div>
              <p className="text-sm font-medium text-[#141923] mb-2">Package format</p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {(['matchbox', 'letter', 'tube', 'vial'] as ParcelFormat[]).map((key) => {
                  const active = format === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setFormat(key)}
                      className={`p-3 rounded-xl border text-center transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#F0F7FF] border-[#0080FF] ring-1 ring-[#0080FF]'
                          : 'bg-[#F5F6F8] border-[#D8DCE3] hover:bg-[#ECEFF4]'
                      }`}
                    >
                      <div className="flex justify-center mb-2">
                        <ParcelGlyph format={key} className="w-11 h-9" />
                      </div>
                      <span className="block text-xs font-medium text-[#141923]">
                        {FORMAT_META[key].label}
                      </span>
                      <span className="block text-[11px] font-mono text-[#526073] mt-0.5 tabular-nums">
                        {FORMAT_META[key].dimensions.replace(' mm', '')}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Sender & Recipient */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="parcel-sender" className="block text-sm font-medium text-[#141923] mb-1.5">
                  From station
                </label>
                <input
                  id="parcel-sender"
                  type="text"
                  maxLength={40}
                  value={sender}
                  onChange={(e) => setSender(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F5F6F8] border border-[#D8DCE3] rounded-lg text-[#141923] focus:bg-white focus:border-[#005FCC] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="parcel-recipient" className="block text-sm font-medium text-[#141923] mb-1.5">
                  To destination
                </label>
                <input
                  id="parcel-recipient"
                  type="text"
                  maxLength={40}
                  value={recipient}
                  onChange={(e) => setRecipient(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F5F6F8] border border-[#D8DCE3] rounded-lg text-[#141923] focus:bg-white focus:border-[#005FCC] focus:outline-none"
                />
              </div>
            </div>

            {/* Chute & Mass */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="parcel-chute" className="block text-sm font-medium text-[#141923] mb-1.5">
                  Sorting chute
                </label>
                <select
                  id="parcel-chute"
                  value={chuteId}
                  onChange={(e) => setChuteId(e.target.value as ChuteId)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F5F6F8] border border-[#D8DCE3] rounded-lg text-[#141923] focus:bg-white focus:border-[#005FCC] focus:outline-none cursor-pointer"
                >
                  {CHUTES.map((c) => (
                    <option key={c.id} value={c.id}>
                      Chute {c.code} — {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label htmlFor="parcel-weight" className="text-sm font-medium text-[#141923]">
                    Parcel mass
                  </label>
                  <span className="text-xs font-mono tabular-nums text-[#005FCC] font-medium">
                    {weightMg} mg
                  </span>
                </div>
                <input
                  id="parcel-weight"
                  type="range"
                  min={5}
                  max={450}
                  step={1}
                  value={weightMg}
                  onChange={(e) => setWeightMg(Number(e.target.value))}
                  className="w-full accent-[#0080FF] mt-2 cursor-pointer"
                />
              </div>
            </div>

            {/* Handling checkboxes */}
            <div className="flex flex-wrap items-center gap-6 pt-1">
              <label className="inline-flex items-center gap-2 text-sm text-[#141923] cursor-pointer">
                <input
                  type="checkbox"
                  checked={fragile}
                  onChange={(e) => setFragile(e.target.checked)}
                  className="w-4 h-4 rounded accent-[#0080FF] cursor-pointer"
                />
                Fragile handling
              </label>
              <label className="inline-flex items-center gap-2 text-sm text-[#141923] cursor-pointer">
                <input
                  type="checkbox"
                  checked={keepDry}
                  onChange={(e) => setKeepDry(e.target.checked)}
                  className="w-4 h-4 rounded accent-[#0080FF] cursor-pointer"
                />
                Keep dry
              </label>
            </div>

            {error && (
              <p className="text-sm text-[#B42318]" role="alert">
                {error}
              </p>
            )}

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="submit"
                className="px-5 py-2.5 text-sm font-medium rounded-lg bg-[#005FCC] text-white hover:bg-[#004CA3] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Stamp and add parcel
              </button>
              <span className="text-xs text-[#526073]">
                Postage: Free · Bugs are free !!!
              </span>
            </div>

            {lastCreated && (
              <div className="p-4 rounded-xl bg-[#F0F7FF] border border-[#BFDFFF] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#005FCC] mt-0.5 shrink-0" aria-hidden="true" />
                  <p className="text-sm text-[#141923]">
                    Added <span className="font-mono font-medium">{lastCreated.id}</span> to the Sorting Office queue.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onInspectCreated(lastCreated.id)}
                  className="text-xs font-medium text-[#005FCC] underline underline-offset-4 hover:text-[#004CA3] whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
                >
                  Inspect manifest
                </button>
              </div>
            )}
          </form>

          {/* Live Vector Postage Label Preview */}
          <div className="lg:col-span-5">
            <div className="p-5 sm:p-6 bg-[#F5F6F8] border border-[#D8DCE3] rounded-xl postal-grid-bg">
              <p className="text-xs font-mono text-[#526073] mb-3">Live Label Preview</p>

              <div className="bg-white border border-[#141923] rounded-md p-5 relative overflow-hidden">
                {/* Header bar */}
                <div className="flex items-start justify-between gap-3 pb-4 border-b border-[#141923]">
                  <div>
                    <p className="font-mono text-[11px] text-[#526073]">
                      Department of Tiny Deliveries
                    </p>
                    <p className="font-display text-xl font-semibold text-[#141923] tracking-tight">
                      BUGAPP-006
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <BugBall size={30} />
                  </div>
                </div>

                {/* Main body */}
                <div className="py-4 space-y-4 border-b border-dashed border-[#CBD5E1]">
                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[11px] font-mono text-[#64748B]">Contents</p>
                      <p className="text-sm font-medium text-[#141923] truncate">
                        {item.trim() || 'Tiny unspecified parcel'}
                      </p>
                    </div>
                    <ParcelGlyph format={format} className="w-12 h-9 shrink-0" />
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-xs">
                    <div>
                      <p className="font-mono text-[#64748B]">From</p>
                      <p className="text-[#141923] font-medium mt-0.5 truncate">
                        {sender.trim() || '—'}
                      </p>
                    </div>
                    <div>
                      <p className="font-mono text-[#64748B]">To</p>
                      <p className="text-[#141923] font-medium mt-0.5 truncate">
                        {recipient.trim() || '—'}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Lower routing row + postmark */}
                <div className="pt-4 flex items-end justify-between gap-3">
                  <div className="space-y-1.5 text-xs">
                    <p className="font-mono text-[#141923] font-medium tabular-nums">
                      Chute {chute.code} · {weightMg} mg
                    </p>
                    <p className="text-[#526073]">
                      {[fragile ? 'Fragile' : null, keepDry ? 'Keep dry' : null]
                        .filter(Boolean)
                        .join(' · ') || 'Standard handling'}
                    </p>
                    <p className="font-display text-base font-semibold text-[#005FCC] pt-1">
                      Bugs are free !!!
                    </p>
                  </div>

                  <div key={stampKey} className={stampKey > 0 ? 'animate-stamp-pop shrink-0' : 'shrink-0'}>
                    <PostmarkStamp code="006" size={76} />
                  </div>
                </div>

                {/* Minimal barcode SVG */}
                <div className="mt-4 pt-3 border-t border-[#ECEFF4] flex items-center justify-between gap-4">
                  <svg viewBox="0 0 180 18" className="w-40 h-4" aria-hidden="true">
                    {[0, 5, 9, 16, 20, 27, 32, 35, 42, 49, 53, 59, 66, 70, 77, 83, 88, 95, 102, 106, 113, 120, 124, 130, 138, 145, 150, 158, 164, 171].map(
                      (x, i) => (
                        <rect
                          key={x}
                          x={x}
                          y="0"
                          width={i % 3 === 0 ? 3 : 1.5}
                          height="18"
                          fill="#141923"
                        />
                      )
                    )}
                  </svg>
                  <span className="font-mono text-[10px] text-[#64748B] tabular-nums">
                    {lastCreated ? lastCreated.id : 'DTD-006-DRAFT'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
