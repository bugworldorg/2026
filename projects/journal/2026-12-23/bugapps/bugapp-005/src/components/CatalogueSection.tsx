import { useMemo, useState } from 'react';
import { ArrowUpRight, Wind } from 'lucide-react';
import { AntennaCategory, CATEGORIES, Specimen } from '../data/antennae';
import { BugBallSpecimen } from './BugBallSpecimen';

interface CatalogueSectionProps {
  specimens: Specimen[];
  stampedIds: string[];
  onInspectSpecimen: (specimen: Specimen) => void;
}

type SortKey = 'accession' | 'silliness' | 'height';

export function CatalogueSection({
  specimens,
  stampedIds,
  onInspectSpecimen,
}: CatalogueSectionProps) {
  const [category, setCategory] = useState<'All' | AntennaCategory>('All');
  const [sortBy, setSortBy] = useState<SortKey>('accession');
  const [wobbleAll, setWobbleAll] = useState(false);

  const filtered = useMemo(() => {
    const base =
      category === 'All'
        ? specimens
        : specimens.filter((s) => s.category === category);

    return [...base].sort((a, b) => {
      if (sortBy === 'silliness') return b.sillinessIndex - a.sillinessIndex;
      if (sortBy === 'height') return b.config.height - a.config.height;
      return a.accessionNo.localeCompare(b.accessionNo);
    });
  }, [specimens, category, sortBy]);

  return (
    <section id="catalogue" className="border-b border-[#14181F]/10 bg-[#F8F7F4]">
      <div className="mx-auto max-w-[1200px] px-6 py-20">
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-wide text-[#525B68]">
              Section 01 <span aria-hidden="true">·</span> Permanent Collection
            </p>
            <h2
              className="font-display mt-2 text-[clamp(2rem,3.4vw,2.75rem)] font-semibold leading-tight tracking-tight text-[#14181F]"
              style={{ textWrap: 'balance' }}
            >
              The Statutory Catalogue
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#525B68]">
              Twelve gazetted antenna archetypes rendered in pure vector SVG atop smooth
              matte <span className="font-mono text-[#0080FF]">#0080FF</span> Bug Balls.
              Select any plate to test wind response, apply the Ministry stamp, or download
              the vector file.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setWobbleAll((prev) => !prev)}
            className={`flex h-10 shrink-0 cursor-pointer items-center gap-2 self-start rounded-md border px-4 text-sm font-medium transition-colors duration-150 md:self-auto ${
              wobbleAll
                ? 'border-[#0080FF] bg-[#0080FF] text-white'
                : 'border-[#14181F]/20 bg-white text-[#14181F] hover:border-[#0080FF] hover:text-[#0080FF]'
            }`}
          >
            <Wind className="h-4 w-4" />
            <span className="whitespace-nowrap">
              {wobbleAll ? 'Pause sway' : 'Sway all'}
            </span>
          </button>
        </div>

        {/* Interactive Filter Bar & Sort Selector */}
        <div className="mt-8 flex flex-col justify-between gap-4 border-y border-[#14181F]/10 py-4 md:flex-row md:items-center">
          <div
            role="tablist"
            aria-label="Filter specimens by classification"
            className="flex flex-wrap items-center gap-1 rounded-md bg-[#ECEAE4] p-1"
          >
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(cat)}
                  className={`cursor-pointer whitespace-nowrap rounded px-3 py-1.5 text-xs font-medium transition-colors duration-150 ${
                    active
                      ? 'bg-white text-[#14181F] shadow-sm'
                      : 'text-[#525B68] hover:text-[#14181F]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3 text-xs text-[#525B68]">
            <label htmlFor="catalogue-sort" className="whitespace-nowrap font-mono">
              Sort by
            </label>
            <select
              id="catalogue-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortKey)}
              className="cursor-pointer rounded-md border border-[#14181F]/15 bg-white px-3 py-1.5 text-xs font-medium text-[#14181F] focus-visible:outline-2 focus-visible:outline-[#0080FF]"
            >
              <option value="accession">Plate number</option>
              <option value="silliness">Silliness rating</option>
              <option value="height">Tallest antennae</option>
            </select>
            <span className="font-mono tabular-nums whitespace-nowrap">
              {filtered.length} shown
            </span>
          </div>
        </div>

        {/* Specimen Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((specimen) => {
            const isStamped = stampedIds.includes(specimen.id);
            return (
              <button
                key={specimen.id}
                type="button"
                onClick={() => onInspectSpecimen(specimen)}
                className="specimen-card group flex h-full cursor-pointer flex-col rounded-lg border border-[#14181F]/10 bg-white text-left transition-colors duration-150 hover:border-[#0080FF]/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0080FF]"
              >
                <div className="specimen-plate relative flex items-center justify-center border-b border-[#14181F]/8 px-4 pt-6 pb-4">
                  <BugBallSpecimen
                    config={specimen.config}
                    animate={wobbleAll}
                    hoverAnimate={!wobbleAll}
                    swayPeriodSec={specimen.swayPeriodSec}
                    className="h-[195px] w-full max-w-[230px]"
                    ariaLabel={`${specimen.name} specimen plate`}
                  />

                  {isStamped && (
                    <span
                      aria-label="Stamped approved by visitor"
                      className="animate-stamp-press pointer-events-none absolute top-4 right-4 rounded border-2 border-[#C2362B] px-2 py-0.5 font-mono text-[10px] font-semibold tracking-widest text-[#C2362B]"
                    >
                      APPROVED
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <p className="font-mono text-xs text-[#525B68]">
                      {specimen.accessionNo} <span aria-hidden="true">·</span>{' '}
                      {specimen.category} <span aria-hidden="true">·</span>{' '}
                      {specimen.yearCatalogued}
                    </p>
                    <h3 className="font-display mt-2 text-lg font-semibold leading-snug text-[#14181F] transition-colors group-hover:text-[#0080FF]">
                      {specimen.name}
                    </h3>
                    <p className="mt-0.5 text-xs italic text-[#525B68]">
                      {specimen.latinName}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#14181F]/8 pt-3 text-xs">
                    <span className="font-mono tabular-nums text-[#525B68]">
                      {specimen.config.height} mm · Index {specimen.sillinessIndex}
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-[#14181F] transition-colors group-hover:text-[#0080FF]">
                      Open
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
