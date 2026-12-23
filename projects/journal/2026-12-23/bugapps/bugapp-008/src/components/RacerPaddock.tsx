import { RACER_PROFILES, formatLapTime, type RacerState } from '../lib/racers';
import { BugBall, RacerBadgeSvg } from './RacerGraphic';

interface RacerPaddockProps {
  racers: RacerState[];
  selectedRacerId: string;
  onSelectRacer: (id: string) => void;
}

function StatBar({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between text-[11px] text-[#525D57]">
        <span>{label}</span>
        <span className="font-mono-num font-medium text-[#141A17]">{value}</span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#E6EAE3]">
        <div
          className="h-full rounded-full transition-transform duration-200"
          style={{
            width: `${Math.max(10, Math.min(100, value))}%`,
            backgroundColor: color,
          }}
        />
      </div>
    </div>
  );
}

export function RacerPaddock({ racers, selectedRacerId, onSelectRacer }: RacerPaddockProps) {
  return (
    <section id="racers" className="border-t border-[#D6DBD3] bg-[#F4F6F2] py-14 sm:py-16">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#525D57]">
              Entry List · Eight Racers · Figure-Eight Specification
            </p>
            <h2
              className="font-display mt-1 text-3xl font-bold tracking-tight text-[#141A17] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Racer Paddock & Official Bug Ball
            </h2>
            <p className="mt-2 text-sm text-[#525D57] sm:text-base">
              Select any entrant to steer lanes, trigger boosts, and track lap splits live on the
              circuit above.
            </p>
          </div>
          <a
            href="#circuit"
            className="whitespace-nowrap shrink-0 self-start text-sm font-medium text-[#0080FF] underline-offset-4 hover:underline md:self-auto"
          >
            Back to live circuit
          </a>
        </div>

        {/* Dedicated Official Bug Ball feature card */}
        <div className="mt-8 grid items-center gap-8 rounded-xl border border-[#D6DBD3] bg-white p-6 sm:p-8 lg:grid-cols-[200px_minmax(0,1fr)]">
          <div className="flex h-44 w-full items-center justify-center rounded-xl bg-[#F4F6F2]">
            {/* Pure smooth matt #0080FF Bug Ball — strictly faceless and limbless */}
            <BugBall size={120} label="Official smooth matt #0080FF Bug Ball" />
          </div>

          <div className="flex flex-col gap-4">
            <div>
              <p className="text-xs font-medium text-[#525D57]">
                Official Emblem & Car #08 · BUGAPP Works
              </p>
              <h3 className="font-display mt-1 text-2xl font-bold tracking-tight text-[#141A17] sm:text-3xl">
                The Bug Ball
              </h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#525D57]">
                A pure smooth matt ball in exact color{' '}
                <span className="font-mono-num font-semibold text-[#141A17]">#0080FF</span>.
                Completely faceless and limbless — zero eyes, zero mouth, zero arms, zero legs, and
                zero surface gloss. Built purely for endless momentum around the Infinity Grand Prix.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-[#E5E9E2] pt-4 text-xs">
              <div className="flex items-center gap-2">
                <span className="inline-block h-4 w-4 rounded-full bg-[#0080FF]" aria-hidden="true" />
                <span className="text-[#525D57]">Color</span>
                <span className="font-mono-num font-semibold text-[#141A17]">#0080FF</span>
              </div>
              <div>
                <span className="text-[#525D57]">Finish </span>
                <span className="font-semibold text-[#141A17]">Smooth matt</span>
              </div>
              <div>
                <span className="text-[#525D57]">Form </span>
                <span className="font-semibold text-[#141A17]">Faceless · Limbless</span>
              </div>
              <div>
                <span className="text-[#525D57]">Entry </span>
                <span className="font-semibold text-[#141A17]">Bugs are free !!!</span>
              </div>
            </div>
          </div>
        </div>

        {/* 8-racer grid */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {RACER_PROFILES.map((profile) => {
            const state = racers.find((r) => r.id === profile.id);
            const isSelected = profile.id === selectedRacerId;
            return (
              <button
                key={profile.id}
                type="button"
                onClick={() => onSelectRacer(profile.id)}
                className={`flex flex-col rounded-xl border p-5 text-left transition-colors ${
                  isSelected
                    ? 'border-[#0080FF] bg-white ring-1 ring-[#0080FF]/40'
                    : 'border-[#D6DBD3] bg-white hover:border-[#141A17]'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-mono-num text-xs text-[#525D57]">
                      No. {profile.number} · {isSelected ? 'Selected' : `P${state?.position ?? '-'}`}
                    </p>
                    <h3 className="font-display mt-0.5 text-xl font-bold tracking-tight text-[#141A17]">
                      {profile.name}
                    </h3>
                    <p className="text-xs text-[#525D57]">{profile.team}</p>
                  </div>
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg bg-[#F4F6F2]">
                    <RacerBadgeSvg profile={profile} size={46} />
                  </div>
                </div>

                <p className="mt-3 text-xs leading-relaxed text-[#525D57]">{profile.note}</p>

                <div className="mt-4 space-y-2 border-t border-[#EBEEE8] pt-3">
                  <StatBar label="Corner grip" value={profile.cornerGrip} color={profile.color} />
                  <StatBar label="Draft efficiency" value={profile.draftBonus} color={profile.color} />
                  <StatBar label="Boost power" value={profile.boostPower} color={profile.color} />
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[#EBEEE8] pt-3 text-xs">
                  <span className="text-[#525D57]">Best lap</span>
                  <span className="font-mono-num font-semibold text-[#141A17]">
                    {formatLapTime(state?.bestLapTime ?? null)}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
