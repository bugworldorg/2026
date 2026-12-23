import { useEffect, useState } from 'react';
import { Download, SlidersHorizontal, Stamp, Wind, X } from 'lucide-react';
import { Specimen } from '../data/antennae';
import { BugBallSpecimen } from './BugBallSpecimen';
import { serializeSpecimenSvg, triggerSvgDownload } from '../utils/antennaSvg';

interface SpecimenModalProps {
  specimen: Specimen | null;
  isStamped: boolean;
  onClose: () => void;
  onToggleStamp: (id: string) => void;
  onLoadIntoWorkshop: (specimen: Specimen) => void;
}

export function SpecimenModal({
  specimen,
  isStamped,
  onClose,
  onToggleStamp,
  onLoadIntoWorkshop,
}: SpecimenModalProps) {
  const [wind, setWind] = useState(18);
  const [burstKey, setBurstKey] = useState(0);

  useEffect(() => {
    setWind(18);
    setBurstKey(0);
  }, [specimen?.id]);

  useEffect(() => {
    if (!specimen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [specimen, onClose]);

  if (!specimen) return null;

  const handleDownload = () => {
    const svg = serializeSpecimenSvg(specimen.config, specimen.name, specimen.accessionNo);
    triggerSvgDownload(svg, `bugapp-005-${specimen.accessionNo.toLowerCase()}.svg`);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#14181F]/55 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="specimen-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-lg border border-[#14181F]/15 bg-[#F8F7F4] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#14181F]/10 bg-[#F8F7F4] px-6 py-4">
          <p className="font-mono text-xs text-[#525B68]">
            BUGAPP-005 <span aria-hidden="true">·</span> {specimen.accessionNo}{' '}
            <span aria-hidden="true">·</span> {specimen.category}
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close specimen view"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-[#14181F]/15 bg-white text-[#14181F] transition-colors hover:border-[#14181F]/50"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left: Enlarged SVG specimen plate */}
          <div className="flex flex-col border-b border-[#14181F]/10 lg:col-span-6 lg:border-r lg:border-b-0">
            <div className="specimen-plate relative flex flex-1 items-center justify-center px-6 py-10">
              <BugBallSpecimen
                config={specimen.config}
                animate={true}
                burstKey={burstKey}
                wind={wind}
                showDimensions={true}
                swayPeriodSec={specimen.swayPeriodSec}
                className="h-[290px] w-full max-w-[340px]"
                ariaLabel={`${specimen.name} enlarged specimen plate`}
              />

              {isStamped && (
                <div className="animate-stamp-press pointer-events-none absolute right-6 bottom-6 rounded border-[3px] border-[#C2362B] bg-white/80 px-3 py-1 font-mono text-sm font-semibold tracking-widest text-[#C2362B]">
                  APPROVED
                </div>
              )}
            </div>

            <div className="flex items-center gap-3 border-t border-[#14181F]/10 bg-white px-5 py-4">
              <Wind className="h-4 w-4 shrink-0 text-[#525B68]" />
              <label htmlFor="modal-wind" className="whitespace-nowrap font-mono text-xs text-[#525B68]">
                Wind gust
              </label>
              <input
                id="modal-wind"
                type="range"
                min={0}
                max={100}
                value={wind}
                onChange={(e) => setWind(Number(e.target.value))}
                className="ministry-slider flex-1"
              />
              <span className="w-9 text-right font-mono text-xs tabular-nums text-[#14181F]">
                {wind}%
              </span>
            </div>
          </div>

          {/* Right: Accession details & actions */}
          <div className="flex flex-col justify-between p-6 lg:col-span-6">
            <div>
              <h2
                id="specimen-modal-title"
                className="font-display text-2xl font-semibold text-[#14181F] sm:text-3xl"
              >
                {specimen.name}
              </h2>
              <p className="mt-1 text-sm italic text-[#525B68]">{specimen.latinName}</p>

              <p className="mt-4 text-sm leading-relaxed text-[#525B68]">
                {specimen.description}
              </p>

              <dl className="mt-6 divide-y divide-[#14181F]/10 border-y border-[#14181F]/10 text-xs">
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="text-[#525B68]">Accession No.</dt>
                  <dd className="font-mono font-medium text-[#14181F]">
                    {specimen.accessionNo}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="text-[#525B68]">Year Catalogued</dt>
                  <dd className="font-mono tabular-nums font-medium text-[#14181F]">
                    {specimen.yearCatalogued}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="text-[#525B68]">Nominal Height</dt>
                  <dd className="font-mono tabular-nums font-medium text-[#14181F]">
                    {specimen.config.height} mm
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="text-[#525B68]">Sway Period</dt>
                  <dd className="font-mono tabular-nums font-medium text-[#14181F]">
                    {specimen.swayPeriodSec.toFixed(1)} s
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="text-[#525B68]">Silliness Rating</dt>
                  <dd className="font-mono tabular-nums font-medium text-[#0080FF]">
                    {specimen.sillinessIndex} / 100
                  </dd>
                </div>
                <div className="py-2.5">
                  <dt className="text-[#525B68]">Field Habit</dt>
                  <dd className="mt-1 text-[#14181F]">{specimen.sightingHabit}</dd>
                </div>
                <div className="py-2.5">
                  <dt className="text-[#525B68]">Regulation Note</dt>
                  <dd className="mt-1 text-[#14181F]">{specimen.regulationNote}</dd>
                </div>
              </dl>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => {
                  onToggleStamp(specimen.id);
                  setBurstKey((k) => k + 1);
                }}
                className={`flex h-10 cursor-pointer items-center justify-center gap-2 rounded-md border px-4 text-xs font-semibold transition-colors ${
                  isStamped
                    ? 'border-[#C2362B] bg-[#C2362B] text-white'
                    : 'border-[#C2362B] bg-white text-[#C2362B] hover:bg-[#C2362B] hover:text-white'
                }`}
              >
                <Stamp className="h-3.5 w-3.5" />
                <span>{isStamped ? 'Remove stamp' : 'Stamp approved'}</span>
              </button>

              <button
                type="button"
                onClick={handleDownload}
                className="flex h-10 cursor-pointer items-center justify-center gap-2 rounded-md border border-[#14181F]/20 bg-white px-4 text-xs font-semibold text-[#14181F] transition-colors hover:border-[#14181F]/50"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Download SVG</span>
              </button>

              <button
                type="button"
                onClick={() => onLoadIntoWorkshop(specimen)}
                className="flex h-10 cursor-pointer items-center justify-center gap-2 rounded-md bg-[#0080FF] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#0069D1] sm:col-span-2"
              >
                <SlidersHorizontal className="h-3.5 w-3.5" />
                <span>Open in Workshop</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
