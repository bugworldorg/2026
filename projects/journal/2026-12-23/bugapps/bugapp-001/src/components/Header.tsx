export function Header() {
  return (
    <header className="sticky top-0 z-40 h-16 bg-[#F6F7F9]/92 backdrop-blur-md dashed-border-bottom">
      <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between gap-8 px-6 lg:px-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="font-display text-lg font-bold tracking-tight text-[#111315] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0080FF] rounded"
        >
          BUGAPP-001
        </a>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#58606B]"
        >
          <a
            href="#the-slug"
            className="hover:text-[#111315] hover:underline underline-offset-4 decoration-dashed decoration-[#0080FF] transition-colors whitespace-nowrap shrink-0"
          >
            The Slug
          </a>
          <a
            href="#playground"
            className="hover:text-[#111315] hover:underline underline-offset-4 decoration-dashed decoration-[#0080FF] transition-colors whitespace-nowrap shrink-0"
          >
            Playground
          </a>
          <a
            href="#bug-ball"
            className="hover:text-[#111315] hover:underline underline-offset-4 decoration-dashed decoration-[#0080FF] transition-colors whitespace-nowrap shrink-0"
          >
            Bug Ball
          </a>
          <a
            href="#series"
            className="hover:text-[#111315] hover:underline underline-offset-4 decoration-dashed decoration-[#0080FF] transition-colors whitespace-nowrap shrink-0"
          >
            Series
          </a>
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center shrink-0">
          <a
            href="#playground"
            className="inline-flex items-center justify-center rounded-lg bg-[#111315] px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#0080FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0080FF] whitespace-nowrap shrink-0"
          >
            Play Now
          </a>
        </div>
      </div>
    </header>
  );
}
