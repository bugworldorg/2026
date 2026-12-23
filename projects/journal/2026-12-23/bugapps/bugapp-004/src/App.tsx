import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Pause, Play, Volume2 } from 'lucide-react';
import {
  MOVEMENTS,
  MUSICIANS,
  SECTIONS,
  type BugMusician,
  type MovementPattern,
  type SectionId,
} from './data/orchestraData';
import { orchestraEngine, type MuteState } from './audio/orchestraEngine';
import { BugBall, BugMusicianSvg, SectionIcon } from './components/BugArtwork';
import { OrchestraStage } from './components/OrchestraStage';
import { SeriesExplorer } from './components/SeriesExplorer';

function clonePattern(pattern: MovementPattern): MovementPattern {
  return {
    strings: [...pattern.strings],
    woodwinds: [...pattern.woodwinds],
    brass: [...pattern.brass],
    percussion: [...pattern.percussion],
  };
}

const DEFAULT_STEP_MIDI: Record<'strings' | 'woodwinds' | 'brass', number[]> = {
  strings: [72, 74, 76, 79, 81, 79, 76, 74, 69, 72, 76, 79, 77, 76, 74, 72],
  woodwinds: [79, 81, 84, 81, 79, 76, 79, 84, 76, 79, 81, 79, 77, 76, 74, 76],
  brass: [48, 55, 52, 55, 45, 52, 48, 55, 43, 50, 48, 55, 50, 55, 48, 43],
};

export default function App() {
  const [movementId, setMovementId] = useState<string>(MOVEMENTS[0].id);
  const movement = useMemo(
    () => MOVEMENTS.find((m) => m.id === movementId) ?? MOVEMENTS[0],
    [movementId],
  );

  const [pattern, setPattern] = useState<MovementPattern>(() =>
    clonePattern(MOVEMENTS[0].pattern),
  );
  const [bpm, setBpm] = useState<number>(MOVEMENTS[0].defaultBpm);
  const [volume, setVolume] = useState<number>(0.78);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentStep, setCurrentStep] = useState<number>(-1);
  const [currentBar, setCurrentBar] = useState<number>(1);
  const [activeSections, setActiveSections] = useState<SectionId[]>([]);
  const [mutes, setMutes] = useState<MuteState>({
    strings: false,
    woodwinds: false,
    brass: false,
    percussion: false,
  });

  const [sectionFilter, setSectionFilter] = useState<'all' | SectionId>('all');
  const [heroPulseKey, setHeroPulseKey] = useState<number>(0);

  const heroBeatRef = useRef<number>(-1);

  // Wire scheduler callbacks once
  useEffect(() => {
    orchestraEngine.setOnStep((snapshot) => {
      setCurrentStep(snapshot.step);
      setCurrentBar(snapshot.bar);
      setActiveSections(snapshot.activeSections);
      if (snapshot.step !== heroBeatRef.current && snapshot.step >= 0) {
        heroBeatRef.current = snapshot.step;
        setHeroPulseKey((k) => k + 1);
      }
    });
    return () => {
      orchestraEngine.pause();
    };
  }, []);

  // Sync audio engine state
  useEffect(() => {
    orchestraEngine.setPattern(pattern, movement.steps, movement.beatsPerBar);
  }, [pattern, movement.steps, movement.beatsPerBar]);

  useEffect(() => {
    orchestraEngine.setBpm(bpm);
  }, [bpm]);

  useEffect(() => {
    orchestraEngine.setVolume(volume);
  }, [volume]);

  useEffect(() => {
    orchestraEngine.setMutes(mutes);
  }, [mutes]);

  const handleTogglePlay = useCallback(() => {
    setIsPlaying((prev) => {
      if (prev) {
        orchestraEngine.pause();
        return false;
      }
      orchestraEngine.start();
      return true;
    });
  }, []);

  const handleStop = useCallback(() => {
    orchestraEngine.stop();
    setIsPlaying(false);
    setCurrentStep(-1);
    setCurrentBar(1);
    setActiveSections([]);
  }, []);

  const handleSelectMovement = useCallback((id: string, autoPlay = false) => {
    const next = MOVEMENTS.find((m) => m.id === id) ?? MOVEMENTS[0];
    setMovementId(next.id);
    setPattern(clonePattern(next.pattern));
    setBpm(next.defaultBpm);
    if (autoPlay) {
      orchestraEngine.setPattern(next.pattern, next.steps, next.beatsPerBar);
      orchestraEngine.setBpm(next.defaultBpm);
      orchestraEngine.start();
      setIsPlaying(true);
    }
  }, []);

  const handleToggleMute = useCallback((section: SectionId) => {
    setMutes((prev) => ({ ...prev, [section]: !prev[section] }));
  }, []);

  const handleToggleStepCell = useCallback(
    (section: SectionId, step: number) => {
      setPattern((prev) => {
        const next = clonePattern(prev);
        if (section === 'percussion') {
          const cur = next.percussion[step];
          next.percussion[step] = cur
            ? null
            : step % movement.beatsPerBar === 0
              ? 'timpani'
              : step % 2 === 1
                ? 'chime'
                : 'click';
        } else {
          const cur = next[section][step];
          next[section][step] =
            cur !== null && cur !== undefined
              ? null
              : DEFAULT_STEP_MIDI[section][step % 16];
        }
        return next;
      });
    },
    [movement.beatsPerBar],
  );

  const handleResetPattern = useCallback(() => {
    setPattern(clonePattern(movement.pattern));
  }, [movement]);

  const handleClearPattern = useCallback(() => {
    setPattern({
      strings: Array.from({ length: movement.steps }, () => null),
      woodwinds: Array.from({ length: movement.steps }, () => null),
      brass: Array.from({ length: movement.steps }, () => null),
      percussion: Array.from({ length: movement.steps }, () => null),
    });
  }, [movement.steps]);

  const handleAuditionMusician = useCallback((musician: BugMusician) => {
    if (musician.section === 'percussion') {
      const kind =
        musician.instrument === 'Woodblock'
          ? 'click'
          : musician.species === 'mantis-timpani'
            ? 'timpani'
            : 'chime';
      orchestraEngine.auditionMusician('percussion', musician.auditionMotif, kind);
    } else {
      orchestraEngine.auditionMusician(musician.section, musician.auditionMotif);
    }
  }, []);

  const handlePlayMovementAndScroll = useCallback(
    (id: string) => {
      handleSelectMovement(id, true);
      document.getElementById('stage')?.scrollIntoView({ behavior: 'smooth' });
    },
    [handleSelectMovement],
  );

  const visibleMusicians = useMemo(
    () =>
      sectionFilter === 'all'
        ? MUSICIANS
        : MUSICIANS.filter((m) => m.section === sectionFilter),
    [sectionFilter],
  );

  return (
    <div id="top" className="min-h-screen bg-[#FBF9F5] text-[#1C1917] flex flex-col">
      {/* Top Bar: strict 3-zone contract */}
      <header className="sticky top-0 z-30 bg-[#FBF9F5]/95 backdrop-blur-sm border-b border-[#E0D9CE]">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="font-mono text-base font-semibold tracking-tight text-[#1C1917] whitespace-nowrap shrink-0"
          >
            BUGAPP-004
          </a>

          <nav
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#57534E]"
            aria-label="Primary navigation"
          >
            <a
              href="#stage"
              className="hover:text-[#1C1917] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Stage
            </a>
            <a
              href="#sections"
              className="hover:text-[#1C1917] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Sections
            </a>
            <a
              href="#programme"
              className="hover:text-[#1C1917] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Programme
            </a>
            <a
              href="#series"
              className="hover:text-[#1C1917] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Series
            </a>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={handleTogglePlay}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#1C1917] text-[#FBF9F5] text-xs font-medium hover:bg-[#322E2A] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              {isPlaying ? 'Pause' : 'Play concert'}
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero / Concert Marquee */}
        <section className="relative overflow-hidden paper-rule-grid">
          <div className="max-w-6xl mx-auto px-6 pt-14 pb-16 lg:pt-20 lg:pb-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Typographic Column */}
              <div className="lg:col-span-7">
                <p className="text-xs font-mono text-[#57534E] tracking-wide mb-5">
                  BUGAPP-004 · Release 004 of 1,000 (000–999) · Web Audio ensemble
                </p>

                <h1 className="text-[clamp(2.8rem,6vw,5rem)] leading-[1.02] font-display font-medium tracking-tight text-[#1C1917] mb-6">
                  The Bug Orchestra
                </h1>

                {/* Exact required slogan prominently displayed */}
                <div className="inline-flex items-center gap-4 border-y border-[#1C1917] py-3 px-1 mb-7">
                  <BugBall size={22} label="Smooth matte #0080FF Bug Ball" />
                  <p className="text-xl sm:text-2xl font-display font-semibold tracking-tight text-[#1C1917]">
                    Bugs are free !!!
                  </p>
                </div>

                <p className="text-base sm:text-lg text-[#44403C] leading-relaxed max-w-xl mb-9">
                  An interactive chamber orchestra of cicadas, crickets, beetles, fireflies,
                  and mantises conducted by the smooth matte{' '}
                  <span className="font-mono text-[#1C1917]">#0080FF</span> Bug Ball —
                  synthesized live in your browser using native Web Audio.
                </p>

                <div className="flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={handleTogglePlay}
                    className="inline-flex items-center gap-2.5 px-6 py-3 rounded-lg bg-[#0080FF] text-[#0B1220] text-sm font-semibold hover:brightness-95 transition-all cursor-pointer whitespace-nowrap"
                  >
                    {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    {isPlaying ? 'Pause concert' : 'Play concert'}
                  </button>
                  <a
                    href="#stage"
                    className="inline-flex items-center gap-1.5 px-5 py-3 rounded-lg border border-[#1C1917] text-[#1C1917] text-sm font-medium hover:bg-[#1C1917] hover:text-[#FBF9F5] transition-colors whitespace-nowrap"
                  >
                    Open stage
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Right Focal Anchor: Pure SVG Concert Motif + Smooth Matte #0080FF Bug Ball */}
              <div className="lg:col-span-5">
                <figure className="bg-white border border-[#E0D9CE] rounded-xl p-6 sm:p-8 flex flex-col items-center">
                  <div className="relative w-full max-w-[340px] aspect-square flex items-center justify-center">
                    <svg
                      viewBox="0 0 320 320"
                      className="w-full h-full block"
                      role="img"
                      aria-label="Concert hall vignette featuring the smooth matte #0080FF Bug Ball surrounded by five musical staff arcs"
                    >
                      {/* Concentric acoustic hall rings */}
                      <circle cx="160" cy="160" r="144" fill="none" stroke="#E0D9CE" strokeWidth="1" />
                      <circle cx="160" cy="160" r="128" fill="none" stroke="#E0D9CE" strokeWidth="1" />
                      <circle cx="160" cy="160" r="112" fill="none" stroke="#EAE4D9" strokeWidth="1" />
                      <circle cx="160" cy="160" r="96" fill="none" stroke="#EAE4D9" strokeWidth="1" />

                      {/* Sweeping five-line musical staff ribbon */}
                      {[-16, -8, 0, 8, 16].map((offset) => (
                        <path
                          key={offset}
                          d={`M18,${192 + offset} Q98,${118 + offset} 160,${160 + offset} T302,${134 + offset}`}
                          fill="none"
                          stroke="#C9C0B1"
                          strokeWidth="1"
                        />
                      ))}

                      {/* Four subtle section ticks positioned symmetrically on the amphitheatre arc */}
                      <circle cx="76" cy="96" r="6" fill="#8C621F" />
                      <circle cx="132" cy="54" r="6" fill="#2B5B44" />
                      <circle cx="188" cy="54" r="6" fill="#9A3D26" />
                      <circle cx="244" cy="96" r="6" fill="#2F4668" />

                      {/* Subtle expanding matte conductor beat ring when playing */}
                      {isPlaying && (
                        <circle
                          key={heroPulseKey}
                          cx="160"
                          cy="160"
                          r="62"
                          fill="none"
                          stroke="#0080FF"
                          strokeWidth="1.5"
                          className="animate-ring-pulse"
                          style={{ transformOrigin: '160px 160px' }}
                        />
                      )}

                      {/* Subtle matte podium baseline shadow beneath the sphere (never on the ball) */}
                      <ellipse cx="160" cy="242" rx="46" ry="8" fill="#EAE4D9" />

                      {/* Smooth matte #0080FF Bug Ball — strictly faceless, limbless, uniform matte fill */}
                      <g
                        onClick={() => orchestraEngine.playTuningFork()}
                        role="button"
                        tabIndex={0}
                        aria-label="Smooth matte #0080FF Bug Ball, click to sound concert A4"
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            orchestraEngine.playTuningFork();
                          }
                        }}
                        className={`cursor-pointer outline-none ${isPlaying ? '' : 'animate-gentle-float'}`}
                      >
                        <circle cx="160" cy="160" r="62" fill="#0080FF" />
                      </g>

                      {/* Clean editorial scale ticks around rim */}
                      <text x="160" y="294" textAnchor="middle" fontSize="10" fontFamily="IBM Plex Mono, monospace" fill="#57534E">
                        A4 · 440 HZ · #0080FF
                      </text>
                    </svg>
                  </div>
                  <figcaption className="mt-4 pt-4 border-t border-[#E0D9CE] w-full flex items-center justify-between text-xs text-[#57534E]">
                    <span className="font-display italic">Fig. 1 — The Bug Ball</span>
                    <button
                      type="button"
                      onClick={() => orchestraEngine.playTuningFork()}
                      className="inline-flex items-center gap-1 font-mono text-[#005BB5] hover:underline cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      Tune A4
                    </button>
                  </figcaption>
                </figure>
              </div>
            </div>

            {/* Full-width quiet concert facts ribbon below the split */}
            <div className="mt-14 pt-6 border-t border-[#D6CFC3] grid grid-cols-2 md:grid-cols-4 gap-y-6 gap-x-8">
              <div>
                <p className="text-xs text-[#57534E] mb-1">Series slot</p>
                <p className="text-xl font-mono font-semibold text-[#1C1917] tabular-nums">
                  004 / 999
                </p>
              </div>
              <div>
                <p className="text-xs text-[#57534E] mb-1">Ensemble</p>
                <p className="text-xl font-display font-medium text-[#1C1917]">
                  4 Sections · 16 Seats
                </p>
              </div>
              <div>
                <p className="text-xs text-[#57534E] mb-1">Audio engine</p>
                <p className="text-xl font-display font-medium text-[#1C1917]">
                  Browser Web Audio
                </p>
              </div>
              <div>
                <p className="text-xs text-[#57534E] mb-1">Admission</p>
                <p className="text-xl font-display font-medium text-[#1C1917]">
                  Bugs are free !!!
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 01: Interactive Orchestra Stage & Sequencer */}
        <OrchestraStage
          isPlaying={isPlaying}
          currentStep={currentStep}
          currentBar={currentBar}
          activeSections={activeSections}
          movement={movement}
          allMovements={MOVEMENTS}
          pattern={pattern}
          bpm={bpm}
          volume={volume}
          mutes={mutes}
          onTogglePlay={handleTogglePlay}
          onStop={handleStop}
          onSelectMovement={(id) => handleSelectMovement(id, false)}
          onChangeBpm={setBpm}
          onChangeVolume={setVolume}
          onToggleMute={handleToggleMute}
          onToggleStepCell={handleToggleStepCell}
          onResetPattern={handleResetPattern}
          onClearPattern={handleClearPattern}
          onAuditionMusician={handleAuditionMusician}
        />

        {/* Section 02: Orchestra Sections & Musicians Catalog */}
        <section id="sections" className="py-20 lg:py-24 bg-[#F2EFE9] border-t border-[#E0D9CE]">
          <div className="max-w-6xl mx-auto px-6">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
              <div>
                <p className="text-xs font-mono text-[#57534E] tracking-wide mb-2">
                  02 · Orchestra sections
                </p>
                <h2 className="text-3xl sm:text-4xl font-display font-medium tracking-tight text-[#1C1917]">
                  Meet the musicians
                </h2>
              </div>

              {/* Functional interactive filter tabs */}
              <div
                className="flex flex-wrap items-center gap-1 p-1 bg-[#E7E1D7] rounded-lg"
                role="tablist"
                aria-label="Filter musicians by section"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={sectionFilter === 'all'}
                  onClick={() => setSectionFilter('all')}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    sectionFilter === 'all'
                      ? 'bg-white text-[#1C1917] shadow-xs'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  All (16)
                </button>
                {SECTIONS.map((sec) => (
                  <button
                    key={sec.id}
                    type="button"
                    role="tab"
                    aria-selected={sectionFilter === sec.id}
                    onClick={() => setSectionFilter(sec.id)}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      sectionFilter === sec.id
                        ? 'bg-white text-[#1C1917] shadow-xs'
                        : 'text-[#57534E] hover:text-[#1C1917]'
                    }`}
                  >
                    {sec.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Section overview strip */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
              {SECTIONS.map((sec) => (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() =>
                    setSectionFilter((prev) => (prev === sec.id ? 'all' : sec.id))
                  }
                  className={`text-left bg-white rounded-xl p-5 border transition-colors cursor-pointer ${
                    sectionFilter === sec.id ? 'border-[#1C1917]' : 'border-[#E0D9CE] hover:border-[#B7AFA3]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className="inline-flex items-center justify-center w-8 h-8 rounded-lg"
                      style={{ backgroundColor: sec.tintBg, color: sec.color }}
                    >
                      <SectionIcon section={sec.id} className="w-4 h-4" />
                    </span>
                    <span className="text-xs font-mono text-[#57534E] tabular-nums">
                      {sec.rangeLabel}
                    </span>
                  </div>
                  <h3 className="text-lg font-display font-medium text-[#1C1917]">
                    {sec.name}
                  </h3>
                  <p className="text-xs text-[#57534E] mb-2">{sec.leadBug}</p>
                  <p className="text-sm text-[#44403C] leading-relaxed">{sec.description}</p>
                </button>
              ))}
            </div>

            {/* Musician Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {visibleMusicians.map((m) => {
                const sec = SECTIONS.find((s) => s.id === m.section) ?? SECTIONS[0];
                return (
                  <article
                    key={m.id}
                    className="bg-white border border-[#E0D9CE] rounded-xl p-5 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between text-xs text-[#57534E] mb-3">
                        <span className="font-mono tabular-nums">{m.seatLabel}</span>
                        <span>{sec.name}</span>
                      </div>

                      <div
                        className="rounded-lg p-2 mb-4 border border-[#ECE7DE]"
                        style={{ backgroundColor: sec.tintBg }}
                      >
                        <BugMusicianSvg
                          species={m.species}
                          color={sec.color}
                          className="w-full h-24"
                        />
                      </div>

                      <h3 className="text-lg font-display font-medium text-[#1C1917]">
                        {m.name}
                      </h3>
                      <p className="text-xs text-[#57534E] mt-0.5 mb-3">
                        {m.instrument} · {m.pitchNote}
                      </p>
                      <p className="text-sm text-[#44403C] leading-relaxed">
                        {m.note}
                      </p>
                    </div>

                    <div className="pt-4 mt-5 border-t border-[#E0D9CE] flex items-center justify-between">
                      <span className="text-xs text-[#57534E]">{m.role}</span>
                      <button
                        type="button"
                        onClick={() => handleAuditionMusician(m)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#005BB5] hover:underline cursor-pointer whitespace-nowrap"
                      >
                        <Play className="w-3 h-3" />
                        Audition
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Section 03: Concert Programme & Conductor's Note */}
        <section id="programme" className="py-20 lg:py-24 border-t border-[#E0D9CE]">
          <div className="max-w-6xl mx-auto px-6">
            <div className="mb-12">
              <p className="text-xs font-mono text-[#57534E] tracking-wide mb-2">
                03 · Concert programme
              </p>
              <h2 className="text-3xl sm:text-4xl font-display font-medium tracking-tight text-[#1C1917]">
                Evening repertoire
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Three Movements */}
              <div className="lg:col-span-7 divide-y divide-[#D6CFC3] border-y border-[#D6CFC3]">
                {MOVEMENTS.map((mov) => {
                  const isCurrent = mov.id === movement.id;
                  return (
                    <div key={mov.id} className="py-7 flex flex-col sm:flex-row sm:items-start justify-between gap-6">
                      <div className="space-y-2 max-w-xl">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E]">
                          <span className="font-mono text-[#1C1917] font-semibold">
                            Movement {mov.roman}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{mov.keySignature}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">{mov.defaultBpm} BPM</span>
                          <span aria-hidden="true">·</span>
                          <span>{mov.timeSignature}</span>
                        </div>

                        <h3 className="text-2xl font-display font-medium text-[#1C1917]">
                          {mov.title}
                        </h3>
                        <p className="text-sm font-display italic text-[#57534E]">
                          {mov.tempoMarking}
                        </p>
                        <p className="text-sm text-[#44403C] leading-relaxed pt-1">
                          {mov.programmeNote}
                        </p>
                      </div>

                      <div className="shrink-0 pt-1">
                        <button
                          type="button"
                          onClick={() => handlePlayMovementAndScroll(mov.id)}
                          className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                            isCurrent && isPlaying
                              ? 'bg-[#0080FF] text-[#0B1220] font-semibold'
                              : 'border border-[#1C1917] text-[#1C1917] hover:bg-[#1C1917] hover:text-[#FBF9F5]'
                          }`}
                        >
                          <Play className="w-3.5 h-3.5" />
                          {isCurrent && isPlaying ? 'Now playing' : 'Play movement'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Editorial Conductor's Note */}
              <aside className="lg:col-span-5 bg-white border border-[#E0D9CE] rounded-xl p-7 sm:p-8">
                <p className="text-xs font-mono text-[#57534E] mb-4">
                  Conductor’s note
                </p>
                <p className="text-sm sm:text-base text-[#44403C] leading-[1.8] mb-6 first-letter:text-5xl first-letter:font-display first-letter:font-medium first-letter:float-left first-letter:mr-3 first-letter:leading-[0.85] first-letter:text-[#1C1917]">
                  Every note in BUGAPP-004 is created in real time from simple oscillators,
                  filtered breath noise, and tiny bell overtones. There are no audio downloads,
                  no hidden accounts, and no turnstiles at the concert hall doors.
                </p>

                <blockquote className="my-7 py-6 border-y border-[#E0D9CE] text-center">
                  <div className="flex justify-center mb-4">
                    <BugBall size={44} label="Smooth matte #0080FF Bug Ball emblem" />
                  </div>
                  <p className="text-2xl sm:text-3xl font-display font-medium italic text-[#1C1917]">
                    Bugs are free !!!
                  </p>
                </blockquote>

                <p className="text-xs text-[#57534E] leading-relaxed">
                  Drawn strictly with CSS and inline SVG. Zero raster images, zero tracking,
                  zero sign-in, and zero billing — crafted as a self-contained single-page
                  release in the BUGAPP 000–999 series.
                </p>
              </aside>
            </div>
          </div>
        </section>

        {/* Section 04: Series 000–999 Explorer */}
        <SeriesExplorer />
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-[#D6CFC3] bg-[#F2EFE9] py-12">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <BugBall size={24} label="Smooth matte #0080FF Bug Ball" />
              <div>
                <p className="font-mono text-sm font-semibold text-[#1C1917]">BUGAPP-004</p>
                <p className="text-xs text-[#57534E]">
                  The Bug Orchestra · Release 004 of 1,000 (000–999)
                </p>
              </div>
            </div>

            <p className="text-lg font-display font-semibold text-[#1C1917]">
              Bugs are free !!!
            </p>

            <nav className="flex flex-wrap items-center gap-5 text-xs font-medium text-[#57534E]" aria-label="Footer navigation">
              <a href="#stage" className="hover:text-[#1C1917] transition-colors">
                Stage
              </a>
              <a href="#sections" className="hover:text-[#1C1917] transition-colors">
                Sections
              </a>
              <a href="#programme" className="hover:text-[#1C1917] transition-colors">
                Programme
              </a>
              <a href="#series" className="hover:text-[#1C1917] transition-colors">
                Series
              </a>
              <a href="#top" className="hover:text-[#1C1917] transition-colors">
                Top
              </a>
            </nav>
          </div>
        </div>
      </footer>
    </div>
  );
}
