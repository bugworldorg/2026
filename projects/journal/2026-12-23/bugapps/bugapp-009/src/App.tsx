import { useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { HeroSpecimen } from './components/HeroSpecimen';
import { AnatomyExplorer } from './components/AnatomyExplorer';
import { GaitLab } from './components/GaitLab';
import { BalanceBench } from './components/BalanceBench';
import { LegendBroadsheet } from './components/LegendBroadsheet';
import { SeriesAtlas } from './components/SeriesAtlas';

const NAV_LINKS = [
  { href: '#anatomy', label: 'Anatomy' },
  { href: '#gait', label: 'Gait Lab' },
  { href: '#balance', label: 'Balance' },
  { href: '#legend', label: 'Legend' },
  { href: '#series', label: 'Series' },
];

export default function App() {
  const [gaitStartSignal, setGaitStartSignal] = useState(0);

  const handleJumpToGait = () => {
    setGaitStartSignal((c) => c + 1);
    const el = document.getElementById('gait');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#F8F6F1] text-[#191816]">
      {/* Strict 3-zone top bar: Wordmark — 5 nav links — 1 primary action */}
      <header className="sticky top-0 z-40 border-b border-[#DDD6C8] bg-[#F8F6F1]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-15 max-w-6xl items-center justify-between gap-8 px-6 lg:px-8">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              handleBackToTop();
            }}
            className="whitespace-nowrap shrink-0 font-display text-lg font-semibold tracking-tight text-[#191816] transition-colors hover:text-[#0080FF] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0080FF]"
          >
            BUGAPP-009
          </a>

          <nav
            aria-label="Primary sections"
            className="hidden items-center gap-6 md:flex"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="whitespace-nowrap shrink-0 border-b border-transparent py-1 text-sm font-medium text-[#5C574E] transition-colors duration-150 hover:border-[#0080FF] hover:text-[#191816] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0080FF]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center">
            <button
              type="button"
              onClick={handleJumpToGait}
              className="cursor-pointer whitespace-nowrap shrink-0 rounded-md bg-[#191816] px-4 py-2 text-xs font-medium text-[#FFFFFF] transition-colors duration-150 hover:bg-[#0080FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0080FF]"
            >
              Walk Demo
            </button>
          </div>
        </div>
      </header>

      <main>
        <HeroSpecimen onJumpToGait={handleJumpToGait} />
        <AnatomyExplorer />
        <GaitLab externalStartSignal={gaitStartSignal} />
        <BalanceBench />
        <LegendBroadsheet />
        <SeriesAtlas />
      </main>

      {/* Quiet archival colophon footer */}
      <footer className="bg-[#F8F6F1] py-12">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-6 sm:flex-row sm:items-center lg:px-8">
          <div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="font-display text-lg font-semibold text-[#191816]">
                BUGAPP-009
              </span>
              <span className="text-[#BDB4A4]" aria-hidden="true">·</span>
              <span className="text-sm text-[#5C574E]">The Ninth Leg</span>
              <span className="text-[#BDB4A4]" aria-hidden="true">·</span>
              <span className="font-mono text-xs text-[#5C574E] tabular-nums">
                009 of 000–999
              </span>
            </div>
            <p className="mt-2 font-display text-base font-medium text-[#0080FF]">
              Bugs are free !!!
            </p>
            <p className="mt-1 text-xs text-[#7A7368]">
              CSS and SVG only · No raster images · No tracking, no analytics, no accounts, no billing.
            </p>
          </div>

          <button
            type="button"
            onClick={handleBackToTop}
            className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap shrink-0 rounded-md border border-[#DDD6C8] bg-[#FFFFFF] px-4 py-2 text-xs font-medium text-[#191816] transition-colors hover:border-[#0080FF] hover:text-[#0080FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0080FF]"
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to top</span>
          </button>
        </div>
      </footer>
    </div>
  );
}
