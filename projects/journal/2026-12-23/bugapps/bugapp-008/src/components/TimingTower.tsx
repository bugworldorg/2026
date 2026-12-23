import { RACER_PROFILES, formatLapTime, type RaceEvent, type RacerState } from '../lib/racers';

interface TimingTowerProps {
  racers: RacerState[];
  selectedRacerId: string;
  onSelectRacer: (id: string) => void;
  fastestLapId: string | null;
  events: RaceEvent[];
}

export function TimingTower({
  racers,
  selectedRacerId,
  onSelectRacer,
  fastestLapId,
  events,
}: TimingTowerProps) {
  const ordered = [...racers].sort((a, b) => a.position - b.position);
  const leaderProgress = ordered[0]?.progress ?? 0;

  return (
    <aside className="flex h-full flex-col rounded-xl border border-[#D6DBD3] bg-white">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#D6DBD3] px-4 py-3">
        <div>
          <h2 className="font-display text-lg font-bold tracking-tight text-[#141A17]">
            Live Timing Tower
          </h2>
          <p className="text-xs text-[#525D57]">Click any row to follow or pilot</p>
        </div>
        <span className="font-mono-num text-xs font-medium text-[#525D57]">
          8 racers
        </span>
      </div>

      {/* Column headings */}
      <div className="grid grid-cols-[28px_minmax(0,1fr)_40px_58px_54px] items-center gap-2 border-b border-[#E5E9E2] bg-[#F8F9F7] px-4 py-2 text-xs font-medium text-[#525D57]">
        <span>Pos</span>
        <span>Racer</span>
        <span className="text-right">Lap</span>
        <span className="text-right">Gap</span>
        <span className="text-right">Best</span>
      </div>

      {/* Rows */}
      <div className="divide-y divide-[#EBEEE8]">
        {ordered.map((r) => {
          const prof = RACER_PROFILES.find((p) => p.id === r.id);
          if (!prof) return null;
          const isSelected = r.id === selectedRacerId;
          const isFastest = r.id === fastestLapId;
          const gapLaps = Math.max(0, leaderProgress - r.progress);
          const gapSeconds = gapLaps * 11.4; // approximate gap conversion at 1x pace

          return (
            <button
              key={r.id}
              type="button"
              onClick={() => onSelectRacer(r.id)}
              className={`grid w-full grid-cols-[28px_minmax(0,1fr)_40px_58px_54px] items-center gap-2 px-4 py-2.5 text-left transition-colors ${
                isSelected ? 'bg-[#0080FF]/10' : 'hover:bg-[#F4F6F2]'
              }`}
            >
              {/* Position + accessible delta */}
              <div className="font-mono-num text-sm font-semibold text-[#141A17]">
                {r.position}
              </div>

              {/* Racer identity swatch */}
              <div className="flex min-w-0 items-center gap-2">
                <span
                  className="h-3 w-3 shrink-0 rounded-full"
                  style={{ backgroundColor: prof.color }}
                  aria-hidden="true"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <span className="font-mono-num text-xs text-[#525D57]">{prof.number}</span>
                    <span className="truncate text-sm font-semibold text-[#141A17]">
                      {prof.name}
                    </span>
                    {isFastest && (
                      <span className="font-mono-num text-[11px] font-semibold text-[#15803D]">
                        FL
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px] text-[#525D57]">
                    <span className="font-mono-num">{r.displaySpeedKmh} km/h</span>
                    {r.isBoosting && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-medium text-[#0080FF]">Boost</span>
                      </>
                    )}
                    {!r.isBoosting && r.draftingBehind && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>Draft</span>
                      </>
                    )}
                    {!r.isBoosting && !r.draftingBehind && r.rankDelta !== 0 && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono-num">
                          {r.rankDelta > 0 ? `▲${r.rankDelta}` : `▼${Math.abs(r.rankDelta)}`}
                        </span>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* Lap */}
              <span className="font-mono-num text-right text-xs font-medium text-[#141A17]">
                {r.lap}
              </span>

              {/* Gap */}
              <span className="font-mono-num text-right text-xs text-[#525D57]">
                {r.position === 1 ? 'Lead' : `+${gapSeconds.toFixed(1)}s`}
              </span>

              {/* Best lap */}
              <span
                className={`font-mono-num text-right text-xs ${
                  isFastest ? 'font-semibold text-[#15803D]' : 'text-[#525D57]'
                }`}
              >
                {formatLapTime(r.bestLapTime)}
              </span>
            </button>
          );
        })}
      </div>

      {/* Compact live commentary feed */}
      <div className="mt-auto border-t border-[#D6DBD3] bg-[#F8F9F7] px-4 py-3">
        <div className="mb-2 flex items-center justify-between">
          <h3 className="text-xs font-semibold text-[#141A17]">Race Notes</h3>
          <span className="font-mono-num text-[11px] text-[#525D57]">Latest updates</span>
        </div>
        <ul className="clean-scroll max-h-32 space-y-1.5 overflow-y-auto pr-1">
          {events.slice(0, 5).map((ev) => (
            <li key={ev.id} className="text-xs leading-snug text-[#39433E]">
              <span className="font-mono-num mr-1.5 font-medium text-[#141A17]">
                L{ev.lap}
              </span>
              {ev.text}
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
