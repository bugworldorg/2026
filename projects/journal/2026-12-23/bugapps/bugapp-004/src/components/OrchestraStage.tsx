import { useEffect, useState } from 'react';
import { Play, Pause, Square, RotateCcw, Trash2, Volume2, VolumeX } from 'lucide-react';
import {
  MUSICIANS,
  SECTIONS,
  type BugMusician,
  type Movement,
  type MovementPattern,
  type SectionId,
  midiToNoteName,
} from '../data/orchestraData';
import type { MuteState } from '../audio/orchestraEngine';
import { orchestraEngine } from '../audio/orchestraEngine';
import { BugBall, BugMusicianSvg } from './BugArtwork';

interface OrchestraStageProps {
  isPlaying: boolean;
  currentStep: number;
  currentBar: number;
  activeSections: SectionId[];
  movement: Movement;
  allMovements: Movement[];
  pattern: MovementPattern;
  bpm: number;
  volume: number;
  mutes: MuteState;
  onTogglePlay: () => void;
  onStop: () => void;
  onSelectMovement: (id: string) => void;
  onChangeBpm: (bpm: number) => void;
  onChangeVolume: (vol: number) => void;
  onToggleMute: (section: SectionId) => void;
  onToggleStepCell: (section: SectionId, step: number) => void;
  onResetPattern: () => void;
  onClearPattern: () => void;
  onAuditionMusician: (musician: BugMusician) => void;
}

const SECTION_COLOR_MAP: Record<SectionId, string> = {
  strings: '#8C621F',
  woodwinds: '#2B5B44',
  brass: '#9A3D26',
  percussion: '#2F4668',
};

const SECTION_DEFAULT_NOTES: Record<SectionId, number[]> = {
  strings: [72, 74, 76, 79, 81, 79, 76, 74, 69, 72, 76, 79, 77, 76, 74, 72],
  woodwinds: [79, 81, 84, 81, 79, 76, 79, 84, 76, 79, 81, 79, 77, 76, 74, 76],
  brass: [48, 55, 52, 55, 45, 52, 48, 55, 43, 50, 48, 55, 50, 55, 48, 43],
  percussion: [0, 1, 2, 1, 0, 1, 2, 1, 0, 1, 2, 1, 0, 1, 2, 1],
};

export function OrchestraStage({
  isPlaying,
  currentStep,
  currentBar,
  activeSections,
  movement,
  allMovements,
  pattern,
  bpm,
  volume,
  mutes,
  onTogglePlay,
  onStop,
  onSelectMovement,
  onChangeBpm,
  onChangeVolume,
  onToggleMute,
  onToggleStepCell,
  onResetPattern,
  onClearPattern,
  onAuditionMusician,
}: OrchestraStageProps) {
  const [selectedMusician, setSelectedMusician] = useState<BugMusician>(MUSICIANS[0]);
  const [waveform, setWaveform] = useState<number[]>(() => Array.from({ length: 68 }, () => 0));
  const [pulseKey, setPulseKey] = useState(0);

  // Trigger smooth matte Bug Ball conductor pulse on each beat
  useEffect(() => {
    if (isPlaying && currentStep >= 0) {
      setPulseKey((k) => k + 1);
    }
  }, [isPlaying, currentStep]);

  // Sample real Web Audio analyser waveform for subtle concert oscilloscope ribbon
  useEffect(() => {
    if (!isPlaying) {
      setWaveform(Array.from({ length: 68 }, () => 0));
      return;
    }
    let raf = 0;
    const tick = () => {
      setWaveform(orchestraEngine.getWaveformSamples(68));
      raf = window.requestAnimationFrame(tick);
    };
    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, [isPlaying]);

  const handleSeatClick = (m: BugMusician) => {
    setSelectedMusician(m);
    onAuditionMusician(m);
  };

  const handleBugBallClick = () => {
    orchestraEngine.playTuningFork();
    setPulseKey((k) => k + 1);
  };

  const selectedSection = SECTIONS.find((s) => s.id === selectedMusician.section) ?? SECTIONS[0];

  const waveformPath = waveform
    .map((sample, idx) => {
      const x = (idx / Math.max(1, waveform.length - 1)) * 260;
      const y = 20 + sample * 16;
      return `${idx === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');

  const isDownbeat = isPlaying && currentStep >= 0 && currentStep % movement.beatsPerBar === 0;

  return (
    <section id="stage" className="py-20 lg:py-24 border-t border-[#E0D9CE]">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-mono text-[#57534E] tracking-wide mb-2">
              01 · Interactive concert stage
            </p>
            <h2 className="text-3xl sm:text-4xl font-display font-medium tracking-tight text-[#1C1917]">
              Conduct the amphitheatre
            </h2>
          </div>
          <p className="text-sm text-[#57534E] max-w-md leading-relaxed">
            Click any seated musician to hear its live Web Audio instrument, or click the smooth
            matte <span className="font-mono text-[#1C1917]">#0080FF</span> Bug Ball at the
            podium to sound concert A (440 Hz).
          </p>
        </div>

        {/* Transport & Movement Bar */}
        <div className="bg-white border border-[#E0D9CE] rounded-xl p-4 sm:p-5 mb-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
            {/* Playback controls */}
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={onTogglePlay}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#1C1917] text-[#FBF9F5] text-sm font-medium hover:bg-[#322E2A] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                {isPlaying ? 'Pause' : 'Play'}
              </button>
              <button
                type="button"
                onClick={onStop}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg border border-[#D6CFC3] text-[#1C1917] text-sm font-medium hover:bg-[#F2EFE9] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                aria-label="Stop playback"
              >
                <Square className="w-3.5 h-3.5" />
                Stop
              </button>

              <div className="h-6 w-px bg-[#E0D9CE] mx-1 hidden sm:block" aria-hidden="true" />

              {/* Movement selector tabs */}
              <div className="flex items-center gap-1 p-1 bg-[#F2EFE9] rounded-lg" role="tablist" aria-label="Select movement">
                {allMovements.map((mov) => {
                  const active = mov.id === movement.id;
                  return (
                    <button
                      key={mov.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => onSelectMovement(mov.id)}
                      className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-white text-[#1C1917] shadow-xs'
                          : 'text-[#57534E] hover:text-[#1C1917]'
                      }`}
                    >
                      Mvt {mov.roman}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Tempo, Volume & Live Waveform */}
            <div className="flex flex-wrap items-center gap-5 sm:gap-6">
              <label className="flex items-center gap-3 text-xs text-[#57534E] whitespace-nowrap">
                <span>Tempo</span>
                <input
                  type="range"
                  min={72}
                  max={148}
                  value={bpm}
                  onChange={(e) => onChangeBpm(Number(e.target.value))}
                  className="orchestra-slider w-24"
                  aria-label="Tempo in BPM"
                />
                <span className="font-mono text-[#1C1917] tabular-nums w-14 text-right">
                  {bpm} BPM
                </span>
              </label>

              <label className="flex items-center gap-2.5 text-xs text-[#57534E] whitespace-nowrap">
                <Volume2 className="w-3.5 h-3.5 text-[#57534E]" aria-hidden="true" />
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={Math.round(volume * 100)}
                  onChange={(e) => onChangeVolume(Number(e.target.value) / 100)}
                  className="orchestra-slider w-20"
                  aria-label="Master volume"
                />
              </label>

              <div className="hidden xl:flex items-center gap-2 pl-4 border-l border-[#E0D9CE]">
                <svg viewBox="0 0 260 40" className="w-28 h-8" fill="none" aria-hidden="true">
                  <line x1="0" y1="20" x2="260" y2="20" stroke="#E0D9CE" strokeWidth="1" />
                  <path
                    d={waveformPath}
                    stroke={isPlaying ? '#0080FF' : '#B7AFA3'}
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <div className="text-xs font-mono tabular-nums text-[#57534E] w-16">
                  {isPlaying && currentStep >= 0 ? `Bar ${currentBar}` : movement.timeSignature}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stage Grid: Semicircle Seating Chart + Musician Dossier */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch mb-6">
          {/* Amphitheatre SVG Stage */}
          <div className="lg:col-span-8 bg-white border border-[#E0D9CE] rounded-xl p-4 sm:p-6 flex flex-col justify-between">
            <div className="flex items-center justify-between gap-4 mb-3">
              <div className="text-xs text-[#57534E] flex items-center gap-2 flex-wrap">
                <span className="font-medium text-[#1C1917]">{movement.title}</span>
                <span aria-hidden="true">·</span>
                <span>{movement.keySignature}</span>
                <span aria-hidden="true">·</span>
                <span>{movement.timeSignature}</span>
                <span aria-hidden="true">·</span>
                <span className="italic">{movement.tempoMarking}</span>
              </div>
              <div className="flex items-center gap-1.5 font-mono text-xs tabular-nums text-[#57534E] shrink-0">
                {Array.from({ length: movement.beatsPerBar }).map((_, b) => {
                  const activeBeat =
                    isPlaying && currentStep >= 0 && currentStep % movement.beatsPerBar === b;
                  return (
                    <span
                      key={b}
                      className={`inline-flex items-center justify-center w-6 h-6 rounded-full border transition-colors ${
                        activeBeat
                          ? 'bg-[#0080FF] border-[#0080FF] text-white font-semibold'
                          : 'border-[#D6CFC3] text-[#57534E]'
                      }`}
                    >
                      {b + 1}
                    </span>
                  );
                })}
              </div>
            </div>

            <div className="relative w-full">
              <svg
                viewBox="0 0 800 420"
                className="w-full h-auto block select-none"
                role="group"
                aria-label="Interactive orchestra seating chart"
              >
                {/* Concentric acoustic shell risers */}
                <path
                  d="M78,348 A322,298 0 0,1 722,348"
                  fill="#FBF9F5"
                  stroke="#E0D9CE"
                  strokeWidth="1.2"
                />
                <path
                  d="M150,348 A250,232 0 0,1 650,348"
                  fill="#F5F2EC"
                  stroke="#E0D9CE"
                  strokeWidth="1"
                />
                <path
                  d="M234,348 A166,154 0 0,1 566,348"
                  fill="#FBF9F5"
                  stroke="#E0D9CE"
                  strokeWidth="1"
                />

                {/* Quiet section labels arched around tiers */}
                <text x="128" y="218" className="fill-[#8C621F]" fontSize="11" fontFamily="IBM Plex Mono, monospace">
                  Strings
                </text>
                <text x="366" y="114" className="fill-[#2B5B44]" fontSize="11" fontFamily="IBM Plex Mono, monospace">
                  Woodwinds
                </text>
                <text x="616" y="218" className="fill-[#9A3D26]" fontSize="11" fontFamily="IBM Plex Mono, monospace">
                  Brass
                </text>
                <text x="364" y="42" className="fill-[#2F4668]" fontSize="11" fontFamily="IBM Plex Mono, monospace">
                  Percussion
                </text>

                {/* Subtle divider line under stage */}
                <line x1="60" y1="348" x2="740" y2="348" stroke="#D6CFC3" strokeWidth="1" />

                {/* 16 Interactive Musician Seats */}
                {MUSICIANS.map((m) => {
                  const isSelected = m.id === selectedMusician.id;
                  const isMuted = mutes[m.section];
                  const isSounding =
                    isPlaying && activeSections.includes(m.section) && !isMuted;
                  const col = SECTION_COLOR_MAP[m.section];

                  return (
                    <g
                      key={m.id}
                      transform={`translate(${m.stageX}, ${m.stageY})`}
                      onClick={() => handleSeatClick(m)}
                      role="button"
                      tabIndex={0}
                      aria-label={`${m.name}, ${m.instrument}, click to audition`}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handleSeatClick(m);
                        }
                      }}
                      className="cursor-pointer outline-none"
                    >
                      {/* Expanding hairline ring while sounding */}
                      {isSounding && (
                        <circle
                          r="24"
                          fill="none"
                          stroke={col}
                          strokeWidth="1.5"
                          opacity="0.45"
                        />
                      )}
                      {/* Selected focus ring */}
                      {isSelected && (
                        <circle
                          r="26"
                          fill="none"
                          stroke="#0080FF"
                          strokeWidth="1.75"
                          strokeDasharray="4 3"
                        />
                      )}
                      {/* Seat disc */}
                      <circle
                        r="20"
                        fill={isMuted ? '#EFEBE4' : isSounding ? col : '#FFFFFF'}
                        stroke={isMuted ? '#C7BFB2' : col}
                        strokeWidth={isSelected ? 2.2 : 1.5}
                      />
                      <text
                        textAnchor="middle"
                        dominantBaseline="central"
                        fontSize="10.5"
                        fontWeight="600"
                        fontFamily="IBM Plex Mono, monospace"
                        fill={isMuted ? '#8D857B' : isSounding ? '#FFFFFF' : col}
                      >
                        {m.seatLabel}
                      </text>
                      {/* Subtle seat caption */}
                      <text
                        y="32"
                        textAnchor="middle"
                        fontSize="9.5"
                        fontFamily="DM Sans, sans-serif"
                        fill="#57534E"
                      >
                        {m.instrument.split(' ').slice(-1)[0]}
                      </text>
                    </g>
                  );
                })}

                {/* Conductor's Podium: Pure smooth matte #0080FF Bug Ball */}
                <g transform="translate(400, 348)">
                  {/* Concentric beat wave */}
                  {isPlaying && (
                    <circle
                      key={pulseKey}
                      r="34"
                      fill="none"
                      stroke="#0080FF"
                      strokeWidth="1.6"
                      className="animate-ring-pulse"
                      style={{ transformOrigin: '0px 0px' }}
                    />
                  )}
                  {/* Podium floor platform */}
                  <ellipse cx="0" cy="24" rx="54" ry="12" fill="#EAE4D9" stroke="#D6CFC3" strokeWidth="1" />
                  {/* Smooth matte #0080FF Bug Ball — completely faceless and limbless */}
                  <g
                    onClick={handleBugBallClick}
                    role="button"
                    tabIndex={0}
                    aria-label="Smooth matte #0080FF Bug Ball conductor podium, click for A4 440Hz tuning fork"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleBugBallClick();
                      }
                    }}
                    className={`cursor-pointer outline-none ${isDownbeat ? 'animate-beat-bounce' : ''}`}
                    style={{ transformOrigin: '0px 0px' }}
                  >
                    <circle cx="0" cy="-6" r="30" fill="#0080FF" />
                  </g>
                  <text
                    y="52"
                    textAnchor="middle"
                    fontSize="10.5"
                    fontFamily="IBM Plex Mono, monospace"
                    fill="#1C1917"
                  >
                    Conductor · Bug Ball (#0080FF)
                  </text>
                </g>
              </svg>
            </div>
          </div>

          {/* Right Dossier Panel: Selected Musician */}
          <aside className="lg:col-span-4 bg-white border border-[#E0D9CE] rounded-xl p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 text-xs text-[#57534E] font-mono mb-4">
                <span>Seat {selectedMusician.seatLabel}</span>
                <span>{selectedSection.name}</span>
              </div>

              <div
                className="rounded-lg p-3 mb-5 border border-[#E0D9CE]"
                style={{ backgroundColor: selectedSection.tintBg }}
              >
                <BugMusicianSvg
                  species={selectedMusician.species}
                  color={selectedSection.color}
                  className="w-full h-36"
                />
              </div>

              <h3 className="text-2xl font-display font-medium text-[#1C1917] mb-1">
                {selectedMusician.name}
              </h3>
              <p className="text-sm text-[#57534E] mb-4">
                {selectedMusician.instrument} · {selectedMusician.role}
              </p>
              <p className="text-sm text-[#44403C] leading-relaxed mb-6">
                {selectedMusician.note}
              </p>

              <dl className="divide-y divide-[#E0D9CE] border-t border-b border-[#E0D9CE] text-sm">
                <div className="flex justify-between py-2.5">
                  <dt className="text-[#57534E]">Primary pitch</dt>
                  <dd className="font-mono text-[#1C1917] tabular-nums">{selectedMusician.pitchNote}</dd>
                </div>
                <div className="flex justify-between py-2.5">
                  <dt className="text-[#57534E]">Section range</dt>
                  <dd className="font-mono text-[#1C1917] tabular-nums">{selectedSection.rangeLabel}</dd>
                </div>
              </dl>
            </div>

            <div className="flex items-center gap-2.5 pt-6">
              <button
                type="button"
                onClick={() => onAuditionMusician(selectedMusician)}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#0080FF] text-[#0B1220] text-sm font-semibold hover:brightness-95 transition-all cursor-pointer whitespace-nowrap"
              >
                <Play className="w-3.5 h-3.5" />
                Audition
              </button>
              <button
                type="button"
                onClick={() => onToggleMute(selectedMusician.section)}
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-lg border border-[#D6CFC3] text-[#1C1917] text-sm font-medium hover:bg-[#F2EFE9] transition-colors cursor-pointer whitespace-nowrap"
              >
                {mutes[selectedMusician.section] ? (
                  <>
                    <VolumeX className="w-4 h-4" />
                    Unmute
                  </>
                ) : (
                  <>
                    <Volume2 className="w-4 h-4" />
                    Mute
                  </>
                )}
              </button>
            </div>
          </aside>
        </div>

        {/* Interactive Score Sequencer Matrix */}
        <div className="bg-white border border-[#E0D9CE] rounded-xl p-5 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5">
            <div>
              <h3 className="text-lg font-display font-medium text-[#1C1917]">
                Live score sheet
              </h3>
              <p className="text-xs text-[#57534E] mt-0.5">
                Click any beat cell to arrange or silence notes while the orchestra plays.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onResetPattern}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#D6CFC3] text-xs font-medium text-[#1C1917] hover:bg-[#F2EFE9] transition-colors cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset score
              </button>
              <button
                type="button"
                onClick={onClearPattern}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#D6CFC3] text-xs font-medium text-[#57534E] hover:text-[#1C1917] hover:bg-[#F2EFE9] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Clear all
              </button>
            </div>
          </div>

          <div className="overflow-x-auto pb-1">
            <div className="min-w-[680px] space-y-2">
              {/* Step header */}
              <div className="grid gap-1.5 items-center" style={{ gridTemplateColumns: `148px repeat(${movement.steps}, minmax(0, 1fr))` }}>
                <span className="text-[11px] font-mono text-[#78716C] pl-1">Section</span>
                {Array.from({ length: movement.steps }).map((_, s) => {
                  const active = isPlaying && currentStep === s;
                  const barStart = s % movement.beatsPerBar === 0;
                  return (
                    <span
                      key={s}
                      className={`text-center text-[11px] font-mono tabular-nums py-1 rounded ${
                        active
                          ? 'bg-[#0080FF] text-white font-semibold'
                          : barStart
                            ? 'text-[#1C1917] font-medium'
                            : 'text-[#A8A29E]'
                      }`}
                    >
                      {s + 1}
                    </span>
                  );
                })}
              </div>

              {SECTIONS.map((sec) => {
                const isMuted = mutes[sec.id];
                const rowData = pattern[sec.id];
                return (
                  <div
                    key={sec.id}
                    className="grid gap-1.5 items-center"
                    style={{ gridTemplateColumns: `148px repeat(${movement.steps}, minmax(0, 1fr))` }}
                  >
                    <button
                      type="button"
                      onClick={() => onToggleMute(sec.id)}
                      className={`flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-left text-xs font-medium transition-colors cursor-pointer border ${
                        isMuted
                          ? 'border-[#E0D9CE] text-[#A8A29E] bg-[#FBF9F5]'
                          : 'border-[#E0D9CE] text-[#1C1917] bg-[#FBF9F5] hover:bg-[#F2EFE9]'
                      }`}
                    >
                      <span className="truncate">{sec.name}</span>
                      <span className="text-[10px] font-mono">
                        {isMuted ? 'Off' : 'On'}
                      </span>
                    </button>

                    {Array.from({ length: movement.steps }).map((_, s) => {
                      const val = rowData[s];
                      const hasNote = val !== null && val !== undefined;
                      const isNow = isPlaying && currentStep === s;
                      const label =
                        typeof val === 'number'
                          ? midiToNoteName(val)
                          : typeof val === 'string'
                            ? val === 'timpani'
                              ? 'Tm'
                              : val === 'chime'
                                ? 'Ch'
                                : 'Cl'
                            : '';

                      return (
                        <button
                          key={s}
                          type="button"
                          onClick={() => onToggleStepCell(sec.id, s)}
                          aria-label={`${sec.name} step ${s + 1}${hasNote ? ` note ${label}` : ' empty'}`}
                          title={`${sec.name} · Step ${s + 1}${hasNote ? ` · ${label}` : ` · Add ${sec.id === 'percussion' ? 'hit' : midiToNoteName(SECTION_DEFAULT_NOTES[sec.id][s % 16])}`}`}
                          className={`h-9 rounded-md border text-[10px] font-mono tabular-nums transition-all cursor-pointer ${
                            hasNote
                              ? isMuted
                                ? 'bg-[#E5E0D7] border-[#D6CFC3] text-[#8D857B]'
                                : isNow
                                  ? 'border-[#0080FF] text-white scale-[1.03]'
                                  : 'text-white border-transparent hover:brightness-110'
                              : isNow
                                ? 'bg-[#0080FF]/12 border-[#0080FF]/50 text-[#005BB5]'
                                : 'bg-[#FBF9F5] border-[#E8E2D8] hover:border-[#C7BFB2] text-transparent'
                          }`}
                          style={
                            hasNote && !isMuted
                              ? { backgroundColor: isNow ? '#0080FF' : sec.color }
                              : undefined
                          }
                        >
                          {hasNote ? label : ''}
                        </button>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Quiet Tuning Bar */}
          <div className="mt-5 pt-4 border-t border-[#E0D9CE] flex flex-wrap items-center justify-between gap-4 text-xs text-[#57534E]">
            <div className="flex items-center gap-3">
              <BugBall size={14} label="Mini smooth matte #0080FF Bug Ball" />
              <span>
                Tuning fork reference: click the matte <span className="font-mono text-[#1C1917]">#0080FF</span> Bug Ball on stage for concert A4 (440 Hz).
              </span>
            </div>
            <button
              type="button"
              onClick={handleBugBallClick}
              className="font-medium text-[#005BB5] hover:underline cursor-pointer whitespace-nowrap"
            >
              Sound 440 Hz tone
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
