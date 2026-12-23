import { SERIES_CODE } from '../data/antennae';

export function Footer() {
  return (
    <footer className="border-t border-[#14181F]/10 bg-[#FFFFFF]">
      <div className="mx-auto max-w-[1200px] px-6 py-12">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="font-display text-2xl font-semibold text-[#14181F]">
              {SERIES_CODE}
            </p>
            <p className="mt-1 text-sm text-[#525B68]">
              The Ministry of Silly Antennae · Release 005 of 000–999
            </p>
            <p className="font-display mt-3 text-lg font-semibold text-[#0080FF]">
              Bugs are free !!!
            </p>
          </div>

          <div className="flex flex-col items-start gap-4 md:items-end">
            <nav
              aria-label="Footer"
              className="flex flex-wrap items-center gap-6 text-sm text-[#525B68]"
            >
              <a href="#top" className="hover:text-[#14181F] hover:underline hover:underline-offset-4">
                Top
              </a>
              <a href="#series" className="hover:text-[#14181F] hover:underline hover:underline-offset-4">
                Series 005
              </a>
              <a href="#catalogue" className="hover:text-[#14181F] hover:underline hover:underline-offset-4">
                Catalogue
              </a>
              <a href="#workshop" className="hover:text-[#14181F] hover:underline hover:underline-offset-4">
                Workshop
              </a>
              <a href="#regulations" className="hover:text-[#14181F] hover:underline hover:underline-offset-4">
                Regulations
              </a>
            </nav>

            <p className="font-mono text-xs text-[#525B68]">
              Pure CSS &amp; SVG · No tracking · No accounts · Free forever
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
