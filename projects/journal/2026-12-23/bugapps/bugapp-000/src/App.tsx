import { useState } from 'react';
import { ArrowDownRight, Check, Copy } from 'lucide-react';
import {
  APP_NAME,
  BUG_BALL_HEX,
  COMPLETION_PERCENT,
  EXACT_MOTTO,
  RELEASED_COUNT,
  SERIES_RANGE,
  SERIES_TOTAL,
} from './constants';
import { BugBallStage } from './components/BugBall';
import { ReleaseProgress } from './components/ReleaseProgress';
import { CatalogMatrix } from './components/CatalogMatrix';

export default function App() {
  const [selectedSlot, setSelectedSlot] = useState<number>(0);
  const [copiedHex, setCopiedHex] = useState<boolean>(false);

  const handleSelectAndScrollToCatalog = (slotIndex: number) => {
    setSelectedSlot(slotIndex);
    const catalogEl = document.getElementById('catalog');
    if (catalogEl) {
      catalogEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleCopyHex = async () => {
    try {
      await navigator.clipboard.writeText(BUG_BALL_HEX);
      setCopiedHex(true);
      window.setTimeout(() => setCopiedHex(false), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts — keep UI calm with no alert
      setCopiedHex(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAFB] text-[#0B0D10]">
      {/* Strict 3-Zone Top Bar */}
      <header className="sticky top-0 z-40 border-b border-[#E5E7EB] bg-[#FAFAFB]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6 lg:px-8">
          {/* Zone 1: Single text wordmark */}
          <a
            href="#overview"
            className="font-display text-lg font-bold tracking-tight text-[#0B0D10] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0080FF]"
          >
            {APP_NAME}
          </a>

          {/* Zone 2: Clean single-line text nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#5B6270]"
          >
            <a
              href="#overview"
              className="hover:text-[#0B0D10] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0080FF]"
            >
              Overview
            </a>
            <a
              href="#progress"
              className="hover:text-[#0B0D10] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0080FF]"
            >
              Progress
            </a>
            <a
              href="#catalog"
              className="hover:text-[#0B0D10] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0080FF]"
            >
              Catalog
            </a>
            <a
              href="#charter"
              className="hover:text-[#0B0D10] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0080FF]"
            >
              Charter
            </a>
          </nav>

          {/* Zone 3: 1 primary action */}
          <a
            href="#catalog"
            className="inline-flex items-center justify-center rounded-sm bg-[#0B0D10] px-4 py-2 text-xs font-medium text-white hover:bg-[#0080FF] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0080FF]"
          >
            View {SERIES_RANGE}
          </a>
        </div>
      </header>

      <main>
        {/* Hero Exhibition Stage */}
        <section id="overview" className="pt-12 pb-16 lg:pt-16 lg:pb-20">
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 lg:items-stretch">
              {/* Left Narrative Column */}
              <div className="lg:col-span-6 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-medium text-[#5B6270] tracking-wide">
                    The first bug · Edition 1 of {SERIES_TOTAL} · Range {SERIES_RANGE}
                  </p>

                  <h1
                    className="mt-5 font-display text-[clamp(3rem,6vw,5rem)] font-bold leading-[0.98] tracking-[-0.03em] text-[#0B0D10]"
                    style={{ textWrap: 'balance' }}
                  >
                    {APP_NAME}
                  </h1>

                  <p className="mt-6 font-display text-[clamp(1.75rem,3.2vw,2.75rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-[#0080FF]">
                    {EXACT_MOTTO}
                  </p>

                  <p className="mt-6 max-w-lg text-base leading-relaxed text-[#4B5563]">
                    The opening release of one thousand numbered BUGAPPs spanning{' '}
                    <span className="font-mono-tabular text-[#0B0D10]">{SERIES_RANGE}</span>.
                    No accounts, no tracking, no analytics, and nothing to pay for.
                  </p>

                  {/* Compact inline progress preview directly inside hero */}
                  <div className="mt-8 max-w-md border-t border-[#E5E7EB] pt-5">
                    <div className="flex items-baseline justify-between gap-4 text-xs">
                      <span className="font-medium text-[#0B0D10]">
                        Series progress toward {SERIES_TOTAL}
                      </span>
                      <span className="font-mono-tabular text-[#5B6270]">
                        {RELEASED_COUNT} of {SERIES_TOTAL} ({COMPLETION_PERCENT.toFixed(1)}%)
                      </span>
                    </div>
                    <div
                      className="mt-2.5 h-2 w-full overflow-hidden rounded-sm bg-[#E9ECEF]"
                      aria-hidden="true"
                    >
                      <div
                        className="h-full bg-[#0080FF]"
                        style={{ width: `${COMPLETION_PERCENT}%`, minWidth: '4px' }}
                      />
                    </div>
                    <div className="mt-1.5 flex items-center justify-between font-mono-tabular text-[11px] text-[#5B6270]">
                      <span>000</span>
                      <span>999</span>
                    </div>
                  </div>
                </div>

                {/* Primary Hero Actions */}
                <div className="mt-10 flex flex-wrap items-center gap-5">
                  <button
                    type="button"
                    onClick={() => handleSelectAndScrollToCatalog(0)}
                    className="inline-flex items-center gap-2 rounded-sm bg-[#0080FF] px-5 py-3 text-sm font-medium text-white hover:bg-[#0070E0] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0080FF]"
                  >
                    <span>Inspect {SERIES_RANGE} catalog</span>
                    <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <a
                    href="#progress"
                    className="text-sm font-medium text-[#0B0D10] underline decoration-[#C5CAD3] underline-offset-4 hover:decoration-[#0B0D10] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0080FF]"
                  >
                    View release tally
                  </a>
                </div>
              </div>

              {/* Right Matte Bug Ball Stage */}
              <div className="lg:col-span-6">
                <BugBallStage />
              </div>
            </div>

            {/* Full-Width 4-Column Archival Spec Strip */}
            <dl className="mt-12 grid grid-cols-2 gap-y-6 gap-x-6 border-t border-b border-[#E5E7EB] py-6 sm:grid-cols-4 sm:gap-x-0 sm:divide-x sm:divide-[#E5E7EB]">
              <div className="sm:pr-6">
                <dt className="text-xs text-[#5B6270]">Release tally</dt>
                <dd className="mt-1.5 font-mono-tabular text-lg font-medium text-[#0B0D10]">
                  {RELEASED_COUNT} of {SERIES_TOTAL}
                </dd>
              </div>
              <div className="sm:px-6">
                <dt className="text-xs text-[#5B6270]">Numbering range</dt>
                <dd className="mt-1.5 font-mono-tabular text-lg font-medium text-[#0B0D10]">
                  {SERIES_RANGE}
                </dd>
              </div>
              <div className="sm:px-6">
                <dt className="text-xs text-[#5B6270]">Completion</dt>
                <dd className="mt-1.5 font-mono-tabular text-lg font-medium text-[#0080FF]">
                  {COMPLETION_PERCENT.toFixed(1)}%
                </dd>
              </div>
              <div className="sm:pl-6">
                <dt className="text-xs text-[#5B6270]">Price &amp; privacy</dt>
                <dd className="mt-1.5 text-lg font-medium text-[#0B0D10]">
                  Free, zero tracking
                </dd>
              </div>
            </dl>
          </div>
        </section>

        {/* Release Progress & Magnified Decade Section */}
        <ReleaseProgress onSelectSlot={handleSelectAndScrollToCatalog} />

        {/* Interactive 000-999 Catalog Matrix */}
        <CatalogMatrix
          selectedSlot={selectedSlot}
          onSelectSlot={setSelectedSlot}
        />

        {/* Editorial Monograph & Charter Section */}
        <section
          id="charter"
          className="border-t border-[#E5E7EB] bg-white py-20 lg:py-24"
        >
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
              {/* Left Essay Column */}
              <div className="lg:col-span-6">
                <p className="text-xs font-medium tracking-wide text-[#5B6270]">
                  About {APP_NAME}
                </p>
                <h2
                  className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0B0D10]"
                  style={{ textWrap: 'balance' }}
                >
                  The first bug
                </h2>

                <div className="mt-6 max-w-prose space-y-5 text-[15px] leading-[1.7] text-[#3F4652]">
                  <p>
                    <strong className="font-semibold text-[#0B0D10]">{APP_NAME}</strong>{' '}
                    marks the starting index of a simple thousand-part series numbered{' '}
                    <span className="font-mono-tabular text-[#0B0D10]">{SERIES_RANGE}</span>.
                    Zero comes first, making this release <span className="font-mono-tabular text-[#0B0D10]">1 of 1000</span>.
                  </p>
                  <p>
                    Every Bug Ball in this visual study is intentionally spare: a single
                    smooth matte sphere in pure <span className="font-mono-tabular text-[#0B0D10]">{BUG_BALL_HEX}</span>,
                    with no face, no eyes, no mouth, no arms, and no legs.
                  </p>
                </div>

                {/* Hairline-framed pull quote (no thick left border) */}
                <blockquote className="mt-10 border-t border-b border-[#E5E7EB] py-7">
                  <p className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#0B0D10]">
                    {EXACT_MOTTO}
                  </p>
                  <footer className="mt-2 text-xs text-[#5B6270]">
                    Standing rule for {APP_NAME} and the {SERIES_RANGE} series.
                  </footer>
                </blockquote>
              </div>

              {/* Right Open Charter Definition List */}
              <div className="lg:col-span-6 lg:pt-8">
                <h3 className="text-xs font-medium tracking-wide text-[#5B6270] mb-3">
                  Series charter
                </h3>
                <dl className="divide-y divide-[#E5E7EB] border-t border-b border-[#E5E7EB] text-sm">
                  <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-3 sm:gap-4">
                    <dt className="font-medium text-[#0B0D10]">App title</dt>
                    <dd className="sm:col-span-2 font-mono-tabular text-[#4B5563]">
                      {APP_NAME}
                    </dd>
                  </div>

                  <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-3 sm:gap-4">
                    <dt className="font-medium text-[#0B0D10]">Series range</dt>
                    <dd className="sm:col-span-2 text-[#4B5563]">
                      One thousand BUGAPPs numbered{' '}
                      <span className="font-mono-tabular text-[#0B0D10]">{SERIES_RANGE}</span>{' '}
                      ({RELEASED_COUNT} of {SERIES_TOTAL} released)
                    </dd>
                  </div>

                  <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-3 sm:gap-4">
                    <dt className="font-medium text-[#0B0D10]">Cost</dt>
                    <dd className="sm:col-span-2 text-[#4B5563]">
                      Free tier only. No checkout, no payments, no subscriptions.
                    </dd>
                  </div>

                  <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-3 sm:gap-4">
                    <dt className="font-medium text-[#0B0D10]">Privacy</dt>
                    <dd className="sm:col-span-2 text-[#4B5563]">
                      No tracking, no analytics, no cookies, no user accounts or sign-in.
                    </dd>
                  </div>

                  <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-3 sm:gap-4">
                    <dt className="font-medium text-[#0B0D10]">Bug Ball spec</dt>
                    <dd className="sm:col-span-2 flex flex-wrap items-center justify-between gap-3 text-[#4B5563]">
                      <span className="inline-flex items-center gap-2">
                        <span
                          className="inline-block h-3.5 w-3.5 rounded-full bg-[#0080FF] shrink-0"
                          aria-hidden="true"
                        />
                        <span>Smooth matte {BUG_BALL_HEX}, faceless &amp; limbless</span>
                      </span>
                      <button
                        type="button"
                        onClick={handleCopyHex}
                        className="inline-flex items-center gap-1.5 rounded-sm border border-[#E5E7EB] bg-[#FAFAFB] px-2.5 py-1 font-mono-tabular text-xs text-[#0B0D10] hover:border-[#0080FF] hover:text-[#0080FF] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0080FF]"
                      >
                        {copiedHex ? (
                          <>
                            <Check className="h-3 w-3" aria-hidden="true" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" aria-hidden="true" />
                            <span>Copy hex</span>
                          </>
                        )}
                      </button>
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-[#E5E7EB] bg-[#FAFAFB] py-10">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#5B6270]">
            <span className="font-display text-sm font-bold text-[#0B0D10]">
              {APP_NAME}
            </span>
            <span aria-hidden="true">·</span>
            <span>The first bug</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-tabular">
              {RELEASED_COUNT} of {SERIES_TOTAL} ({SERIES_RANGE})
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-medium text-[#0B0D10]">{EXACT_MOTTO}</span>
          </div>

          <div className="flex items-center gap-5 text-xs text-[#5B6270]">
            <a
              href="#overview"
              className="hover:text-[#0B0D10] transition-colors whitespace-nowrap"
            >
              Back to top
            </a>
            <a
              href="#progress"
              className="hover:text-[#0B0D10] transition-colors whitespace-nowrap"
            >
              Progress
            </a>
            <a
              href="#catalog"
              className="hover:text-[#0B0D10] transition-colors whitespace-nowrap"
            >
              Catalog
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
