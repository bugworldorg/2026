import React, { useMemo, useState } from 'react';
import { BugInvention, InventionCategory } from '../data/inventions';
import { PatentIllustration } from './PatentIllustration';

interface FilingDeskProps {
  nextLocalNumber: number;
  onFileInvention: (item: BugInvention) => void;
}

const FILING_CATEGORIES: InventionCategory[] = [
  'Comfort',
  'Locomotion',
  'Etiquette',
  'Optics',
  'Bureaucracy',
];

export const FilingDesk: React.FC<FilingDeskProps> = ({ nextLocalNumber, onFileInvention }) => {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<InventionCategory>('Comfort');
  const [summary, setSummary] = useState('');
  const [materials, setMaterials] = useState('Pressed paper, tiny brass clip, pure optimism');
  const [includesBugBall, setIncludesBugBall] = useState(true);
  const [error, setError] = useState('');
  const [filedBanner, setFiledBanner] = useState('');

  const previewItem: BugInvention = useMemo(
    () => ({
      id: `local-preview-${nextLocalNumber}`,
      patentNo: `PAT. 003-L${String(nextLocalNumber).padStart(2, '0')}`,
      title: title.trim() || 'Untitled Unnecessary Apparatus',
      category,
      yearFiled: '2026',
      division: 'Citizen Filing Counter (Local)',
      summary:
        summary.trim() ||
        'A gloriously unnecessary invention drafted directly in your browser with zero fees.',
      rationale:
        'Submitted locally to the Department of Unnecessary Bug Inventions. Stored solely on this device with no tracking, accounts, or payments.',
      dimensions: 'Variable · Certified Pocket Scale',
      materials: materials.trim() || 'Assorted archival stationery',
      necessityRating: '0.00% — Citizen Certified',
      fieldTestResult: 'Awaiting gentle observation on a quiet desk.',
      includesBugBall,
      schematic: 'custom',
      annotations: [
        { label: 'A. Primary mechanism', x: 160, y: 54 },
        { label: includesBugBall ? 'B. Matte Bug Ball (#0080FF)' : 'B. Empty reference core', x: 160, y: 146 },
      ],
      isLocal: true,
    }),
    [title, category, summary, materials, includesBugBall, nextLocalNumber]
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Please enter a title for your unnecessary invention.');
      return;
    }
    setError('');
    const newItem: BugInvention = {
      ...previewItem,
      id: `local-${Date.now()}`,
    };
    onFileInvention(newItem);
    setFiledBanner(`Filed ${newItem.patentNo} — "${newItem.title}" in the catalogue above.`);
    setTitle('');
    setSummary('');
  };

  return (
    <section id="submit" className="py-20 border-t border-[#DDD8CE]">
      <div className="max-w-[1160px] mx-auto px-6 lg:px-10">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-mono text-[#57534E] tracking-wider uppercase mb-2">
            04 · Citizen Filing Desk
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1A1917] tracking-tight leading-tight text-balance">
            Draft a New Patent
          </h2>
          <p className="mt-3 text-[#57534E] leading-relaxed">
            Compose your own gloriously unnecessary invention and save it directly into your local
            catalogue. Everything stays in your browser — no accounts, no tracking, no payments.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-6 bg-[#FFFFFF] border border-[#DDD8CE] p-6 sm:p-8 space-y-5"
          >
            <div>
              <label htmlFor="inv-title" className="block text-xs font-medium text-[#1A1917] mb-1.5">
                Invention Title
              </label>
              <input
                id="inv-title"
                type="text"
                maxLength={70}
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  if (error) setError('');
                }}
                placeholder="e.g., Pocket Sundial for Indoor Desks"
                className="w-full px-3.5 py-2.5 text-sm bg-[#FBF9F4] border border-[#DDD8CE] text-[#1A1917] placeholder:text-[#8F8A80] focus:outline-none focus:border-[#005FCC]"
              />
              {error && <p className="mt-1.5 text-xs text-[#B42318]">{error}</p>}
            </div>

            <div>
              <span className="block text-xs font-medium text-[#1A1917] mb-1.5">
                Classification
              </span>
              <div className="flex flex-wrap gap-1.5">
                {FILING_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`px-3 py-1.5 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                      category === cat
                        ? 'bg-[#1A1917] text-[#FFFFFF] border-[#1A1917]'
                        : 'bg-[#F6F4EE] text-[#1A1917] border-[#DDD8CE] hover:border-[#1A1917]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="inv-summary" className="block text-xs font-medium text-[#1A1917] mb-1.5">
                Brief Description
              </label>
              <textarea
                id="inv-summary"
                rows={3}
                maxLength={220}
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                placeholder="Explain politely why nobody strictly requires this device."
                className="w-full px-3.5 py-2.5 text-sm bg-[#FBF9F4] border border-[#DDD8CE] text-[#1A1917] placeholder:text-[#8F8A80] focus:outline-none focus:border-[#005FCC] resize-none"
              />
            </div>

            <div>
              <label htmlFor="inv-materials" className="block text-xs font-medium text-[#1A1917] mb-1.5">
                Materials
              </label>
              <input
                id="inv-materials"
                type="text"
                maxLength={100}
                value={materials}
                onChange={(e) => setMaterials(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-[#FBF9F4] border border-[#DDD8CE] text-[#1A1917] focus:outline-none focus:border-[#005FCC]"
              />
            </div>

            <label className="flex items-center gap-3 text-sm text-[#1A1917] cursor-pointer select-none pt-1">
              <input
                type="checkbox"
                checked={includesBugBall}
                onChange={(e) => setIncludesBugBall(e.target.checked)}
                className="w-4 h-4 accent-[#0080FF] cursor-pointer"
              />
              <span>Include smooth matte #0080FF Bug Ball on blueprint</span>
            </label>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-[#ECE8DF]">
              <span className="text-xs font-mono text-[#005FCC] font-medium">
                Filing Fee: Bugs are free !!!
              </span>
              <button
                type="submit"
                className="px-5 py-2.5 text-sm font-medium bg-[#1A1917] text-[#FFFFFF] hover:bg-[#33312E] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#005FCC] focus-visible:outline-offset-2"
              >
                Save to Catalogue
              </button>
            </div>

            {filedBanner && (
              <div className="pt-2 text-xs text-[#155E3F] font-medium">{filedBanner}</div>
            )}
          </form>

          {/* Right: Live Patent Preview */}
          <div className="lg:col-span-6 bg-[#FFFFFF] border border-[#DDD8CE]">
            <div className="flex items-center justify-between px-5 py-3 border-b border-[#DDD8CE] text-xs font-mono text-[#57534E]">
              <span>LIVE PLATE PREVIEW</span>
              <span className="tabular-nums text-[#005FCC]">{previewItem.patentNo}</span>
            </div>
            <div className="aspect-[16/10] w-full border-b border-[#DDD8CE]">
              <PatentIllustration invention={previewItem} viewMode="grid" />
            </div>
            <div className="p-6">
              <div className="flex items-center gap-2 text-xs font-mono text-[#57534E] mb-2">
                <span>{previewItem.patentNo}</span>
                <span aria-hidden="true">·</span>
                <span>{previewItem.category}</span>
                <span aria-hidden="true">·</span>
                <span>0.00% Necessary</span>
              </div>
              <h3 className="font-serif text-2xl font-semibold text-[#1A1917] leading-snug">
                {previewItem.title}
              </h3>
              <p className="mt-2 text-sm text-[#57534E] leading-relaxed">{previewItem.summary}</p>
              <div className="mt-5 pt-4 border-t border-[#ECE8DF] flex items-center justify-between text-xs font-mono text-[#57534E]">
                <span>BUGAPP-003 · Local Draft</span>
                <span className="text-[#B42318] font-semibold">Bugs are free !!!</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
