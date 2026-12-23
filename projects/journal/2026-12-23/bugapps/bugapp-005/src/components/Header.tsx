interface HeaderProps {
  onJumpToWorkshop: () => void;
}

export function Header({ onJumpToWorkshop }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-[#14181F]/10 bg-[#F8F7F4]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-6 py-4">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#top"
          className="font-display whitespace-nowrap shrink-0 text-xl font-semibold tracking-tight text-[#14181F] transition-colors hover:text-[#0080FF]"
        >
          BUGAPP-005
        </a>

        {/* Zone 2: Clean single-line typography navigation links */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-7 text-sm font-medium text-[#525B68] md:flex"
        >
          <a
            href="#series"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#14181F] hover:underline hover:underline-offset-4"
          >
            Series 005
          </a>
          <a
            href="#catalogue"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#14181F] hover:underline hover:underline-offset-4"
          >
            Catalogue
          </a>
          <a
            href="#workshop"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#14181F] hover:underline hover:underline-offset-4"
          >
            Workshop
          </a>
          <a
            href="#regulations"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#14181F] hover:underline hover:underline-offset-4"
          >
            Regulations
          </a>
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="shrink-0">
          <button
            type="button"
            onClick={onJumpToWorkshop}
            className="whitespace-nowrap shrink-0 cursor-pointer rounded-md bg-[#14181F] px-4 py-2 text-sm font-medium text-[#F8F7F4] transition-colors duration-150 hover:bg-[#0080FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0080FF]"
          >
            Design Antenna
          </button>
        </div>
      </div>
    </header>
  );
}
