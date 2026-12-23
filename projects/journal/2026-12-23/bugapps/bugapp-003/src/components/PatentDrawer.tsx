import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Printer, Trash2, X } from 'lucide-react';
import { BugInvention, StampType } from '../data/inventions';
import { PatentIllustration } from './PatentIllustration';

interface PatentDrawerProps {
  invention: BugInvention | null;
  stamp?: StampType;
  onClose: () => void;
  onNavigate: (direction: 'prev' | 'next') => void;
  onStamp: (id: string, stamp: StampType | null) => void;
  onDeleteLocal?: (id: string) => void;
}

const STAMP_OPTIONS: Array<{ type: StampType; color: string }> = [
  { type: 'Endorsed', color: 'text-[#155E3F] border-[#155E3F]' },
  { type: 'Certified Redundant', color: 'text-[#B42318] border-[#B42318]' },
  { type: 'Sealed for Nothing', color: 'text-[#005FCC] border-[#005FCC]' },
];

export const PatentDrawer: React.FC<PatentDrawerProps> = ({
  invention,
  stamp,
  onClose,
  onNavigate,
  onStamp,
  onDeleteLocal,
}) => {
  const [viewMode, setViewMode] = useState<'ink' | 'grid' | 'annotated'>('annotated');

  useEffect(() => {
    if (!invention) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onNavigate('prev');
      if (e.key === 'ArrowRight') onNavigate('next');
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [invention, onClose, onNavigate]);

  if (!invention) return null;

  const activeStampColor =
    STAMP_OPTIONS.find((s) => s.type === stamp)?.color ?? 'text-[#B42318] border-[#B42318]';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1A1917]/55 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="patent-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#F6F4EE] border border-[#1A1917] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-[#F6F4EE] border-b border-[#DDD8CE]">
          <div className="flex items-center gap-2 text-xs font-mono text-[#57534E] min-w-0">
            <span className="text-[#005FCC] font-medium whitespace-nowrap">{invention.patentNo}</span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{invention.category}</span>
            {invention.isLocal && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-[#155E3F]">Local Filing</span>
              </>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0 no-print">
            <button
              type="button"
              onClick={() => onNavigate('prev')}
              aria-label="Previous patent"
              className="p-2 border border-[#DDD8CE] bg-[#FFFFFF] text-[#1A1917] hover:border-[#1A1917] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('next')}
              aria-label="Next patent"
              className="p-2 border border-[#DDD8CE] bg-[#FFFFFF] text-[#1A1917] hover:border-[#1A1917] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close detail sheet"
              className="p-2 border border-[#1A1917] bg-[#1A1917] text-[#FFFFFF] hover:bg-[#33312E] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Body Content */}
        <div className="p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div className="max-w-2xl">
              <h2
                id="patent-modal-title"
                className="font-serif text-3xl sm:text-4xl font-semibold text-[#1A1917] leading-tight text-balance"
              >
                {invention.title}
              </h2>
              <p className="mt-2 text-[#57534E] leading-relaxed">{invention.summary}</p>
            </div>

            {stamp && (
              <div
                key={stamp}
                className={`rubber-stamp animate-stamp px-3 py-1.5 text-[11px] font-semibold shrink-0 self-start ${activeStampColor}`}
              >
                {stamp}
              </div>
            )}
          </div>

          {/* Schematic Plate */}
          <div className="border border-[#DDD8CE] bg-[#FFFFFF]">
            <div className="aspect-[16/10] w-full">
              <PatentIllustration invention={invention} viewMode={viewMode} />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 border-t border-[#DDD8CE] bg-[#FBF9F4] no-print">
              <div className="flex items-center gap-1">
                {(['ink', 'grid', 'annotated'] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setViewMode(mode)}
                    className={`px-3 py-1 text-xs font-medium border transition-colors cursor-pointer capitalize whitespace-nowrap ${
                      viewMode === mode
                        ? 'bg-[#1A1917] text-[#FFFFFF] border-[#1A1917]'
                        : 'bg-[#FFFFFF] text-[#57534E] border-[#DDD8CE] hover:border-[#1A1917]'
                    }`}
                  >
                    {mode === 'ink' ? 'Ink View' : mode === 'grid' ? 'Grid View' : 'Annotated'}
                  </button>
                ))}
              </div>
              <span className="text-[11px] font-mono text-[#57534E]">
                {invention.includesBugBall
                  ? 'Includes smooth matte #0080FF Bug Ball'
                  : 'Apparatus only'}
              </span>
            </div>
          </div>

          {/* Curatorial Rationale */}
          <p className="text-sm sm:text-base leading-relaxed text-[#1A1917] max-w-prose">
            {invention.rationale}
          </p>

          {/* Accession Metadata Definition List */}
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 pt-6 border-t border-[#DDD8CE] text-sm">
            <div className="pb-3 border-b border-[#DDD8CE]">
              <dt className="text-xs font-mono text-[#57534E] mb-1">Filing Division</dt>
              <dd className="text-[#1A1917]">{invention.division}</dd>
            </div>
            <div className="pb-3 border-b border-[#DDD8CE]">
              <dt className="text-xs font-mono text-[#57534E] mb-1">Year Filed</dt>
              <dd className="text-[#1A1917] tabular-nums">{invention.yearFiled}</dd>
            </div>
            <div className="pb-3 border-b border-[#DDD8CE]">
              <dt className="text-xs font-mono text-[#57534E] mb-1">Dimensions</dt>
              <dd className="text-[#1A1917] font-mono text-xs">{invention.dimensions}</dd>
            </div>
            <div className="pb-3 border-b border-[#DDD8CE]">
              <dt className="text-xs font-mono text-[#57534E] mb-1">Necessity Rating</dt>
              <dd className="text-[#1A1917] font-medium">{invention.necessityRating}</dd>
            </div>
            <div className="pb-3 border-b border-[#DDD8CE]">
              <dt className="text-xs font-mono text-[#57534E] mb-1">Material Specification</dt>
              <dd className="text-[#1A1917]">{invention.materials}</dd>
            </div>
            <div className="pb-3 border-b border-[#DDD8CE]">
              <dt className="text-xs font-mono text-[#57534E] mb-1">Admission & Cost</dt>
              <dd className="text-[#005FCC] font-semibold">Bugs are free !!!</dd>
            </div>
            <div className="sm:col-span-2 pb-3 border-b border-[#DDD8CE]">
              <dt className="text-xs font-mono text-[#57534E] mb-1">Field Test Record</dt>
              <dd className="text-[#1A1917]">{invention.fieldTestResult}</dd>
            </div>
          </dl>

          {/* Stamp Controls Footer */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-2 no-print">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs text-[#57534E] mr-1">Stamp record:</span>
              {STAMP_OPTIONS.map((opt) => {
                const active = stamp === opt.type;
                return (
                  <button
                    key={opt.type}
                    type="button"
                    onClick={() => onStamp(invention.id, active ? null : opt.type)}
                    className={`px-3 py-1.5 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-[#1A1917] text-[#FFFFFF] border-[#1A1917]'
                        : 'bg-[#FFFFFF] text-[#1A1917] border-[#DDD8CE] hover:border-[#1A1917]'
                    }`}
                  >
                    {opt.type}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              {invention.isLocal && onDeleteLocal && (
                <button
                  type="button"
                  onClick={() => onDeleteLocal(invention.id)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-[#B42318]/40 text-[#B42318] bg-[#FFFFFF] hover:bg-[#B42318]/10 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Remove
                </button>
              )}
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-[#DDD8CE] bg-[#FFFFFF] text-[#1A1917] hover:border-[#1A1917] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Printer className="w-3.5 h-3.5" />
                Print Sheet
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
