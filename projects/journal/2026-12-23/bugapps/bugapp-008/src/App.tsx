import { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Flag,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
  Zap,
} from 'lucide-react';
import { InfinityCircuit, type TrackMood } from './components/InfinityCircuit';
import { LapChart } from './components/LapChart';
import { BugBall } from './components/RacerGraphic';
import { RacerPaddock } from './components/RacerPaddock';
import { SeriesIndex } from './components/SeriesIndex';
import { TimingTower } from './components/TimingTower';
import { useRaceSimulation } from './hooks/useRaceSimulation';
import {
  RACER_PROFILES,
  formatLapTime,
  formatRaceClock,
} from './lib/racers';

const SPEED_OPTIONS = [0.5, 1, 2, 4] as const;

export default function App() {
  const {
    snapshot,
    isRunning,
    speedMultiplier,
    setSpeedMultiplier,
    selectedRacerId,
    setSelectedRacerId,
    cautionActive,
    setCautionActive,
    soundEnabled,
    setSoundEnabled,
    toggleRunning,
    triggerBoost,
    shiftLane,
    resetRace,
    resetRecords,
  } = useRaceSimulation();

  const [mood, setMood] = useState<TrackMood>('daylight');
  const [showGuides, setShowGuides] = useState(true);
  const [showLabels, setShowLabels] = useState(true);
  const [showSectors, setShowSectors] = useState(true);

  const selectedRacer =
    snapshot.racers.find((r) => r.id === selectedRacerId) ?? snapshot.racers[0];
  const selectedProfile =
    RACER_PROFILES.find((p) => p.id === selectedRacer.id) ?? RACER_PROFILES[0];

  const orderedRacers = [...snapshot.racers].sort((a, b) => a.position - b.position);
  const leaderRacer = orderedRacers[0];
  const leaderProfile =
    RACER_PROFILES.find((p) => p.id === leaderRacer.id) ?? RACER_PROFILES[0];

  const canBoost = selectedRacer.boostEnergy >= 22 && !selectedRacer.isBoosting;
  const laneNames = ['Inner', 'Center', 'Outer'] as const;

  return (
    <div id="top" className="min-h-screen bg-[#F4F6F2] text-[#141A17]">
      {/* Strict 3-zone Top Navigation Bar */}
      <header className="sticky top-0 z-30 border-b border-[#D6DBD3] bg-[#F4F6F2]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#top"
            className="font-display text-2xl font-extrabold tracking-tight text-[#141A17] whitespace-nowrap shrink-0"
          >
            BUGAPP-008
          </a>

          {/* Zone 2: 4 concise single-line nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-[#525D57]"
          >
            <a
              href="#circuit"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#141A17] underline-offset-4 hover:underline"
            >
              Circuit
            </a>
            <a
              href="#leaderboard"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#141A17] underline-offset-4 hover:underline"
            >
              Leaderboard
            </a>
            <a
              href="#racers"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#141A17] underline-offset-4 hover:underline"
            >
              Racers
            </a>
            <a
              href="#series"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#141A17] underline-offset-4 hover:underline"
            >
              Series 000–999
            </a>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={toggleRunning}
              className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-[#0080FF] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#006FE0]"
            >
              {isRunning ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              {isRunning ? 'Pause Race' : 'Start Race'}
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* Hero Band: BUGAPP-008 + The Infinity Grand Prix + Prominent "Bugs are free !!!" */}
        <section className="paper-grid border-b border-[#D6DBD3] bg-white">
          <div className="mx-auto max-w-[1280px] px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <p className="text-xs font-medium text-[#525D57]">
                  Release 008 of 000–999 <span aria-hidden="true">·</span> The Infinity Grand Prix{' '}
                  <span aria-hidden="true">·</span> Endless Figure-Eight Circuit
                </p>
                <div className="mt-2 flex items-baseline gap-4">
                  <h1
                    className="font-display text-5xl font-extrabold leading-[0.95] tracking-tight text-[#141A17] sm:text-6xl"
                    style={{ textWrap: 'balance' }}
                  >
                    BUGAPP-008
                  </h1>
                  <span className="font-display text-2xl font-bold tracking-tight text-[#525D57] sm:text-3xl">
                    The Infinity Grand Prix
                  </span>
                </div>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#525D57] sm:text-base">
                  Eight racers chase each other around an endless figure-eight bridge circuit.
                  Switch lanes, catch slipstreams, hit apex boost strips, and follow the smooth
                  matt #0080FF Bug Ball.
                </p>
              </div>

              {/* Prominent "Bugs are free !!!" showcase paired with official smooth matt #0080FF Bug Ball */}
              <div className="flex shrink-0 items-center gap-5 rounded-xl border border-[#D6DBD3] bg-[#F4F6F2] px-6 py-5">
                <BugBall
                  size={68}
                  className="shrink-0"
                  label="Official smooth matt #0080FF Bug Ball"
                />
                <div>
                  <p className="font-display text-3xl font-extrabold leading-none tracking-tight text-[#141A17] sm:text-4xl">
                    Bugs are free !!!
                  </p>
                  <p className="mt-2 text-xs text-[#525D57]">
                    No accounts <span aria-hidden="true">·</span> No tracking{' '}
                    <span aria-hidden="true">·</span> No checkout
                  </p>
                  <p className="font-mono-num mt-0.5 text-xs font-medium text-[#0080FF]">
                    BUGAPP-008 · Slot 9 / 1,000
                  </p>
                </div>
              </div>
            </div>
          </div>
          {/* Thin crisp checkered motorsport edge */}
          <div className="checkered-strip-sm h-2.5 w-full border-t border-[#D6DBD3]" aria-hidden="true" />
        </section>

        {/* Central Focal Arena: Infinity Circuit + Live Timing Tower */}
        <section id="circuit" className="py-8 sm:py-10">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
            {/* Compact Workspace Toolbar above the circuit */}
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#D6DBD3] bg-white px-4 py-3">
              {/* Left: Speed & playback controls */}
              <div className="flex flex-wrap items-center gap-2">
                <div
                  className="flex items-center gap-1 rounded-lg bg-[#F4F6F2] p-1"
                  role="group"
                  aria-label="Race speed"
                >
                  {SPEED_OPTIONS.map((spd) => (
                    <button
                      key={spd}
                      type="button"
                      onClick={() => setSpeedMultiplier(spd)}
                      className={`font-mono-num whitespace-nowrap shrink-0 rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
                        speedMultiplier === spd
                          ? 'bg-white text-[#141A17] shadow-sm'
                          : 'text-[#525D57] hover:text-[#141A17]'
                      }`}
                    >
                      {spd}×
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setCautionActive((c) => !c)}
                  className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                    cautionActive
                      ? 'border-[#D97706] bg-[#FEF3C7] text-[#92400E]'
                      : 'border-[#D6DBD3] bg-white text-[#141A17] hover:border-[#141A17]'
                  }`}
                >
                  <Flag className="h-3.5 w-3.5" />
                  {cautionActive ? 'Caution On' : 'Caution'}
                </button>

                <button
                  type="button"
                  onClick={resetRace}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-[#D6DBD3] bg-white px-3 py-1.5 text-xs font-medium text-[#141A17] transition-colors hover:border-[#141A17]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset Heat
                </button>
              </div>

              {/* Right: Lighting mood & overlay toggles */}
              <div className="flex flex-wrap items-center gap-2">
                <div
                  className="flex items-center gap-1 rounded-lg bg-[#F4F6F2] p-1"
                  role="group"
                  aria-label="Circuit lighting"
                >
                  {(['daylight', 'golden', 'floodlight'] as const).map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setMood(m)}
                      className={`whitespace-nowrap shrink-0 rounded-md px-2.5 py-1 text-xs font-medium capitalize transition-colors ${
                        mood === m
                          ? 'bg-white text-[#141A17] shadow-sm'
                          : 'text-[#525D57] hover:text-[#141A17]'
                      }`}
                    >
                      {m === 'floodlight' ? 'Night' : m}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setShowGuides((v) => !v)}
                  className={`whitespace-nowrap shrink-0 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                    showGuides
                      ? 'border-[#141A17] bg-[#141A17] text-white'
                      : 'border-[#D6DBD3] bg-white text-[#525D57] hover:text-[#141A17]'
                  }`}
                >
                  Lines
                </button>
                <button
                  type="button"
                  onClick={() => setShowLabels((v) => !v)}
                  className={`whitespace-nowrap shrink-0 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                    showLabels
                      ? 'border-[#141A17] bg-[#141A17] text-white'
                      : 'border-[#D6DBD3] bg-white text-[#525D57] hover:text-[#141A17]'
                  }`}
                >
                  Numbers
                </button>
                <button
                  type="button"
                  onClick={() => setShowSectors((v) => !v)}
                  className={`whitespace-nowrap shrink-0 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                    showSectors
                      ? 'border-[#141A17] bg-[#141A17] text-white'
                      : 'border-[#D6DBD3] bg-white text-[#525D57] hover:text-[#141A17]'
                  }`}
                >
                  Sectors
                </button>
                <button
                  type="button"
                  onClick={() => setSoundEnabled((v) => !v)}
                  aria-label={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
                  className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                    soundEnabled
                      ? 'border-[#0080FF] bg-[#0080FF]/10 text-[#0080FF]'
                      : 'border-[#D6DBD3] bg-white text-[#525D57] hover:text-[#141A17]'
                  }`}
                >
                  {soundEnabled ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
                  {soundEnabled ? 'Sound On' : 'Muted'}
                </button>
              </div>
            </div>

            {/* 2-Column Main Arena: Infinity Circuit + Timing Tower */}
            <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_350px] lg:items-stretch">
              <div className="flex flex-col gap-4">
                <InfinityCircuit
                  racers={snapshot.racers}
                  profiles={RACER_PROFILES}
                  selectedRacerId={selectedRacerId}
                  onSelectRacer={setSelectedRacerId}
                  showGuides={showGuides}
                  showLabels={showLabels}
                  showSectors={showSectors}
                  mood={mood}
                  cautionActive={cautionActive}
                />

                {/* Active Pilot Controls Bar below the SVG circuit */}
                <div className="flex flex-col gap-4 rounded-xl border border-[#D6DBD3] bg-white px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-3">
                    {selectedProfile.isBugBall ? (
                      <BugBall size={38} label="Selected Bug Ball racer" />
                    ) : (
                      <span
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-mono-num text-xs font-bold text-white"
                        style={{ backgroundColor: selectedProfile.color }}
                      >
                        {selectedProfile.number}
                      </span>
                    )}
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-display text-xl font-bold leading-none text-[#141A17]">
                          {selectedProfile.name}
                        </span>
                        <span className="font-mono-num text-xs font-semibold text-[#525D57]">
                          P{selectedRacer.position} · Lap {selectedRacer.lap + 1}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-[#525D57]">
                        <span className="font-mono-num">{selectedRacer.displaySpeedKmh} km/h</span>
                        <span aria-hidden="true"> · </span>
                        <span>{laneNames[selectedRacer.laneIndex]} lane</span>
                        <span aria-hidden="true"> · </span>
                        <span>Keys: ↑/↓ lane, Space boost</span>
                      </p>
                    </div>
                  </div>

                  {/* Interactive lane switch + boost meter & trigger */}
                  <div className="flex flex-wrap items-center gap-2.5">
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => shiftLane(-1)}
                        disabled={selectedRacer.laneIndex === 0}
                        className="inline-flex min-h-[40px] items-center gap-1 whitespace-nowrap shrink-0 rounded-lg border border-[#D6DBD3] bg-[#F8F9F7] px-3 text-xs font-medium text-[#141A17] transition-colors hover:border-[#141A17] disabled:cursor-not-allowed disabled:opacity-45"
                      >
                        <ChevronLeft className="h-3.5 w-3.5" />
                        Inner
                      </button>
                      <button
                        type="button"
                        onClick={() => shiftLane(1)}
                        disabled={selectedRacer.laneIndex === 2}
                        className="inline-flex min-h-[40px] items-center gap-1 whitespace-nowrap shrink-0 rounded-lg border border-[#D6DBD3] bg-[#F8F9F7] px-3 text-xs font-medium text-[#141A17] transition-colors hover:border-[#141A17] disabled:cursor-not-allowed disabled:opacity-45"
                      >
                        Outer
                        <ChevronRight className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <div className="flex items-center gap-2.5 pl-1">
                      <div className="w-24">
                        <div className="mb-1 flex justify-between text-[11px] text-[#525D57]">
                          <span>Boost</span>
                          <span className="font-mono-num font-medium text-[#141A17]">
                            {Math.round(selectedRacer.boostEnergy)}%
                          </span>
                        </div>
                        <div className="h-2 w-full overflow-hidden rounded-full bg-[#E5E9E2]">
                          <div
                            className="h-full rounded-full transition-all duration-100"
                            style={{
                              width: `${Math.round(selectedRacer.boostEnergy)}%`,
                              backgroundColor: selectedProfile.isBugBall ? '#0080FF' : selectedProfile.color,
                            }}
                          />
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => triggerBoost()}
                        disabled={!canBoost}
                        className="inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-[#141A17] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#0080FF] disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        <Zap className="h-3.5 w-3.5" />
                        {selectedRacer.isBoosting ? 'Boosting' : 'Boost'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Live Timing Tower */}
              <TimingTower
                racers={snapshot.racers}
                selectedRacerId={selectedRacerId}
                onSelectRacer={setSelectedRacerId}
                fastestLapId={snapshot.fastestLap?.racerId ?? null}
                events={snapshot.events}
              />
            </div>

            {/* Full-width 4-Column Race Summary & Local Records Strip */}
            <div className="mt-5 grid gap-4 rounded-xl border border-[#D6DBD3] bg-white p-5 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <div className="text-xs text-[#525D57]">Race clock · Current lap</div>
                <div className="font-mono-num mt-1 flex items-baseline gap-2">
                  <span className="text-2xl font-bold text-[#141A17]">
                    {formatRaceClock(snapshot.clock)}
                  </span>
                  <span className="text-xs text-[#525D57]">Lap {snapshot.leadLap}</span>
                </div>
              </div>

              <div>
                <div className="text-xs text-[#525D57]">Combined laps completed</div>
                <div className="font-mono-num mt-1 text-2xl font-bold text-[#141A17]">
                  {snapshot.totalLapsCompleted}
                </div>
              </div>

              <div>
                <div className="text-xs text-[#525D57]">Session fastest lap</div>
                <div className="font-mono-num mt-1 flex items-baseline gap-2">
                  <span className="text-2xl font-bold text-[#15803D]">
                    {snapshot.fastestLap ? formatLapTime(snapshot.fastestLap.time) : '--.--'}
                  </span>
                  {snapshot.fastestLap && (
                    <span className="truncate text-xs text-[#525D57]">
                      #{snapshot.fastestLap.number} {snapshot.fastestLap.name}
                    </span>
                  )}
                </div>
              </div>

              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="text-xs text-[#525D57]">Saved browser best</div>
                  <div className="font-mono-num mt-1 flex items-baseline gap-2">
                    <span className="text-2xl font-bold text-[#141A17]">
                      {formatLapTime(snapshot.records.bestLapTime)}
                    </span>
                    <span className="text-xs text-[#525D57]">
                      {snapshot.records.topSpeedKmh > 0
                        ? `${snapshot.records.topSpeedKmh} km/h`
                        : 'Local only'}
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={resetRecords}
                  className="whitespace-nowrap shrink-0 text-xs font-medium text-[#525D57] underline-offset-4 hover:text-[#D93829] hover:underline"
                >
                  Clear
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Detailed Standings Table & Lap Split Chart */}
        <section id="leaderboard" className="border-t border-[#D6DBD3] bg-white py-14 sm:py-16">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-medium text-[#525D57]">
                  Timing Classification · Endless Heat
                </p>
                <h2
                  className="font-display mt-1 text-3xl font-bold tracking-tight text-[#141A17] sm:text-4xl"
                  style={{ textWrap: 'balance' }}
                >
                  Leaderboard & Lap Comparison
                </h2>
              </div>
              <p className="font-mono-num text-xs text-[#525D57]">
                Leader: #{leaderProfile.number} {leaderProfile.name} · Lap {leaderRacer.lap + 1}
              </p>
            </div>

            <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:items-start">
              {/* Full classification table */}
              <div className="overflow-x-auto rounded-xl border border-[#D6DBD3]">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#D6DBD3] bg-[#F8F9F7] text-xs font-semibold text-[#525D57]">
                      <th className="px-4 py-3">Pos</th>
                      <th className="px-4 py-3">No.</th>
                      <th className="px-4 py-3">Racer</th>
                      <th className="px-4 py-3 text-right">Laps</th>
                      <th className="px-4 py-3 text-right">Last Lap</th>
                      <th className="px-4 py-3 text-right">Best Lap</th>
                      <th className="px-4 py-3 text-right">Top Speed</th>
                      <th className="px-4 py-3 text-right">Passes</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EBEEE8] bg-white">
                    {orderedRacers.map((r) => {
                      const prof = RACER_PROFILES.find((p) => p.id === r.id);
                      if (!prof) return null;
                      const isSelected = r.id === selectedRacerId;
                      const isFastest = snapshot.fastestLap?.racerId === r.id;
                      return (
                        <tr
                          key={r.id}
                          onClick={() => setSelectedRacerId(r.id)}
                          className={`cursor-pointer transition-colors ${
                            isSelected ? 'bg-[#0080FF]/10' : 'hover:bg-[#F8F9F7]'
                          }`}
                        >
                          <td className="font-mono-num px-4 py-3 font-semibold text-[#141A17]">
                            {r.position}
                          </td>
                          <td className="font-mono-num px-4 py-3 text-[#525D57]">
                            {prof.number}
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-2">
                              <span
                                className="h-2.5 w-2.5 shrink-0 rounded-full"
                                style={{ backgroundColor: prof.color }}
                                aria-hidden="true"
                              />
                              <span className="font-semibold text-[#141A17]">{prof.name}</span>
                              {isFastest && (
                                <span className="font-mono-num text-[11px] font-semibold text-[#15803D]">
                                  FL
                                </span>
                              )}
                            </div>
                          </td>
                          <td className="font-mono-num px-4 py-3 text-right text-[#141A17]">
                            {r.lap}
                          </td>
                          <td className="font-mono-num px-4 py-3 text-right text-[#525D57]">
                            {formatLapTime(r.lastLapTime)}
                          </td>
                          <td
                            className={`font-mono-num px-4 py-3 text-right ${
                              isFastest ? 'font-semibold text-[#15803D]' : 'text-[#141A17]'
                            }`}
                          >
                            {formatLapTime(r.bestLapTime)}
                          </td>
                          <td className="font-mono-num px-4 py-3 text-right text-[#525D57]">
                            {r.topSpeedKmh} km/h
                          </td>
                          <td className="font-mono-num px-4 py-3 text-right text-[#525D57]">
                            {r.overtakes}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Lap Split Comparison SVG Chart */}
              <div className="rounded-xl border border-[#D6DBD3] bg-white p-5">
                <div className="mb-4 flex items-center justify-between gap-2">
                  <div>
                    <h3 className="font-display text-xl font-bold text-[#141A17]">
                      Recent Lap Pace
                    </h3>
                    <p className="text-xs text-[#525D57]">
                      Lower seconds indicate faster loops around the infinity circuit.
                    </p>
                  </div>
                </div>
                <LapChart
                  selectedRacer={selectedRacer}
                  selectedProfile={selectedProfile}
                  leaderRacer={leaderRacer}
                  leaderProfile={leaderProfile}
                />

                {/* Sector split readout for the selected racer */}
                <div className="mt-5 border-t border-[#EBEEE8] pt-4">
                  <div className="mb-2 text-xs font-semibold text-[#141A17]">
                    Latest Sector Splits — #{selectedProfile.number} {selectedProfile.name}
                  </div>
                  <div className="grid grid-cols-4 gap-2">
                    {['S1 Bridge', 'S2 East', 'S3 Tunnel', 'S4 West'].map((label, idx) => (
                      <div key={label} className="rounded-lg bg-[#F4F6F2] px-2.5 py-2">
                        <div className="text-[11px] text-[#525D57]">{label}</div>
                        <div className="font-mono-num mt-0.5 text-sm font-semibold text-[#141A17]">
                          {formatLapTime(selectedRacer.sectorSplits[idx])}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Paddock & Official Bug Ball Specification */}
        <RacerPaddock
          racers={snapshot.racers}
          selectedRacerId={selectedRacerId}
          onSelectRacer={setSelectedRacerId}
        />

        {/* Interactive BUGAPP 000–999 Series Index */}
        <SeriesIndex />
      </main>

      {/* Clean Quiet Footer */}
      <footer className="border-t border-[#D6DBD3] bg-[#141A17] text-[#E7EBE5]">
        <div className="checkered-strip-sm h-2.5 w-full opacity-90" aria-hidden="true" />
        <div className="mx-auto flex max-w-[1280px] flex-col gap-6 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div>
            <div className="flex items-center gap-3">
              <BugBall size={26} label="BUGAPP-008 Bug Ball" />
              <span className="font-display text-2xl font-extrabold tracking-tight text-white">
                BUGAPP-008
              </span>
            </div>
            <p className="mt-2 text-sm text-[#B8C2BC]">
              The Infinity Grand Prix <span aria-hidden="true">·</span> Release 008 of 000–999{' '}
              <span aria-hidden="true">·</span>{' '}
              <strong className="font-semibold text-white">Bugs are free !!!</strong>
            </p>
            <p className="mt-1 text-xs text-[#8E9B94]">
              CSS/SVG only · Zero tracking · Zero analytics · Zero accounts · Zero payments
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs font-medium">
            <button
              type="button"
              onClick={resetRecords}
              className="whitespace-nowrap shrink-0 text-[#B8C2BC] underline-offset-4 transition-colors hover:text-white hover:underline"
            >
              Reset Records
            </button>
            <a
              href="#top"
              className="whitespace-nowrap shrink-0 text-white underline-offset-4 hover:underline"
            >
              Back to Top
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
