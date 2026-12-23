import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { RotateCcw, Search, Shuffle } from 'lucide-react';
import { BugBallSvg } from './components/BugBallSvg';
import { FilingDesk } from './components/FilingDesk';
import { HeroDraftingPlate } from './components/HeroDraftingPlate';
import { PatentDrawer } from './components/PatentDrawer';
import { PatentIllustration } from './components/PatentIllustration';
import { SeriesIndexMap } from './components/SeriesIndexMap';
import { SpecimenChamber } from './components/SpecimenChamber';
import {
  BugInvention,
  CATEGORIES,
  CURRENT_RELEASE_CODE,
  InventionCategory,
  MANDATORY_MOTTOS,
  OFFICIAL_INVENTIONS,
  StampType,
} from './data/inventions';

const STAMPS_STORAGE_KEY = 'bugapp-003-stamps';
const LOCAL_INVENTIONS_KEY = 'bugapp-003-local-inventions';

type SortOption = 'patent' | 'title' | 'category';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | InventionCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('patent');
  const [onlyWithBall, setOnlyWithBall] = useState(false);
  const [onlyStamped, setOnlyStamped] = useState(false);
  const [activeInventionId, setActiveInventionId] = useState<string | null>(null);

  const [stamps, setStamps] = useState<Record<string, StampType>>(() => {
    try {
      const saved = window.localStorage.getItem(STAMPS_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as Record<string, StampType>) : {};
    } catch {
      return {};
    }
  });

  const [localInventions, setLocalInventions] = useState<BugInvention[]>(() => {
    try {
      const saved = window.localStorage.getItem(LOCAL_INVENTIONS_KEY);
      return saved ? (JSON.parse(saved) as BugInvention[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STAMPS_STORAGE_KEY, JSON.stringify(stamps));
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
  }, [stamps]);

  useEffect(() => {
    try {
      window.localStorage.setItem(LOCAL_INVENTIONS_KEY, JSON.stringify(localInventions));
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
  }, [localInventions]);

  const allInventions = useMemo(
    () => [...OFFICIAL_INVENTIONS, ...localInventions],
    [localInventions]
  );

  const filteredInventions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = allInventions.filter((item) => {
      if (selectedCategory !== 'All' && item.category !== selectedCategory) return false;
      if (onlyWithBall && !item.includesBugBall) return false;
      if (onlyStamped && !stamps[item.id]) return false;
      if (q) {
        const hay = `${item.patentNo} ${item.title} ${item.category} ${item.summary} ${item.division}`.toLowerCase();
        return hay.includes(q);
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'title') return a.title.localeCompare(b.title);
      if (sortBy === 'category') {
        const catCmp = a.category.localeCompare(b.category);
        return catCmp !== 0 ? catCmp : a.patentNo.localeCompare(b.patentNo);
      }
      return a.patentNo.localeCompare(b.patentNo);
    });
  }, [allInventions, selectedCategory, searchQuery, sortBy, onlyWithBall, onlyStamped, stamps]);

  const activeInvention = useMemo(
    () => allInventions.find((item) => item.id === activeInventionId) ?? null,
    [allInventions, activeInventionId]
  );

  const handleOpenRandom = () => {
    const pool = allInventions;
    if (pool.length === 0) return;
    const candidates = pool.filter((item) => item.id !== activeInventionId);
    const chosenPool = candidates.length > 0 ? candidates : pool;
    const pick = chosenPool[Math.floor(Math.random() * chosenPool.length)];
    setActiveInventionId(pick.id);
  };

  const handleNavigateDrawer = useCallback(
    (direction: 'prev' | 'next') => {
      if (!activeInventionId) return;
      const list = filteredInventions.length > 0 ? filteredInventions : allInventions;
      const idx = list.findIndex((i) => i.id === activeInventionId);
      if (idx === -1) return;
      const nextIdx =
        direction === 'next' ? (idx + 1) % list.length : (idx - 1 + list.length) % list.length;
      setActiveInventionId(list[nextIdx].id);
    },
    [activeInventionId, filteredInventions, allInventions]
  );

  const handleStamp = (id: string, stamp: StampType | null) => {
    setStamps((prev) => {
      const next = { ...prev };
      if (!stamp) {
        delete next[id];
      } else {
        next[id] = stamp;
      }
      return next;
    });
  };

  const handleFileInvention = (item: BugInvention) => {
    setLocalInventions((prev) => [...prev, item]);
    setSelectedCategory('All');
    setSearchQuery('');
    setOnlyStamped(false);
    setOnlyWithBall(false);
  };

  const handleDeleteLocal = (id: string) => {
    setLocalInventions((prev) => prev.filter((item) => item.id !== id));
    setStamps((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
    if (activeInventionId === id) {
      setActiveInventionId(null);
    }
  };

  const handleResetFilters = () => {
    setSelectedCategory('All');
    setSearchQuery('');
    setOnlyWithBall(false);
    setOnlyStamped(false);
    setSortBy('patent');
  };

  const stampCount = Object.keys(stamps).length;

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F4EE] text-[#1A1917]">
      {/* Top Bar — Strict 3-Zone Contract */}
      <header className="sticky top-0 z-40 bg-[#F6F4EE]/95 backdrop-blur-sm border-b border-[#DDD8CE]">
        <div className="max-w-[1160px] mx-auto px-6 lg:px-10 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line wordmark */}
          <a
            href="#top"
            className="font-serif text-xl font-bold tracking-tight text-[#1A1917] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#005FCC] focus-visible:outline-offset-4"
          >
            {CURRENT_RELEASE_CODE}
          </a>

          {/* Zone 2: 4 concise single-line nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#57534E]"
          >
            <a
              href="#series"
              className="hover:text-[#1A1917] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Series
            </a>
            <a
              href="#catalogue"
              className="hover:text-[#1A1917] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Catalogue
            </a>
            <a
              href="#specimen"
              className="hover:text-[#1A1917] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Specimen
            </a>
            <a
              href="#submit"
              className="hover:text-[#1A1917] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Draft Patent
            </a>
          </nav>

          {/* Zone 3: 1 primary action */}
          <button
            type="button"
            onClick={handleOpenRandom}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold bg-[#1A1917] text-[#FFFFFF] hover:bg-[#33312E] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#005FCC] focus-visible:outline-offset-2"
          >
            <Shuffle className="w-3.5 h-3.5" aria-hidden="true" />
            Random Patent
          </button>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* Hero Broadsheet Section */}
        <section className="pt-10 pb-12 sm:pt-14 sm:pb-16">
          <div className="max-w-[1160px] mx-auto px-6 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
              {/* Left Editorial Proclamation */}
              <div className="lg:col-span-6 flex flex-col justify-between py-2">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#57534E] mb-5">
                    <span className="text-[#005FCC] font-medium">{CURRENT_RELEASE_CODE}</span>
                    <span aria-hidden="true">·</span>
                    <span>Release 003 of 000–999</span>
                  </div>

                  <h1 className="font-serif text-[clamp(2.35rem,4.4vw,3.85rem)] font-semibold text-[#1A1917] leading-[1.06] tracking-tight text-balance">
                    {MANDATORY_MOTTOS.department}
                  </h1>

                  {/* Prominent Required Phrase */}
                  <div className="mt-7 py-5 border-y border-[#1A1917]/20 flex flex-wrap items-center justify-between gap-4">
                    <p className="font-serif italic text-[clamp(2rem,3.4vw,2.75rem)] font-semibold text-[#005FCC] leading-none tracking-tight">
                      {MANDATORY_MOTTOS.phrase}
                    </p>
                    <svg
                      width="36"
                      height="36"
                      viewBox="0 0 40 40"
                      aria-hidden="true"
                      className="shrink-0"
                    >
                      <BugBallSvg cx={20} cy={20} r={17} showShadow={false} uid="proclaim" lighting="flat" />
                    </svg>
                  </div>

                  <p className="mt-6 text-base text-[#57534E] leading-relaxed max-w-[54ch]">
                    An archival single-page registry cataloging twelve gloriously unnecessary
                    inventions designed for bugs — from folding opera chairs to zero-sheet
                    ceremonial staplers. No fees, no accounts, no tracking, and strictly vector
                    drafting plates throughout.
                  </p>
                </div>

                {/* Primary Hero Actions */}
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href="#catalogue"
                    className="px-6 py-3 text-sm font-semibold bg-[#1A1917] text-[#FFFFFF] hover:bg-[#33312E] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#005FCC] focus-visible:outline-offset-2"
                  >
                    Browse Catalogue
                  </a>
                  <a
                    href="#series"
                    className="px-5 py-3 text-sm font-medium border border-[#C4BEB2] bg-[#FFFFFF] text-[#1A1917] hover:border-[#1A1917] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#005FCC] focus-visible:outline-offset-2"
                  >
                    View 000–999 Series
                  </a>
                </div>
              </div>

              {/* Right Focal Interactive Drafting Plate */}
              <div className="lg:col-span-6">
                <HeroDraftingPlate />
              </div>
            </div>

            {/* Operational Utility Strip (Full-Width Institutional Row) */}
            <div className="mt-10 pt-5 pb-1 border-t border-[#DDD8CE] grid grid-cols-2 lg:grid-cols-4 gap-6 text-xs">
              <div>
                <div className="font-mono text-[#57534E] mb-1">App Title</div>
                <div className="font-semibold text-[#1A1917]">{CURRENT_RELEASE_CODE}</div>
              </div>
              <div>
                <div className="font-mono text-[#57534E] mb-1">Series Position</div>
                <div className="font-mono font-medium text-[#1A1917] tabular-nums">
                  003 of 000–999
                </div>
              </div>
              <div>
                <div className="font-mono text-[#57534E] mb-1">Admission & Policy</div>
                <div className="font-semibold text-[#005FCC]">{MANDATORY_MOTTOS.phrase}</div>
              </div>
              <div>
                <div className="font-mono text-[#57534E] mb-1">Visual Format</div>
                <div className="font-medium text-[#1A1917]">Pure CSS & Inline SVG</div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 01: 000–999 Series Position Index */}
        <SeriesIndexMap />

        {/* Section 02: Main Catalogue of Unnecessary Bug Inventions */}
        <section id="catalogue" className="py-20 border-t border-[#DDD8CE]">
          <div className="max-w-[1160px] mx-auto px-6 lg:px-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div className="max-w-2xl">
                <p className="text-xs font-mono text-[#57534E] tracking-wider uppercase mb-2">
                  02 · Patent Registry
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1A1917] tracking-tight leading-tight text-balance">
                  Catalogue of Unnecessary Inventions
                </h2>
                <p className="mt-3 text-[#57534E] leading-relaxed">
                  Select any patent plate to inspect full engineering notes, toggle drafting layers,
                  or apply an official rubber stamp saved locally in your browser.
                </p>
              </div>

              <div className="text-xs font-mono tabular-nums text-[#57534E] flex items-center gap-3 shrink-0">
                <span>{filteredInventions.length} of {allInventions.length} plates</span>
                {stampCount > 0 && (
                  <>
                    <span aria-hidden="true">·</span>
                    <button
                      type="button"
                      onClick={() => setStamps({})}
                      className="inline-flex items-center gap-1 text-[#005FCC] hover:underline cursor-pointer"
                    >
                      <RotateCcw className="w-3 h-3" aria-hidden="true" />
                      Clear {stampCount} {stampCount === 1 ? 'stamp' : 'stamps'}
                    </button>
                  </>
                )}
              </div>
            </div>

            {/* Interactive Filter Toolbar */}
            <div className="bg-[#FFFFFF] border border-[#DDD8CE] p-4 mb-8 flex flex-col gap-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                {/* Category Segmented Controls */}
                <div
                  className="flex flex-wrap items-center gap-1"
                  role="tablist"
                  aria-label="Filter inventions by category"
                >
                  {CATEGORIES.map((cat) => {
                    const active = selectedCategory === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setSelectedCategory(cat)}
                        className={`px-3 py-1.5 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#005FCC] ${
                          active
                            ? 'bg-[#1A1917] text-[#FFFFFF] border-[#1A1917]'
                            : 'bg-[#F6F4EE] text-[#57534E] border-[#DDD8CE] hover:border-[#1A1917] hover:text-[#1A1917]'
                        }`}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>

                {/* Search Box */}
                <div className="relative w-full sm:w-64">
                  <Search
                    className="w-3.5 h-3.5 text-[#57534E] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search title or patent no..."
                    aria-label="Search inventions"
                    className="w-full pl-9 pr-3 py-1.5 text-xs bg-[#FBF9F4] border border-[#DDD8CE] text-[#1A1917] placeholder:text-[#8F8A80] focus:outline-none focus:border-[#005FCC]"
                  />
                </div>
              </div>

              {/* Secondary Refinement Row */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#ECE8DF] text-xs">
                <div className="flex flex-wrap items-center gap-4">
                  <label className="inline-flex items-center gap-2 text-[#1A1917] cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={onlyWithBall}
                      onChange={(e) => setOnlyWithBall(e.target.checked)}
                      className="w-3.5 h-3.5 accent-[#0080FF] cursor-pointer"
                    />
                    <span>Features Bug Ball</span>
                  </label>
                  <label className="inline-flex items-center gap-2 text-[#1A1917] cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={onlyStamped}
                      onChange={(e) => setOnlyStamped(e.target.checked)}
                      className="w-3.5 h-3.5 accent-[#0080FF] cursor-pointer"
                    />
                    <span>Stamped only</span>
                  </label>
                </div>

                <div className="flex items-center gap-2">
                  <label htmlFor="sort-select" className="text-[#57534E]">
                    Sort:
                  </label>
                  <select
                    id="sort-select"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    className="px-2.5 py-1 text-xs bg-[#FBF9F4] border border-[#DDD8CE] text-[#1A1917] focus:outline-none focus:border-[#005FCC] cursor-pointer"
                  >
                    <option value="patent">Patent Number</option>
                    <option value="title">Title (A–Z)</option>
                    <option value="category">Classification</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Catalogue Cards Grid */}
            {filteredInventions.length === 0 ? (
              <div className="bg-[#FFFFFF] border border-[#DDD8CE] p-12 text-center">
                <p className="font-serif text-xl text-[#1A1917] mb-2">
                  No unnecessary inventions match your filter.
                </p>
                <p className="text-sm text-[#57534E] mb-5">
                  Try clearing your search term or resetting the category filter.
                </p>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="px-4 py-2 text-xs font-semibold bg-[#1A1917] text-[#FFFFFF] hover:bg-[#33312E] transition-colors cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredInventions.map((item) => {
                  const stamp = stamps[item.id];
                  return (
                    <article
                      key={item.id}
                      onClick={() => setActiveInventionId(item.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setActiveInventionId(item.id);
                        }
                      }}
                      tabIndex={0}
                      role="button"
                      aria-label={`Open ${item.patentNo}: ${item.title}`}
                      className="group bg-[#FFFFFF] border border-[#DDD8CE] hover:border-[#1A1917] transition-colors flex flex-col cursor-pointer focus-visible:outline-2 focus-visible:outline-[#005FCC] focus-visible:outline-offset-2"
                    >
                      {/* Inline SVG Patent Plate */}
                      <div className="relative aspect-[16/10] border-b border-[#DDD8CE] overflow-hidden">
                        <PatentIllustration
                          invention={item}
                          viewMode="ink"
                          className="transition-transform duration-200 group-hover:scale-[1.02]"
                        />
                        {stamp && (
                          <span
                            className={`rubber-stamp absolute bottom-3 right-3 px-2 py-0.5 text-[9px] font-semibold bg-[#FFFFFF]/90 pointer-events-none ${
                              stamp === 'Endorsed'
                                ? 'text-[#155E3F] border-[#155E3F]'
                                : stamp === 'Sealed for Nothing'
                                ? 'text-[#005FCC] border-[#005FCC]'
                                : 'text-[#B42318] border-[#B42318]'
                            }`}
                          >
                            {stamp}
                          </span>
                        )}
                      </div>

                      {/* Card Typography — Zero-Pill Clean Metadata */}
                      <div className="p-5 flex-1 flex flex-col">
                        <div className="flex items-center gap-2 text-[11px] font-mono text-[#57534E] mb-2">
                          <span className="text-[#005FCC] tabular-nums">{item.patentNo}</span>
                          <span aria-hidden="true">·</span>
                          <span>{item.category}</span>
                          {item.isLocal && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="text-[#155E3F]">Local</span>
                            </>
                          )}
                        </div>

                        <h3 className="font-serif text-xl font-semibold text-[#1A1917] leading-snug group-hover:text-[#005FCC] transition-colors">
                          {item.title}
                        </h3>

                        <p className="mt-2 text-sm text-[#57534E] leading-relaxed flex-1">
                          {item.summary}
                        </p>

                        <div className="mt-5 pt-3 border-t border-[#ECE8DF] flex items-center justify-between text-xs text-[#57534E]">
                          <span className="font-mono tabular-nums">0.00% Necessary</span>
                          <span className="font-medium text-[#1A1917] group-hover:text-[#005FCC] group-hover:underline underline-offset-2">
                            Inspect Plate
                          </span>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* Section 03: Official Bug Ball Calibration Chamber */}
        <SpecimenChamber />

        {/* Section 04: Citizen Filing Desk */}
        <FilingDesk
          nextLocalNumber={localInventions.length + 1}
          onFileInvention={handleFileInvention}
        />
      </main>

      {/* Clean Institutional Footer */}
      <footer className="border-t border-[#DDD8CE] bg-[#ECE8DF]/55 py-12">
        <div className="max-w-[1160px] mx-auto px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-8 border-b border-[#D6D0C4]">
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <svg width="24" height="24" viewBox="0 0 32 32" aria-hidden="true">
                  <BugBallSvg cx={16} cy={16} r={14} showShadow={false} uid="footer" lighting="flat" />
                </svg>
                <span className="font-serif text-xl font-bold text-[#1A1917]">
                  {CURRENT_RELEASE_CODE}
                </span>
              </div>
              <p className="text-sm text-[#57534E]">
                {MANDATORY_MOTTOS.department} · Release 003 of 000–999
              </p>
              <p className="font-serif italic text-2xl font-semibold text-[#005FCC] pt-1">
                {MANDATORY_MOTTOS.phrase}
              </p>
            </div>

            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap items-center gap-6 text-sm text-[#57534E]"
            >
              <a href="#top" className="hover:text-[#1A1917] hover:underline underline-offset-4">
                Top
              </a>
              <a href="#series" className="hover:text-[#1A1917] hover:underline underline-offset-4">
                Series 000–999
              </a>
              <a href="#catalogue" className="hover:text-[#1A1917] hover:underline underline-offset-4">
                Catalogue
              </a>
              <a href="#specimen" className="hover:text-[#1A1917] hover:underline underline-offset-4">
                Bug Ball
              </a>
              <a href="#submit" className="hover:text-[#1A1917] hover:underline underline-offset-4">
                Draft Patent
              </a>
            </nav>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#57534E]">
            <span>
              Zero tracking · Zero analytics · Zero accounts · Zero payments · Free tier only
            </span>
            <span className="font-mono">
              CSS & Inline SVG · No raster images
            </span>
          </div>
        </div>
      </footer>

      {/* Accession Detail Modal */}
      <PatentDrawer
        invention={activeInvention}
        stamp={activeInvention ? stamps[activeInvention.id] : undefined}
        onClose={() => setActiveInventionId(null)}
        onNavigate={handleNavigateDrawer}
        onStamp={handleStamp}
        onDeleteLocal={handleDeleteLocal}
      />
    </div>
  );
}
