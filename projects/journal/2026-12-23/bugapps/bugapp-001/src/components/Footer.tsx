import { DashedSlugMini } from './DashedSlugSvg';

export function Footer() {
  return (
    <footer className="dashed-border-top bg-white">
      <div className="mx-auto max-w-[1200px] px-6 py-12 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <span className="font-display text-lg font-bold tracking-tight text-[#111315]">
                BUGAPP-001
              </span>
              <DashedSlugMini className="h-5 w-10 text-[#0080FF]" />
            </div>
            <p className="mt-1.5 text-sm text-[#58606B]">
              The dashed slug (Mia&apos;s bugapp-001) · Edition 001 of 000–999
            </p>
            <p className="mt-2 font-display text-base font-bold text-[#0080FF]">
              Bugs are free !!!
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#58606B]"
          >
            <a href="#top" className="hover:text-[#111315] transition-colors whitespace-nowrap">
              Top
            </a>
            <a href="#playground" className="hover:text-[#111315] transition-colors whitespace-nowrap">
              Playground
            </a>
            <a href="#the-slug" className="hover:text-[#111315] transition-colors whitespace-nowrap">
              The Slug
            </a>
            <a href="#bug-ball" className="hover:text-[#111315] transition-colors whitespace-nowrap">
              Bug Ball
            </a>
            <a href="#series" className="hover:text-[#111315] transition-colors whitespace-nowrap">
              Series 000–999
            </a>
          </nav>
        </div>

        <div className="mt-8 pt-6 dashed-border-top flex flex-col gap-2 text-xs text-[#58606B] sm:flex-row sm:items-center sm:justify-between">
          <span>
            No tracking · No analytics · No accounts · No sign-in · No payments
          </span>
          <span className="font-mono tabular-nums">
            BUGAPP-001 · Free tier only
          </span>
        </div>
      </div>
    </footer>
  );
}
